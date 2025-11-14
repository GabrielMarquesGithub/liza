import { lizaGeneralInstructions } from "@configs/instructions";
import { FakeLlmService } from "@modules/llm/fake.service";
import { GeminiLlmService } from "@modules/llm/gemini.service";
import { LlmProvider } from "@modules/llm/llm.provider";
import { ILlmNameSchema } from "@schemas/llm";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
	interface FastifyInstance {
		llmProvider: LlmProvider;
	}
}

const llmPluginAsync: FastifyPluginAsync = async (app) => {
	const llmProvider = new LlmProvider();

	llmProvider.register(ILlmNameSchema.enum.liza, new FakeLlmService());
	app.log.info(`[Plugin] Serviço '${ILlmNameSchema.enum.liza}' LLM registrado.`);

	const geminiApiKey = process.env.GEMINI_API_KEY;
	if (geminiApiKey) {
		llmProvider.register(
			ILlmNameSchema.enum.gemini,
			new GeminiLlmService({
				apiKey: geminiApiKey,
				systemInstruction: lizaGeneralInstructions
			})
		);
		app.log.info(`[Plugin] Serviço '${ILlmNameSchema.enum.gemini}' LLM registrado.`);
	} else {
		app.log.warn(
			`[Plugin] Variável de ambiente 'GEMINI_API_KEY' não encontrada. Serviço '${ILlmNameSchema.enum.gemini}' LLM não registrado.`
		);
	}

	app.decorate("llmProvider", llmProvider);
};

export const llmPlugin = fp(llmPluginAsync, { name: "llm" });
