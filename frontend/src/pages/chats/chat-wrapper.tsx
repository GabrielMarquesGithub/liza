import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import { ErrorBoundary } from "react-error-boundary";
import { Link, Navigate, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { ErrorMessage } from "@/components/ui/error-message";
import { Loading } from "@/components/ui/loading";
import { getGetChatQueryKey } from "@/generated/orval/api";
import { LINKS } from "@/lib/constants/links";
import { Chat } from "@/pages/chats/chat";

function ChatWrapper() {
	const { chatId } = useParams();
	const queryClient = useQueryClient();

	if (!chatId) {
		return <Navigate to="/chats" replace />;
	}

	return (
		<ErrorBoundary
			key={chatId}
			onReset={() => {
				queryClient.resetQueries({ queryKey: getGetChatQueryKey(chatId) });
			}}
			FallbackComponent={({ resetErrorBoundary }) => {
				return (
					<ErrorMessage message="Chat não encontrado">
						<div className="flex gap-2">
							<Button asChild size="sm">
								<Link to={LINKS.chats}>Novo Chat</Link>
							</Button>
							<Button variant="outline" size="sm" onClick={resetErrorBoundary}>
								Tentar Novamente
							</Button>
						</div>
					</ErrorMessage>
				);
			}}
		>
			<React.Suspense fallback={<Loading />}>
				<Chat chatId={chatId} />
			</React.Suspense>
		</ErrorBoundary>
	);
}

export { ChatWrapper };
