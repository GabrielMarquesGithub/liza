import { createBrowserRouter, Outlet } from "react-router";
import { AuthLayout } from "@/components/feature/auth-layout";
import { ChatLayout } from "@/components/feature/chats-layout";
import { GuestRoutes } from "@/components/feature/guest-routes";
import { PresentationLayout } from "@/components/feature/presentation-layout";
import { ProtectedRoutes } from "@/components/feature/protected-routes";
import { AuthProvider } from "@/contexts/auth-context";
import { LINKS } from "@/lib/constants/links";
import { ChatWrapper } from "@/pages/chats/chat-wrapper";
import { Chats } from "@/pages/chats/chats";
import { ErrorPage } from "@/pages/errors/error-page";
import { Home } from "@/pages/home";
import { Profile } from "@/pages/profile";
import { Signin } from "@/pages/signin";
import { Signup } from "@/pages/signup";

const AuthWrapper = ({ children }: { children: React.ReactNode }) => {
	return <AuthProvider>{children}</AuthProvider>;
};

export const router = createBrowserRouter([
	{
		element: (
			<AuthWrapper>
				<Outlet />
			</AuthWrapper>
		),
		errorElement: <ErrorPage />,
		children: [
			{
				path: LINKS.home,
				element: <PresentationLayout />,
				children: [
					{
						index: true,
						element: <Home />
					}
				]
			},
			{
				element: <GuestRoutes />,
				children: [
					{
						element: <AuthLayout />,
						children: [
							{
								path: LINKS.signin,
								element: <Signin />
							},
							{
								path: LINKS.signup,
								element: <Signup />
							}
						]
					}
				]
			},
			{
				element: <ProtectedRoutes />,
				children: [
					{
						element: <ChatLayout />,
						children: [
							{
								path: LINKS.chats,
								element: <Chats />
							},
							{
								path: LINKS.chats + "/:chatId",
								element: <ChatWrapper />
							}
						]
					},
					{
						element: <AuthLayout />,
						children: [
							{
								path: LINKS.profile,
								element: <Profile />
							}
						]
					}
				]
			}
		]
	}
]);
