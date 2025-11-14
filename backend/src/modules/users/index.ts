import { authRoutes } from "@modules/users/auth.routes";
import { AuthService } from "@modules/users/auth.service";
import { profileRoutes } from "@modules/users/profile.routes";
import { UserService } from "@modules/users/user.service";
import type { FastifyPluginAsync } from "fastify";

declare module "fastify" {
	interface FastifyInstance {
		userService: UserService;
		authService: AuthService;
	}
}

const userModule: FastifyPluginAsync = async (app) => {
	const { prisma, httpErrors, jwt } = app;

	const userService = new UserService(prisma, httpErrors);
	const authService = new AuthService(prisma, httpErrors, jwt);
	app.decorate("userService", userService);
	app.decorate("authService", authService);

	app.register(authRoutes);
	app.register(profileRoutes);
};

export { userModule };
