import React from "react";
import { Link } from "react-router";
import { ToggleThemeButton } from "@/components/feature/toggle-theme-button";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { LINKS } from "@/lib/constants/links";

const NAV_LINKS = [
	{ href: "#home", label: "Início" },
	{ href: "#features", label: "Diferencias" },
	{ href: "#memory", label: "Memória" }
] as const;

function NavMenu() {
	const { isAuthenticated, isLoading, logout } = useAuth();

	const isAuthButtons = !isLoading && !isAuthenticated;
	const isChatButtons = !isLoading && isAuthenticated;

	return (
		<React.Fragment>
			<nav className="hidden justify-center gap-10 md:flex">
				{NAV_LINKS.map((link) => (
					<a key={link.href} href={link.href} className="font-medium text-sm">
						{link.label}
					</a>
				))}
			</nav>
			<section className="hidden items-center justify-end gap-5 md:flex">
				{isAuthButtons && (
					<React.Fragment>
						<Link to={LINKS.signin} className="font-semibold text-sm">
							Sign in
						</Link>
						<Button asChild variant="default" className="rounded-full">
							<Link to={LINKS.signup}>Sign up</Link>
						</Button>
					</React.Fragment>
				)}
				{isChatButtons && (
					<React.Fragment>
						<Link to={LINKS.profile} className="font-medium text-sm">
							Perfil
						</Link>
						<button type="button" onClick={logout} className="font-semibold text-sm">
							Log out
						</button>
						<Button asChild variant="default" className="rounded-full">
							<Link to={LINKS.chats}>Chat</Link>
						</Button>
					</React.Fragment>
				)}
				<ToggleThemeButton />
			</section>
		</React.Fragment>
	);
}

export { NavMenu };
