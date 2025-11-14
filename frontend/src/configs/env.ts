import { z } from "zod";

const envSchema = z.object({
	VITE_SERVER_URL: z.string("SERVER_URL invalida").nonempty("SERVER_URL é obrigatório")
});

let env: z.infer<typeof envSchema>;

try {
	env = envSchema.parse(import.meta.env);
} catch (error) {
	console.error("🔴 Erro de validação nas variáveis de ambiente: ", error);
	throw new Error("Erro de validação nas variáveis de ambiente!");
}

export { env };
