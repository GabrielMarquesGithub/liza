import Markdown from "react-markdown";
import type { GetChat200MessagesItem } from "@/generated/orval/api";
import { cn } from "@/lib/utils";

type IMessageProps = {
	message: GetChat200MessagesItem;
};

function Message({ message }: IMessageProps) {
	const isOptimistic = message.id.startsWith("temp-");
	const isUser = message.role === "USER";

	return (
		<div
			className={cn("flex", {
				"justify-end": message.role === "USER"
			})}
		>
			<div
				className={cn("wrap-break-word", {
					"max-w-3/4 whitespace-pre-wrap rounded-2xl bg-muted p-4": isUser,
					"fade-in animation-duration-800 animate-in": isOptimistic || !isUser,
					"prose dark:prose-invert": !isUser
				})}
			>
				{isUser && message.content}
				{!isUser && <Markdown>{message.content}</Markdown>}
			</div>
		</div>
	);
}

export { Message };
