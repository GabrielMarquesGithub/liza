import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import { useNavigate } from "react-router";
import { setAccessToken } from "@/api/token";
import { type GetMeUser200, useGetMeUser, usePostLogout } from "@/generated/orval/api";
import { AUTH_EVENTS, onAuthEvent } from "@/lib/events/auth-events";

type AuthContextType = {
	user: GetMeUser200 | null;
	isAuthenticated: boolean;
	isLoading: boolean;
	logout: () => void;
};

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
	const queryClient = useQueryClient();
	const navigate = useNavigate();

	const { mutate: logout } = usePostLogout({
		mutation: {
			onSettled: () => {
				setAccessToken(null);
				queryClient.clear();
				navigate("/");
			}
		}
	});

	const {
		data: user,
		isLoading,
		isError
	} = useGetMeUser({
		query: {
			retry: false,
			refetchOnMount: false,
			refetchOnWindowFocus: false,
			refetchOnReconnect: false
		}
	});

	React.useEffect(() => {
		const unsubscribe = onAuthEvent(AUTH_EVENTS.TOKEN_REFRESH_FAILED, () => {
			if (user) {
				logout();
			}
		});
		return unsubscribe;
	}, [logout, user]);

	const isAuthenticated = !!user && !isError;

	return (
		<AuthContext.Provider
			value={{
				user: user || null,
				isAuthenticated,
				isLoading: isLoading,
				logout
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

export const useAuth = () => {
	const context = React.useContext(AuthContext);
	if (context === undefined) {
		throw new Error("'useAuth' deve ser usado dentro de um AuthProvider");
	}
	return context;
};
