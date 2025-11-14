import { meUserResponseSchema, updateUserResponseSchema, updateUserSchema } from "@modules/users/users.schema";
import { httpErrorSchema } from "@schemas/erros";
import type { FastifyTypedInstance } from "@types";
import type { FastifyPluginAsync } from "fastify";

const profileRoutes: FastifyPluginAsync = async (app: FastifyTypedInstance) => {
	// PreHandler para autenticação
	app.addHook("preHandler", app.authenticate);
	app.get(
		"/me",
		{
			schema: {
				operationId: "getMeUser",
				description: "Retorna os dados do usuário autenticado.",
				tags: ["User"],
				response: {
					200: meUserResponseSchema,
					401: httpErrorSchema,
					500: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;

			const user = await app.userService.getById(userId);

			return reply.status(200).send(user);
		}
	);
	app.patch(
		"/me",
		{
			schema: {
				operationId: "updateMeUser",
				description: "Atualiza os dados do usuário autenticado.",
				body: updateUserSchema,
				tags: ["User"],
				response: {
					200: updateUserResponseSchema,
					401: httpErrorSchema,
					500: httpErrorSchema
				}
			}
		},
		async (request, reply) => {
			const userId = request.user.sub;
			const data = request.body; // 'data' já foi validado pelo Zod
			const updatedUser = await app.userService.update(userId, data);
			return reply.status(200).send(updatedUser);
		}
	);
};

export { profileRoutes };
