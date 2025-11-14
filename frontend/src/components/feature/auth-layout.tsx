import { Outlet } from "react-router";

import { ToggleThemeButton } from "@/components/feature/toggle-theme-button";
import { Logo } from "@/components/ui/logo";

function AuthLayout() {
	return (
		<div className="flex h-dvh flex-col">
			<header className="flex h-15 items-center justify-between px-4 md:px-10 lg:px-15">
				<Logo />
				<ToggleThemeButton />
			</header>
			<Outlet />
		</div>
	);
}

export { AuthLayout };
