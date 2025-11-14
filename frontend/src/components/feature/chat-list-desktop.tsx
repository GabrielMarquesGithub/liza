import { ChatList } from "@/components/feature/chats-list";
import { NewChatButton } from "@/components/ui/new-chat-button";
import { Typography } from "@/components/ui/typography";
import { LINKS } from "@/lib/constants/links";

function ChatListDesktop() {
	return (
		<aside className="slide-in-from-left animation-duration-500 hidden h-dvh w-80 shrink-0 animate-in flex-col justify-between border-r py-4 lg:flex">
			<div className="px-4">
				<Typography as="p" variant="caption" className="border-b p-4">
					Chats Recentes
				</Typography>
			</div>
			<div className="flex min-h-0 flex-1 py-4 pr-2 pl-4">
				<ChatList />
			</div>
			<div className="px-4">
				<NewChatButton to={LINKS.chats} />
			</div>
		</aside>
	);
}

export { ChatListDesktop };
