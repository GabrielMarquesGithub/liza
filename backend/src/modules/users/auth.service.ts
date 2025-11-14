import { randomBytes } from "node:crypto";
import type { LoginUserInput } from "@modules/users/users.schema";
import type { PrismaClient } from "@prisma/client";
import { compare } from "bcrypt";
import type { FastifyInstance } from "fastify";

export class AuthService {
	constructor(
		private prisma: PrismaClient,
		private httpErrors: FastifyInstance["httpErrors"],
		private jwt: FastifyInstance["jwt"]
	) {}

	async login(data: LoginUserInput) {
		const user = await this.prisma.user.findUnique({
			where: { email: data.email }
		});

		if (!user) {
			throw this.httpErrors.unauthorized("Credenciais inválidas");
		}

		const passwordMatch = await compare(data.password, user.password);

		if (!passwordMatch) {
			throw this.httpErrors.unauthorized("Credenciais inválidas");
		}

		const { accessToken, refreshToken, expiresAt } = await this.generateTokens(user.id);

		return {
			user: {
				id: user.id,
				name: user.name,
				email: user.email
			},
			accessToken,
			refreshToken, // O token para o cookie
			expiresAt // A data de expiração para o cookie
		};
	}

	private generateAccessToken(userId: string): string {
		return this.jwt.sign(
			{ sub: userId },
			{
				expiresIn: "15m"
			}
		);
	}

	private async generateTokens(userId: string) {
		const accessToken = this.generateAccessToken(userId);

		const refreshToken = randomBytes(64).toString("hex");
		const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 dias

		await this.prisma.refreshToken.create({
			data: {
				token: refreshToken,
				expiresAt: expiresAt,
				userId: userId
			}
		});

		return { accessToken, refreshToken, expiresAt };
	}

	async refresh(token: string | undefined) {
		if (!token) {
			throw this.httpErrors.unauthorized("Sessão não encontrada.");
		}

		const tokenInDb = await this.prisma.refreshToken.findUnique({
			where: { token: token }
		});

		if (!tokenInDb) {
			throw this.httpErrors.unauthorized("Sessão inválida.");
		}

		if (tokenInDb.expiresAt < new Date()) {
			await this.prisma.refreshToken.delete({
				where: { id: tokenInDb.id }
			});
			throw this.httpErrors.unauthorized("Sessão expirada. Faça login novamente.");
		}

		const accessToken = this.generateAccessToken(tokenInDb.userId);

		return { accessToken };
	}

	async logout(token: string | undefined) {
		if (!token) {
			return;
		}

		// Não retorna erro se o token não for encontrado
		await this.prisma.refreshToken.deleteMany({
			where: { token }
		});
	}
}
