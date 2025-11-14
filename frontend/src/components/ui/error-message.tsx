import { Ban } from "lucide-react";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";

type IErrorMessageProps = {
	code?: string;
	message: string;
	children: React.ReactNode;
};

function ErrorMessage({ children, message, code = "Error" }: IErrorMessageProps) {
	const completeMessage = `${code} - ${message}`;

	return (
		<Empty>
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<Ban />
				</EmptyMedia>
				<EmptyTitle>{completeMessage}</EmptyTitle>
				<EmptyDescription>
					Um erro inesperado ocorreu ao carregar esta página. Por favor, tente novamente mais tarde.
				</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>{children}</EmptyContent>
		</Empty>
	);
}

export { ErrorMessage };
