import type { RegisterUserInput, UpdateUserInput } from "@modules/users/users.schema";
import { Prisma, type PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";
import type { FastifyInstance } from "fastify";

class UserService {
	constructor(
		private prisma: PrismaClient,
		private httpErrors: FastifyInstance["httpErrors"]
	) {}

	async getById(userId: string) {
		const user = await this.prisma.user.findUnique({
			where: { id: userId },
			select: {
				id: true,
				name: true,
				email: true
			}
		});

		if (!user) {
			throw this.httpErrors.notFound("Usuário não encontrado.");
		}

		return user;
	}

	async register(data: RegisterUserInput) {
		const userExists = await this.prisma.user.findUnique({
			where: { email: data.email }
		});

		if (userExists) {
			throw this.httpErrors.conflict("Este e-mail já está em uso.");
		}

		const hashedPassword = await hash(data.password, 10);

		const user = await this.prisma.user.create({
			data: {
				name: data.name,
				email: data.email,
				password: hashedPassword
			},
			select: {
				id: true,
				name: true,
				email: true
			}
		});
		return user;
	}

	async update(userId: string, data: UpdateUserInput) {
		try {
			const user = await this.prisma.user.update({
				where: { id: userId },
				data: data,
				select: {
					id: true,
					name: true,
					email: true
				}
			});
			return user;
		} catch (error) {
			if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
				throw this.httpErrors.conflict("Este e-mail já está sendo usado por outra conta.");
			}
			throw error;
		}
	}
}

export { UserService };
