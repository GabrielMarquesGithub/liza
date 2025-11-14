import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import { getAccessToken, setAccessToken } from "@/api/token";
import { env } from "@/configs/env";
import { AUTH_EVENTS, emitAuthEvent } from "@/lib/events/auth-events";

export const api = axios.create({
	baseURL: env.VITE_SERVER_URL,
	withCredentials: true
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
	const token = getAccessToken();
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

interface QueueItem {
	resolve: (token: string | null) => void;
	reject: (reason: unknown) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: unknown, token?: string): void => {
	failedQueue.forEach((prom) => {
		if (error || !token) {
			prom.reject(error);
		} else {
			prom.resolve(token);
		}
	});

	failedQueue = [];
};

interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
	_retry?: boolean;
}

const PUBLIC_ROUTES = ["/refresh", "/login", "/register"];

api.interceptors.response.use(
	(response) => response,
	async (error: AxiosError) => {
		const originalRequest = error.config as CustomAxiosRequestConfig;

		if (!originalRequest) {
			return Promise.reject(error);
		}

		const shouldNotRetry =
			error.response?.status !== 401 ||
			!originalRequest.url ||
			PUBLIC_ROUTES.includes(originalRequest.url) ||
			originalRequest._retry;

		if (shouldNotRetry) {
			return Promise.reject(error);
		}

		originalRequest._retry = true;

		if (isRefreshing) {
			return new Promise<string | null>((resolve, reject) => {
				failedQueue.push({ resolve, reject });
			})
				.then((token) => {
					originalRequest.headers.Authorization = `Bearer ${token}`;
					return api(originalRequest);
				})
				.catch((err) => {
					return Promise.reject(err);
				});
		}

		isRefreshing = true;

		try {
			const { data } = await api.post("/refresh");
			const newAccessToken = data.accessToken;

			if (!newAccessToken || typeof newAccessToken !== "string") {
				throw new Error("Token de acesso não retornado pelo servidor.");
			}

			setAccessToken(newAccessToken);

			if (originalRequest.headers) {
				originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
			}

			processQueue(null, newAccessToken);

			emitAuthEvent(AUTH_EVENTS.TOKEN_REFRESHED);
			return api(originalRequest);
		} catch (refreshError) {
			setAccessToken(null);
			processQueue(refreshError);

			emitAuthEvent(AUTH_EVENTS.TOKEN_REFRESH_FAILED, refreshError);
			return Promise.reject(refreshError);
		} finally {
			isRefreshing = false;
		}
	}
);
