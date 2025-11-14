import { Outlet } from "react-router";
import { ChatListDesktop } from "@/components/feature/chat-list-desktop";
import { ChatListMobile } from "@/components/feature/chat-list-mobile";
import { ToggleThemeButton } from "@/components/feature/toggle-theme-button";
import { Logo } from "@/components/ui/logo";

function ChatLayout() {
	return (
		<div className="flex h-dvh">
			<ChatListDesktop />
			<section className="flex h-dvh w-full flex-col">
				<header className="flex h-15 shrink-0 items-center justify-between px-4 md:px-10 lg:px-15">
					<ChatListMobile />
					<Logo />
					<ToggleThemeButton />
				</header>

				<Outlet />
			</section>
		</div>
	);
}

export { ChatLayout };
