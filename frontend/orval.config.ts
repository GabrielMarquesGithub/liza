import { defineConfig } from "orval";

const DOCS_DIR = "../docs/liza-dev-api.json";
const GENERATED_DIR = "./src/generated/orval/";

export default defineConfig({
	liza: {
		input: {
			target: DOCS_DIR
		},
		output: {
			client: "react-query",
			target: GENERATED_DIR + "/api.ts",
			mode: "single",
			biome: true,
			override: {
				query: {
					useSuspenseQuery: true
				},
				mutator: {
					path: "src/api/api-mutator.ts",
					name: "apiMutator"
				}
			}
		}
	}
	// Infelizmente não gera mensagens de erro customizadas do Zod
	// lizaZod: {
	// 	input: {
	// 		target: DOCS_DIR
	// 	},
	// 	output: {
	// 		mode: "single",
	// 		client: "zod",
	// 		target: GENERATED_DIR + "/schemas.ts"
	// 	}
	// }
});
