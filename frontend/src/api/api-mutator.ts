import type { AxiosError, AxiosRequestConfig } from "axios";

import { api } from "@/api/api";

// Para integrar axios com orval
export const apiMutator = async <T>(config: AxiosRequestConfig): Promise<T> => {
	const { data } = await api({ ...config });

	return data;
};

// Para tipar erros do axios no orval
export type ErrorType<Error> = AxiosError<Error>;
