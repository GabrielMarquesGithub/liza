export type LlmContext = {
	role: "user" | "assistant";
	content: string;
};

export interface ILlmService {
	getResponse(context: LlmContext[]): Promise<string | null>;
}
