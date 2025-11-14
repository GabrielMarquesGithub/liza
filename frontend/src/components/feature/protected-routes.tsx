import { Navigate, Outlet } from "react-router";
import { Loading } from "@/components/ui/loading";
import { useAuth } from "@/contexts/auth-context";

function ProtectedRoutes() {
	const { isAuthenticated, isLoading } = useAuth();

	if (isLoading) {
		return (
			<main className="flex h-dvh items-center">
				<Loading />
			</main>
		);
	}

	if (!isAuthenticated) {
		return <Navigate to="/" replace />;
	}

	return <Outlet />;
}

export { ProtectedRoutes };
