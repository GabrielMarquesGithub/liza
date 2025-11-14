import { z } from "zod";

export const ILlmNameSchema = z.enum(["liza", "openai", "gemini"]);

export type ILlmName = z.infer<typeof ILlmNameSchema>;
