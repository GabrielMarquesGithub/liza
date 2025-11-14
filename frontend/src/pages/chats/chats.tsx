import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { ChatInput } from "@/components/feature/chat-input";
import { Typography } from "@/components/ui/typography";
import { getGetChatQueryKey, getListChatsQueryKey, useCreateChat } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import type { IChatData } from "@/lib/schemas/chat";

function Chats() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();

	const { mutate, isPending } = useCreateChat({
		mutation: {
			onSuccess: (data) => {
				const queryKey = getGetChatQueryKey(data.chat.id);
				queryClient.setQueryData(queryKey, {
					data,
					messages: [data.userMessage, data.aiMessage]
				});
				queryClient.invalidateQueries({ queryKey: getListChatsQueryKey() });
				navigate(LINKS.chat(data.chat.id));
			},
			onError: (error) => {
				toast.error(error.response?.data.message || "Erro ao enviar mensagem.");
			}
		}
	});

	const handleSubmit = (data: IChatData) => {
		mutate({ data });
	};

	return (
		<main className="flex flex-1 flex-col justify-between">
			<section className="mx-auto flex max-w-3xl flex-1 items-center px-10">
				<Typography variant="title" className="p-4" as="h2">
					Olá, Comece um novo chat
				</Typography>
			</section>

			<section className="mx-auto w-full max-w-3xl p-2 pt-2! sm:p-4">
				<ChatInput isResponding={isPending} onSubmit={handleSubmit} rows={1} />
			</section>
		</main>
	);
}

export { Chats };
