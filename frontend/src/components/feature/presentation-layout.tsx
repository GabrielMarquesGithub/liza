import React from "react";
import { Outlet } from "react-router";
import { MobileNavMenu } from "@/components/feature/mobile-nav-menu";
import { NavMenu } from "@/components/feature/nav-menu";
import { Logo } from "@/components/ui/logo";
import { useIsScrolled } from "@/lib/hooks/useIsScrolled";
import { cn } from "@/lib/utils";

function PresentationLayout() {
	const isScrolled = useIsScrolled();

	return (
		<React.Fragment>
			<div className="-z-1 -top-50 -left-50 absolute inset-0 overflow-hidden">
				<div className="flex w-[calc(100dvw+--spacing(100))] justify-center md:justify-end">
					<div className="size-200 rounded-full bg-primary bg-radial from-primary to-background opacity-30 blur-3xl" />
				</div>
			</div>
			<header
				className={cn(
					"sticky top-0 flex h-20 items-center justify-between border-b px-4 transition-colors sm:px-6 lg:px-15",
					[
						{
							"border-border border-b bg-background/70 backdrop-blur-md": isScrolled,
							"border-transparent bg-transparent": !isScrolled
						}
					]
				)}
			>
				<Logo />
				<NavMenu />
				<MobileNavMenu />
			</header>
			<Outlet />
		</React.Fragment>
	);
}

export { PresentationLayout };
