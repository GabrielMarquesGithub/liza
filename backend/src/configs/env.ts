import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
	NODE_ENV: z.enum(["dev", "prod"], "NODE_ENV deve ser 'dev' ou 'prod'"),
	SERVER_PORT: z.coerce.number("SERVER_PORT deve ser um número"),
	SERVER_HOST: z.string("SERVER_HOST é inválido").nonempty("SERVER_HOST é obrigatório"),
	APP_URL: z.url("APP_URL é invalido").nonempty("APP_URL é obrigatório"),
	JWT_SECRET: z.string("JWT_SECRET é invalido").nonempty("JWT_SECRET é obrigatório"),
	COOKIE_SECRET: z.string("COOKIE_SECRET é invalido").nonempty("COOKIE_SECRET é obrigatório"),
	MAX_CONTEXT_MESSAGES: z.coerce
		.number("MAX_CONTEXT_MESSAGES deve ser um número")
		.min(4, "MAX_CONTEXT_MESSAGES deve ser no mínimo 4"),
	GEMINI_API_KEY: z
		.string("GEMINI_API_KEY é inválido")
		.transform((val) => val || undefined)
		.optional()
});

let env: z.infer<typeof envSchema>;

try {
	env = envSchema.parse(process.env);
} catch (error) {
	console.error("🔴 Erro de validação nas variáveis de ambiente: ", error);
	process.exit(1);
}

export { env };
