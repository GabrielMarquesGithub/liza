import { z } from "zod";

export const httpErrorSchema = z.object({
	success: z.boolean(),
	statusCode: z.number().int().min(100).max(599),
	message: z.string().nonempty(),
	error: z.string().nonempty()
});
