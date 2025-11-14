import { ILlmNameSchema } from "@schemas/llm";
import { z } from "zod";

export const messageResponseSchema = z.object({
	id: z.cuid(),
	role: z.enum(["USER", "AI"]),
	content: z.string(),
	createdAt: z.date()
});

export const chatResponseSchema = z.object({
	id: z.cuid(),
	title: z.string(),
	lastMessageAt: z.date(),
	createdAt: z.date(),
	updatedAt: z.date(),
	userId: z.cuid()
});

export const getChatResponseSchema = chatResponseSchema.extend({
	messages: z.array(messageResponseSchema)
});

export const listChatsResponseSchema = z.array(chatResponseSchema);

export const chatParamsSchema = z.object({
	chatId: z.cuid("ID de chat inválido")
});

export const createChatResponseSchema = z.object({
	chat: chatResponseSchema,
	userMessage: messageResponseSchema,
	aiMessage: messageResponseSchema
});

export const createChatSchema = z.object({
	provider: ILlmNameSchema,
	content: z
		.string("Mensagem inválida")
		.nonempty("A mensagem é obrigatório")
		.max(1000, "A mensagem deve ter no máximo 1000 caracteres")
});

export const createMessageSchema = createChatSchema;

export const createMessageResponseSchema = createChatResponseSchema.pick({
	userMessage: true,
	aiMessage: true
});

export const deleteChatResponseSchema = z.undefined();

export const deleteAllChatsResponseSchema = z.object({
	deletedCount: z.number().int().min(0)
});
