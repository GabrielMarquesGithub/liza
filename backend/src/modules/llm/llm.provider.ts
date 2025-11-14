import type { ILlmService } from "@modules/llm/llm.service.interface";
import type { ILlmName } from "@schemas/llm";

export class LlmProvider {
	private registry: Map<ILlmName, ILlmService> = new Map();

	register(name: ILlmName, service: ILlmService) {
		this.registry.set(name, service);
	}

	getService(name: ILlmName): ILlmService | undefined {
		return this.registry.get(name);
	}
}
