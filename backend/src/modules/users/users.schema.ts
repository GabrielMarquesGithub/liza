import { z } from "zod";

// --- Schemas base ---
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/;

export const userSchema = z.object({
	name: z
		.string("Nome inválido")
		.nonempty("Nome é obrigatório")
		.min(3, "Nome precisa de no mínimo 3 caracteres")
		.max(255, "Nome pode ter no máximo 255 caracteres")
		.trim(),

	email: z
		.email("E-mail inválido")
		.nonempty("E-mail é obrigatório")
		.max(255, "E-mail pode ter no máximo 255 caracteres")
		.toLowerCase()
		.trim(),

	password: z
		.string("Senha inválida")
		.nonempty("Senha é obrigatória")
		.min(8, "Senha precisa de no mínimo 8 caracteres")
		.max(100, "Senha pode ter no máximo 100 caracteres")
		.regex(PASSWORD_REGEX, "Senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número")
});

const accessTokenSchema = z.string();

const userResponseSchema = z.object({
	id: z.cuid(),
	name: z.string(),
	email: z.email()
});

// --- Schemas de interação ---
export const registerUserSchema = userSchema.pick({
	name: true,
	email: true,
	password: true
});

export const updateUserSchema = userSchema
	.pick({
		name: true,
		email: true
	})
	.partial();

export const updateUserResponseSchema = userResponseSchema;

export const meUserResponseSchema = userResponseSchema;

export const registerUserResponseSchema = userResponseSchema;

// --- Schemas de autenticação ---
export const loginUserSchema = userSchema
	.pick({
		email: true
	})
	// Caso o usuário tenha criado uma senha com padrões diferentes anteriormente
	.safeExtend({
		password: z.string()
	});

export const loginUserResponseSchema = z.object({
	user: userResponseSchema,
	accessToken: accessTokenSchema
});

export const refreshUserResponseSchema = z.object({
	accessToken: accessTokenSchema
});

export const logoutUserResponseSchema = z.undefined();

// --- Tipos ---
export type RegisterUserInput = z.infer<typeof registerUserSchema>;
export type LoginUserInput = z.infer<typeof loginUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
