import z from "zod";

export type ISigninData = z.output<typeof userSigninFormSchema>;
export type ISigninForm = z.input<typeof userSigninFormSchema>;

export type ISignupData = z.output<typeof userSignupFormSchema>;
export type ISignupForm = z.input<typeof userSignupFormSchema>;

export type IUpdateUserData = z.output<typeof updateUserFormSchema>;
export type IUpdateUserForm = z.input<typeof updateUserFormSchema>;

const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).*$/;

const userFormSchema = z.object({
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
		.min(2, "Senha precisa de no mínimo 8 caracteres")
		.max(100, "Senha pode ter no máximo 100 caracteres")
		.regex(PASSWORD_REGEX, "Senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número")
});

export const userSigninFormSchema = userFormSchema.pick({
	email: true,
	password: true
});

export const updateUserFormSchema = userFormSchema.pick({
	name: true,
	email: true
});

export const userSignupFormSchema = userFormSchema
	.extend({
		confirmPassword: z.string("Senha inválida")
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "As senhas não coincidem",
		path: ["confirmPassword"]
	});
