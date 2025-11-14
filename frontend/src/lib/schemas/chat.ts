import z from "zod";
import { MODEL_KEYS } from "@/lib/constants/models";

export type IChatForm = z.input<typeof chatFormSchema>;
export type IChatData = z.output<typeof chatFormSchema>;

export const chatFormSchema = z.object({
	provider: z.enum(MODEL_KEYS),
	content: z.string("Mensagem inválida").max(1000, "A mensagem deve ter no máximo 1000 caracteres")
});
