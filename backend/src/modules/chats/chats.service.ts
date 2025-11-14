import { env } from "@configs/env";
import type { LlmProvider } from "@modules/llm/llm.provider";
import type { ILlmService, LlmContext } from "@modules/llm/llm.service.interface";
import type { PrismaClient } from "@prisma/client";
import type { ILlmName } from "@schemas/llm";
import type { FastifyInstance } from "fastify";

export class ChatService {
	constructor(
		private prisma: PrismaClient,
		private httpErrors: FastifyInstance["httpErrors"],
		private llm: LlmProvider
	) {}

	private getLlmService(providerName: ILlmName): ILlmService {
		const llmService = this.llm.getService(providerName);
		if (!llmService) {
			throw this.httpErrors.badRequest(`Provedor de IA "${providerName}" está indisponível.`);
		}
		return llmService;
	}

	async listChats(userId: string) {
		return this.prisma.chat.findMany({
			where: { userId },
			orderBy: { lastMessageAt: "desc" }
		});
	}

	async getChatById(userId: string, chatId: string) {
		const chat = await this.prisma.chat.findFirst({
			where: { id: chatId, userId },
			include: {
				messages: {
					orderBy: { createdAt: "asc" }
				}
			}
		});

		if (!chat) {
			throw this.httpErrors.notFound("Chat não encontrado.");
		}

		return chat;
	}

	async createChat(userId: string, content: string, providerName: ILlmName) {
		const llmService = this.getLlmService(providerName);

		const context: LlmContext[] = [{ role: "user", content }];

		const aiResponseContent = await llmService.getResponse(context);
		if (!aiResponseContent) {
			throw this.httpErrors.serviceUnavailable("A IA não conseguiu processar sua mensagem.");
		}

		const title = content.substring(0, 40) + (content.length > 40 ? "..." : "");

		const result = await this.prisma.$transaction(async (tx) => {
			const newChat = await tx.chat.create({
				data: {
					userId,
					title,
					lastMessageAt: new Date()
				}
			});

			const userMessage = await tx.message.create({
				data: { chatId: newChat.id, role: "USER", content }
			});

			const aiMessage = await tx.message.create({
				data: { chatId: newChat.id, role: "AI", content: aiResponseContent }
			});

			return { chat: newChat, userMessage, aiMessage };
		});

		return result;
	}

	async addMessageToChat(userId: string, chatId: string, content: string, providerName: ILlmName) {
		const llmService = this.getLlmService(providerName);

		const chat = await this.prisma.chat.findFirst({
			where: { id: chatId, userId },
			include: {
				messages: {
					orderBy: { createdAt: "desc" },
					take: env.MAX_CONTEXT_MESSAGES,
					select: { role: true, content: true }
				}
			}
		});

		if (!chat) {
			throw this.httpErrors.notFound("Chat não encontrado.");
		}

		// Como as mensagens foram buscadas em ordem decrescente inverte
		const context: LlmContext[] = chat.messages.reverse().map((msg) => ({
			role: msg.role === "USER" ? "user" : "assistant",
			content: msg.content
		}));

		context.push({ role: "user", content });

		const aiResponseContent = await llmService.getResponse(context);
		if (!aiResponseContent) {
			throw this.httpErrors.serviceUnavailable("A IA não conseguiu processar sua mensagem.");
		}

		const [userMessage, aiMessage] = await this.prisma.$transaction([
			this.prisma.message.create({
				data: { chatId, role: "USER", content }
			}),
			this.prisma.message.create({
				data: { chatId, role: "AI", content: aiResponseContent }
			}),
			this.prisma.chat.update({
				where: { id: chatId },
				data: { lastMessageAt: new Date() }
			})
		]);

		return { userMessage, aiMessage };
	}

	async deleteChat(userId: string, chatId: string) {
		const { count } = await this.prisma.chat.deleteMany({
			where: {
				id: chatId,
				userId: userId
			}
		});

		if (count === 0) {
			throw this.httpErrors.notFound("Chat não encontrado.");
		}
	}

	async deleteAllChats(userId: string) {
		const { count } = await this.prisma.chat.deleteMany({
			where: {
				userId: userId
			}
		});

		return { deletedCount: count };
	}
}
