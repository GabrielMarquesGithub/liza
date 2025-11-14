import { router } from "@/router";
import "./assets/global.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";
import { RouterProvider } from "react-router";
import { Toaster } from "@/components/ui/sonner";
import { useIsMobile } from "@/lib/hooks/useIsMobile";

export const queryClient = new QueryClient();

function App() {
	const isMobile = useIsMobile("--breakpoint-md");

	return (
		<React.Fragment>
			<QueryClientProvider client={queryClient}>
				<RouterProvider router={router} />
			</QueryClientProvider>
			<Toaster position={isMobile ? "top-center" : "bottom-right"} />
		</React.Fragment>
	);
}

export { App };
