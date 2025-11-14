import { type Content, GoogleGenAI, HarmBlockThreshold, HarmCategory } from "@google/genai";
import type { ILlmService, LlmContext } from "./llm.service.interface";

const roleMap: Record<LlmContext["role"], "user" | "model"> = {
	user: "user",
	assistant: "model"
};

type IGeminiLlmServiceOptions = {
	apiKey: string;
	modelName?: string;
	systemInstruction: string;
};

export class GeminiLlmService implements ILlmService {
	private client: GoogleGenAI;
	private systemInstruction: string;
	private modelName: string;

	constructor(options: IGeminiLlmServiceOptions) {
		this.client = new GoogleGenAI({ apiKey: options.apiKey });
		this.modelName = options.modelName ?? "gemini-2.5-flash";
		this.systemInstruction = options.systemInstruction;
	}

	async getResponse(context: LlmContext[]): Promise<string | null> {
		if (context.length < 1) return null;

		const contents: Content[] = context.map((msg) => ({
			role: roleMap[msg.role],
			parts: [{ text: msg.content }]
		}));

		// Bloqueios de segurança para evitar conteúdo prejudicial
		const safetySettings = [
			{
				category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
				threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE
			},
			{
				category: HarmCategory.HARM_CATEGORY_HARASSMENT,
				threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE
			},
			{
				category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
				threshold: HarmBlockThreshold.BLOCK_LOW_AND_ABOVE
			}
		];

		const response = await this.client.models.generateContent({
			model: this.modelName,
			contents: contents,
			config: {
				systemInstruction: this.systemInstruction,
				thinkingConfig: {
					thinkingBudget: 0 // Desativa o "thinking" - rápido e econômico
				},
				safetySettings: safetySettings
			}
		});

		return response.text ?? null;
	}
}
