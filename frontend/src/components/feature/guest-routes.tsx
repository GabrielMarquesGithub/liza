import { Navigate, Outlet } from "react-router";
import { Loading } from "@/components/ui/loading";
import { useAuth } from "@/contexts/auth-context";
import { LINKS } from "@/lib/constants/links";

function GuestRoutes() {
	const { isAuthenticated, isLoading } = useAuth();

	if (isLoading) {
		return (
			<main className="flex h-dvh items-center">
				<Loading />
			</main>
		);
	}

	if (isAuthenticated) {
		return <Navigate to={LINKS.chats} replace />;
	}

	return <Outlet />;
}

export { GuestRoutes };
