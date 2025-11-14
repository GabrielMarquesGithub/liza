import { COOKIE_OPTIONS, REFRESH_TOKEN_COOKIE_NAME } from "@configs/cookie.config";
import {
	loginUserResponseSchema,
	loginUserSchema,
	logoutUserResponseSchema,
	refreshUserResponseSchema,
	registerUserResponseSchema,
	registerUserSchema
} from "@modules/users/users.schema";
import { httpErrorSchema } from "@schemas/erros";
import type { FastifyTypedInstance } from "@types";
import type { FastifyPluginAsync } from "fastify";

const authRoutes: FastifyPluginAsync = async (app: FastifyTypedInstance) => {
	app.post(
		"/register",
		{
			schema: {
				operationId: "registerUser",
				description: "Registra um novo usuário.",
				tags: ["Auth"],
				body: registerUserSchema,
				response: { 201: registerUserResponseSchema, 500: httpErrorSchema },
				security: []
			}
		},
		async (request, reply) => {
			const data = request.body;
			const user = await app.userService.register(data);
			return reply.status(201).send(user);
		}
	);

	app.post(
		"/login",
		{
			schema: {
				operationId: "createSession",
				description: "Autentica um usuário e retorna um token JWT.",
				tags: ["Auth"],
				body: loginUserSchema,
				response: { 200: loginUserResponseSchema, 500: httpErrorSchema },
				security: []
			}
		},
		async (request, reply) => {
			const { user, accessToken, refreshToken, expiresAt } = await app.authService.login(request.body);

			reply.setCookie(REFRESH_TOKEN_COOKIE_NAME, refreshToken, {
				...COOKIE_OPTIONS,
				expires: expiresAt // Define a data de expiração
			});

			return reply.status(200).send({ user, accessToken });
		}
	);

	app.post(
		"/refresh",
		{
			schema: {
				tags: ["Auth"],
				description: "Gera um novo access token. Depende do cookie 'refreshToken'.",
				response: { 200: refreshUserResponseSchema, 500: httpErrorSchema },
				security: []
			}
		},
		async (request, reply) => {
			const token = request.cookies[REFRESH_TOKEN_COOKIE_NAME];
			const { accessToken } = await app.authService.refresh(token);
			return reply.status(200).send({ accessToken });
		}
	);

	app.post(
		"/logout",
		{
			schema: {
				tags: ["Auth"],
				description: "Invalida a sessão do usuário. Depende do cookie 'refreshToken'.",
				response: {
					204: logoutUserResponseSchema
				},
				security: []
			}
		},
		async (request, reply) => {
			const token = request.cookies[REFRESH_TOKEN_COOKIE_NAME];

			await app.authService.logout(token);

			reply.clearCookie(REFRESH_TOKEN_COOKIE_NAME, COOKIE_OPTIONS);

			return reply.status(204).send();
		}
	);
};

export { authRoutes };
