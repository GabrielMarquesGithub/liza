import { chatRoutes } from "@modules/chats/chats.routes";
import { ChatService } from "@modules/chats/chats.service";
import type { FastifyPluginAsync } from "fastify";

declare module "fastify" {
	interface FastifyInstance {
		chatService: ChatService;
	}
}

const chatModule: FastifyPluginAsync = async (app) => {
	const { prisma, httpErrors, llmProvider } = app;

	const chatService = new ChatService(prisma, httpErrors, llmProvider);
	app.decorate("chatService", chatService);

	app.register(chatRoutes, { prefix: "/chats" });
};

export { chatModule };
