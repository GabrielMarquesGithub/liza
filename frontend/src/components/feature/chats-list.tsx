import { useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";
import { NavLink } from "react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { EdgeFade } from "@/components/ui/edge-fade";
import { Skeleton } from "@/components/ui/skeleton";
import { type ListChats200Item, useDeleteChat, useListChats } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import { cn } from "@/lib/utils";

type IChatListProps = {
	onLinkClick?: (value: ListChats200Item) => void;
};

function ChatList({ onLinkClick }: IChatListProps) {
	const queryClient = useQueryClient();

	const { data, isLoading, queryKey } = useListChats({
		query: {
			throwOnError: true
		}
	});

	const hasChats = !isLoading && data && data?.length > 0;

	const handleLinkClick = (chat: ListChats200Item) => {
		if (onLinkClick) {
			onLinkClick(chat);
		}
	};

	const handleDeleteClick = (e: React.MouseEvent, chatId: string) => {
		e.preventDefault();
		e.stopPropagation();
		mutate({ chatId });
	};

	const { mutate } = useDeleteChat({
		mutation: {
			onMutate: async ({ chatId }) => {
				await queryClient.cancelQueries({ queryKey });

				const previousChatList = queryClient.getQueryData(queryKey);

				queryClient.setQueryData(queryKey, (oldList) => {
					if (!oldList) return oldList;
					return oldList.filter((chat) => chat.id !== chatId);
				});

				return { previousChatList };
			},

			onError: (_error, _variables, context) => {
				toast.error("Erro ao deletar o chat.");
				if (context?.previousChatList) {
					queryClient.setQueryData(queryKey, context.previousChatList);
				}
			},

			onSuccess: () => {
				toast.success("Chat deletado.");
			},

			onSettled: () => {
				queryClient.invalidateQueries({ queryKey });
			}
		}
	});

	return (
		<div className="scrollbar-track-background scrollbar-thumb-muted relative w-full overflow-auto pr-2">
			<EdgeFade side="top" />
			<ul className="space-y-2">
				{isLoading &&
					Array.from({ length: 5 }).map((_, index) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: São apenas skeletons
						<li key={index}>
							<Skeleton className="h-12 rounded-full" />
						</li>
					))}
				{hasChats &&
					data.map((chat) => (
						<li key={chat.id}>
							<NavLink
								onClick={() => handleLinkClick(chat)}
								to={LINKS.chat(chat.id)}
								relative="route"
								className={({ isActive }) =>
									cn(
										"fade-in flex h-12 w-full animate-in items-center justify-between rounded-full px-4 transition-colors",
										{
											"bg-[--alpha(var(--color-primary)/25%)] text-primary": isActive,
											"hover:bg-accent": !isActive
										}
									)
								}
							>
								<span className="truncate">{chat.title}</span>
								<Button
									size="icon-sm"
									aria-label="Deletar chat"
									title="Deletar chat"
									className="rounded-full bg-transparent text-inherit hover:bg-transparent hover:text-destructive"
									onClick={(e) => handleDeleteClick(e, chat.id)}
								>
									<Trash2 />
								</Button>
							</NavLink>
						</li>
					))}
			</ul>
			<EdgeFade side="bottom" />
		</div>
	);
}

export { ChatList };
