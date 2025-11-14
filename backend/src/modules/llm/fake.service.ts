import type { ILlmService, LlmContext } from "@modules/llm/llm.service.interface";

const responses = [
	"Interessante! Conte mais.",
	"Não tenho certeza, mas parece legal!",
	"Hmm, e se tentássemos outra abordagem?",
	"Entendi parcialmente. Você pode explicar melhor?",
	"Boa observação — isso merece mais investigação.",
	"Isso soa promissor. Quais são os próximos passos?",
	"Posso ajudar a detalhar isso, quer que eu tente?",
	"Ótimo ponto. Como você chegou a essa conclusão?",
	"Interessante perspectiva. Tem exemplos que sustentem isso?",
	"Podemos simplificar essa ideia para facilitar a implementação.",
	"Legal — você quer continuar nessa direção ou explorar alternativas?",
	"Vale a pena testar essa hipótese em um pequeno experimento.",
	"Gostei da abordagem; talvez valha a pena validar com dados.",
	"Tem algo que te preocupa nessa solução?"
];

export class FakeLlmService implements ILlmService {
	async getResponse(context: LlmContext[]): Promise<string | null> {
		// Simula um atraso na resposta
		await new Promise((resolve) => setTimeout(resolve, 500));

		const randomIndex = Math.floor(Math.random() * responses.length);

		if (context.length < 1) return responses[randomIndex];

		const index = (context.length - 1) % responses.length;
		return responses[index];
	}
}
