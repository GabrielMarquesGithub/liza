export const MODEL_KEYS = ["liza", "openai", "gemini"] as const;

type IModel = {
	value: (typeof MODEL_KEYS)[number];
	label: string;
};

type IModels = {
	[key in IModel["value"]]: IModel;
};

export const MODELS: IModels = {
	liza: {
		value: "liza",
		label: "Liza"
	},
	openai: {
		value: "openai",
		label: "OpenAI"
	},
	gemini: {
		value: "gemini",
		label: "Gemini"
	}
};
