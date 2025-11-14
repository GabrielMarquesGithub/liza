import { DialogDescription, DialogTitle } from "@radix-ui/react-dialog";
import { Menu } from "lucide-react";
import React from "react";
import { ChatList } from "@/components/feature/chats-list";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTrigger } from "@/components/ui/drawer";
import { NewChatButton } from "@/components/ui/new-chat-button";
import { Typography } from "@/components/ui/typography";
import { LINKS } from "@/lib/constants/links";
import { iconVariants } from "@/lib/variants/iconVariants";

function ChatListMobile() {
	const [isOpen, setIsOpen] = React.useState(false);

	const handleClose = () => {
		setIsOpen(false);
	};

	return (
		<Drawer direction="left" open={isOpen} onOpenChange={setIsOpen}>
			<DrawerTrigger asChild className="lg:hidden">
				<button type="button">
					<Menu className={iconVariants()} />
				</button>
			</DrawerTrigger>
			<DrawerContent>
				<DrawerHeader className="flex flex-row justify-end">
					<DialogTitle className="sr-only">Recentes</DialogTitle>
					<DialogDescription className="sr-only">Menu da lista de conversas</DialogDescription>
					<DrawerClose asChild>
						<button type="button">
							<Menu className={iconVariants()} />
						</button>
					</DrawerClose>
				</DrawerHeader>
				<div className="flex min-h-0 flex-col">
					<div className="px-2">
						<Typography as="p" variant="caption" className="border-b p-4 pt-0">
							Chats Recentes
						</Typography>
					</div>
					<div className="flex min-h-0 py-4 pr-px pl-2">
						<ChatList onLinkClick={handleClose} />
					</div>
				</div>
				<DrawerFooter>
					<NewChatButton to={LINKS.chats} onClick={handleClose} />
				</DrawerFooter>
			</DrawerContent>
		</Drawer>
	);
}

export { ChatListMobile };
