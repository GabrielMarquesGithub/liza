import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
	interface FastifyInstance {
		authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
	}
}

declare module "@fastify/jwt" {
	interface FastifyJWT {
		payload: { sub: string };
		user: {
			sub: string;
		};
	}
}

const authPluginAsync: FastifyPluginAsync = async (app) => {
	app.decorate("authenticate", async (request) => {
		await request.jwtVerify();
	});
};

export const authPlugin = fp(authPluginAsync, {
	name: "authenticate"
});
