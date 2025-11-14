import { env } from "@configs/env";
import fastifySwagger from "@fastify/swagger";
import fastifySwaggerUI from "@fastify/swagger-ui";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { jsonSchemaTransform } from "fastify-type-provider-zod";

const swaggerPluginAsync: FastifyPluginAsync = async (app) => {
	app.register(fastifySwagger, {
		openapi: {
			info: {
				title: "Liza API",
				description: "Documentação da API para o teste Fullstack.",
				version: "1.0.0"
			},
			components: {
				securitySchemes: {
					bearerAuth: {
						type: "http",
						scheme: "bearer",
						bearerFormat: "JWT"
					}
				}
			},
			security: [
				{
					bearerAuth: []
				}
			]
		},
		transform: jsonSchemaTransform
	});
	app.register(fastifySwaggerUI, {
		routePrefix: "/docs",
		uiConfig: {
			docExpansion: "list",
			deepLinking: true,
			persistAuthorization: env.NODE_ENV === "dev"
		}
	});
};

export const swaggerPlugin = fp(swaggerPluginAsync, { name: "swagger" });
