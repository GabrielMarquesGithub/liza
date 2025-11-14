import type { CookieSerializeOptions } from "@fastify/cookie";

export const REFRESH_TOKEN_COOKIE_NAME = "refreshToken";

export const COOKIE_OPTIONS: CookieSerializeOptions = {
	path: "/", // O cookie estará disponível em todo o site
	httpOnly: true, // Evita ataques de XSS
	secure: true, // Envia o cookie apenas em conexões confiáveis
	sameSite: "strict" // Protege contra ataques CSRF
};
