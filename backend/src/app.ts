import { env } from "@configs/env.js";
import fastifyCookie from "@fastify/cookie";
import fastifyCors from "@fastify/cors";
import fastifyHelmet from "@fastify/helmet";
import fastifyJwt from "@fastify/jwt";
import fastifyRateLimit from "@fastify/rate-limit";
import fastifySensible from "@fastify/sensible";
import { chatModule } from "@modules/chats";
import { userModule } from "@modules/users";
import { authPlugin } from "@plugins/authenticate";
import { handlersPlugin } from "@plugins/handlers";
import { llmPlugin } from "@plugins/llm";
import { prismaPlugin } from "@plugins/prisma";
import { swaggerPlugin } from "@plugins/swagger";
import type { FastifyTypedInstance } from "@types";
import Fastify, { type FastifyServerOptions } from "fastify";
import { serializerCompiler, validatorCompiler, type ZodTypeProvider } from "fastify-type-provider-zod";

type IBuildAppOptions = FastifyServerOptions & {
	skipDatabase?: boolean;
	skipLLM?: boolean;
};

export function buildApp(options: IBuildAppOptions = {}): FastifyTypedInstance {
	const { skipDatabase, ...rest } = options;

	const app = Fastify({
		pluginTimeout: 35000,
		logger: {
			level: env.NODE_ENV === "dev" ? "debug" : "info",
			transport: env.NODE_ENV === "dev" ? { target: "pino-pretty" } : undefined
		},
		...rest
	}).withTypeProvider<ZodTypeProvider>();

	// --- Compiladores de validação ---
	app.setValidatorCompiler(validatorCompiler);
	app.setSerializerCompiler(serializerCompiler);

	// --- Plugins importados ---
	app.register(fastifyHelmet);
	app.register(fastifyCors, {
		origin: env.APP_URL,
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"] // Por padrão, o Fastify permite apenas GET e POST
	});
	app.register(fastifyRateLimit, {
		max: 100, // Máximo de 100 requests
		timeWindow: 1000 * 60 // 1 Por minuto
	});
	app.register(fastifySensible);
	app.register(fastifyJwt, {
		secret: env.JWT_SECRET
	});

	app.register(fastifyCookie, {
		secret: env.COOKIE_SECRET
	});

	// --- Plugins locais ---
	if (!skipDatabase) {
		app.register(prismaPlugin);
	}
	if (!skipDatabase) {
		app.register(llmPlugin);
	}
	app.register(authPlugin);
	app.register(swaggerPlugin);

	// --- Handlers ---
	app.register(handlersPlugin);

	// --- Módulos ---
	app.register(userModule);
	app.register(chatModule);

	return app;
}
