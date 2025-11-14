import {
	chatParamsSchema,
	createChatResponseSchema,
	createChatSchema,
	createMessageResponseSchema,
	createMessageSchema,
	deleteAllChatsResponseSchema,
	deleteChatResponseSchema,
	getChatResponseSchema,
	listChatsResponseSchema
} from "@modules/chats/chats.schema";
import { httpErrorSchema } from "@schemas/erros";
import type { FastifyTypedInstance } from "@types";
import type { FastifyPluginAsync } from "fastify";

const chatRoutes: FastifyPluginAsync = async (app: FastifyTypedInstance) => {
	app.addHook("preHandler", app.authenticate);
	app.get(
		"/",
		{
			schema: {
				operationId: "listChats",
				description: "Lista todos os chats do usuário autenticado.",
				tags: ["Chat"],
				response: { 200: listChatsResponseSchema, 401: httpErrorSchema, 500: httpErrorSchema }
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const chats = await app.chatService.listChats(userId);
			return reply.status(200).send(chats);
		}
	);
	app.post(
		"/",
		{
			schema: {
				operationId: "createChat",
				description: "Cria um novo chat com a primeira mensagem.",
				tags: ["Chat"],
				body: createChatSchema,
				response: {
					201: createChatResponseSchema,
					400: httpErrorSchema,
					401: httpErrorSchema,
					500: httpErrorSchema,
					503: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const { content, provider } = request.body;

			const newChat = await app.chatService.createChat(userId, content, provider);

			return reply.status(201).send(newChat);
		}
	);

	app.get(
		"/:chatId",
		{
			schema: {
				operationId: "getChat",
				description: "Retorna um chat específico e suas mensagens.",
				tags: ["Chat"],
				params: chatParamsSchema,
				response: {
					200: getChatResponseSchema,
					401: httpErrorSchema,
					404: httpErrorSchema,
					500: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const { chatId } = request.params;
			const chat = await app.chatService.getChatById(userId, chatId);
			return reply.status(200).send(chat);
		}
	);
	app.post(
		"/:chatId/messages",
		{
			schema: {
				operationId: "createMessage",
				description: "Adiciona uma nova mensagem a um chat existente.",
				tags: ["Chat"],
				params: chatParamsSchema,
				body: createMessageSchema,
				response: {
					201: createMessageResponseSchema,
					400: httpErrorSchema,
					401: httpErrorSchema,
					404: httpErrorSchema,
					500: httpErrorSchema,
					503: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const { chatId } = request.params;
			const { content, provider } = request.body;

			const { userMessage, aiMessage } = await app.chatService.addMessageToChat(userId, chatId, content, provider);

			return reply.status(201).send({ userMessage, aiMessage });
		}
	);

	app.delete(
		"/:chatId",
		{
			schema: {
				operationId: "deleteChat",
				description: "Deleta um chat específico do usuário.",
				tags: ["Chat"],
				params: chatParamsSchema,
				response: {
					204: deleteChatResponseSchema,
					401: httpErrorSchema,
					404: httpErrorSchema,
					500: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const { chatId } = request.params;

			await app.chatService.deleteChat(userId, chatId);

			return reply.status(204).send();
		}
	);

	app.delete(
		"/",
		{
			schema: {
				operationId: "deleteAllChats",
				description: "Deleta TODOS os chats do usuário autenticado.",
				tags: ["Chat"],
				response: {
					200: deleteAllChatsResponseSchema,
					401: httpErrorSchema,
					500: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;

			const result = await app.chatService.deleteAllChats(userId);

			return reply.status(200).send(result);
		}
	);
};

export { chatRoutes };
