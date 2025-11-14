import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");

	if (!env.VITE_APP_HOST || !env.VITE_APP_PORT) {
		throw new Error("VITE_APP_HOST e VITE_APP_PORT devem ser definidos no arquivo .env");
	}

	return {
		plugins: [react(), tailwindcss()],
		resolve: {
			alias: {
				"@": path.resolve(__dirname, "./src")
			}
		},
		preview: {
			open: true,
			host: env.VITE_APP_HOST,
			port: Number(env.VITE_APP_PORT),
			strictPort: true
		},
		server: {
			host: env.VITE_APP_HOST,
			port: Number(env.VITE_APP_PORT),
			strictPort: true
		}
	};
});
