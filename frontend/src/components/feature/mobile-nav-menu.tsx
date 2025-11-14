import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { CircleUser, Cpu, LibraryBig, LogIn, LogOut, Menu, Play } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { ToggleThemeButton } from "@/components/feature/toggle-theme-button";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTrigger } from "@/components/ui/drawer";
import { NewChatButton } from "@/components/ui/new-chat-button";
import { useAuth } from "@/contexts/auth-context";
import { LINKS } from "@/lib/constants/links";
import { iconVariants } from "@/lib/variants/iconVariants";

const NAV_LINKS = [
	{ href: "#home", label: "Início", icon: Play },
	{ href: "#features", label: "Diferencias", icon: LibraryBig },
	{ href: "#memory", label: "Memória ", icon: Cpu }
] as const;

const SIGN_LINKS = [
	{ to: LINKS.signin, label: "Sign in", icon: LogIn },
	{ to: LINKS.signup, label: "Sign up", icon: CircleUser }
] as const;

type IMobileNavLinkProps = {
	Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	children: React.ReactElement;
};

function MobileNavLink({ Icon, children }: IMobileNavLinkProps) {
	return (
		<DrawerClose asChild>
			<div className="flex items-center gap-2 text-center font-medium text-2xl">
				<Icon className={iconVariants()} />
				{children}
			</div>
		</DrawerClose>
	);
}

function MobileNavMenu() {
	const { isAuthenticated, isLoading, logout } = useAuth();

	return (
		<Drawer direction="right">
			<DrawerTrigger asChild className="md:hidden">
				<button type="button">
					<Menu className={iconVariants()} />
				</button>
			</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader className="flex flex-row justify-between">
					<DialogTitle className="sr-only">Menu de navegação</DialogTitle>
					<DialogDescription className="sr-only">Menu de navegação para dispositivos móveis</DialogDescription>
					<DrawerClose asChild>
						<button type="button">
							<Menu className={iconVariants()} />
						</button>
					</DrawerClose>
					<ToggleThemeButton />
				</DrawerHeader>
				<div className="mt-30 flex h-full flex-col items-start gap-5 p-4">
					{NAV_LINKS.map((link) => (
						<MobileNavLink key={link.href} Icon={link.icon}>
							<a href={link.href}>{link.label}</a>
						</MobileNavLink>
					))}
					{!isLoading &&
						!isAuthenticated &&
						SIGN_LINKS.map((link) => (
							<MobileNavLink key={link.to} Icon={link.icon}>
								<Link to={link.to}>{link.label}</Link>
							</MobileNavLink>
						))}
					{!isLoading && isAuthenticated && (
						<React.Fragment>
							<MobileNavLink Icon={CircleUser}>
								<Link to={LINKS.profile}>Perfil</Link>
							</MobileNavLink>
							<MobileNavLink Icon={LogOut}>
								<button type="button" onClick={logout}>
									Sair
								</button>
							</MobileNavLink>
						</React.Fragment>
					)}
				</div>
				<DrawerFooter>
					<NewChatButton to={isAuthenticated ? LINKS.chats : LINKS.signin} disabled={isLoading} />
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}

export { MobileNavMenu };
