import { useQueryClient } from "@tanstack/react-query";
import React, { useRef } from "react";
import { toast } from "sonner";
import { ChatInput } from "@/components/feature/chat-input";
import { EdgeFade } from "@/components/ui/edge-fade";
import { Message } from "@/components/ui/message";
import {
	type CreateMessageBody,
	type GetChat200MessagesItem,
	useCreateMessage,
	useGetChatSuspense
} from "@/generated/orval/api";

type IChatProps = {
	chatId: string;
};

function Chat({ chatId }: IChatProps) {
	const queryClient = useQueryClient();
	const messagesEndRef = useRef<HTMLDivElement>(null);

	const { data, queryKey } = useGetChatSuspense(chatId, {
		query: {
			retry: false
		}
	});

	const { mutate, isPending } = useCreateMessage({
		mutation: {
			onMutate: async ({ data }) => {
				await queryClient.cancelQueries({ queryKey });
				const previousChat = queryClient.getQueryData(queryKey);
				const tempId = `temp-${crypto.randomUUID()}`;

				const optimisticMessage: GetChat200MessagesItem = {
					id: tempId,
					content: data.content,
					role: "USER",
					createdAt: new Date().toISOString()
				};

				queryClient.setQueryData(queryKey, (old) => {
					if (!old) return old;
					return {
						...old,
						messages: [...old.messages, optimisticMessage]
					};
				});

				return { previousChat, tempId };
			},
			onError: (error, _, context) => {
				toast.error(error.response?.data.message || "Erro ao enviar mensagem.");

				if (context?.previousChat) {
					queryClient.setQueryData(queryKey, context.previousChat);
				}
			},
			onSuccess: (data, _, context) => {
				queryClient.setQueryData(queryKey, (old) => {
					if (!old) return old;

					// Filtra a mensagem otimista usando o tempId
					const newMessages = old.messages.filter((msg) => msg.id !== context.tempId);

					return {
						...old,
						messages: [
							...newMessages,
							data.userMessage, // Adiciona a mensagem real do usuário (vinda da API)
							data.aiMessage // Adiciona a mensagem da IA
						]
					};
				});
			}
		}
	});

	const handleSubmit = (data: CreateMessageBody) => {
		mutate({ data, chatId });
	};

	// biome-ignore lint/correctness/useExhaustiveDependencies: É intencional
	React.useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, [data?.messages]);

	return (
		<main className="flex min-h-0 flex-1 flex-col justify-between">
			<section className="scrollbar-track-background overflow-y-auto">
				<EdgeFade side="top" />
				<section className="mx-auto max-w-3xl px-4 sm:px-6 md:px-10">
					<div className="flex flex-col gap-10">
						{data.messages.map((message) => (
							<Message key={message.id} message={message} />
						))}
					</div>
					<div ref={messagesEndRef} />
				</section>
				<EdgeFade side="bottom" />
			</section>

			<section className="mx-auto w-full max-w-3xl p-2 pt-2! sm:p-4">
				<ChatInput isLoading={false} onSubmit={handleSubmit} isResponding={isPending} rows={1} />
			</section>
		</main>
	);
}

export { Chat };
