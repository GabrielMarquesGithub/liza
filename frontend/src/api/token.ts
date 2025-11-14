let accessToken: string | null = null;

// Vamos salvar o token de acesso na memória por que o refresh token está em HttpOnly cookie
// Isso é mais seguro contra ataques XSS
export const setAccessToken = (token: string | null) => {
	accessToken = token;
};

export const getAccessToken = () => {
	return accessToken;
};
