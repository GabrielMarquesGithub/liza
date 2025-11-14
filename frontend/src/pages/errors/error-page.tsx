import { isAxiosError } from "axios";
import { ArrowUpRightIcon } from "lucide-react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router";
import { Button } from "@/components/ui/button";
import { ErrorMessage } from "@/components/ui/error-message";

function ErrorPage() {
	const error = useRouteError();
	let message: string = "Ocorreu um erro desconhecido.";
	let code: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.statusText;
		code = error.status.toString();
	} else if (isAxiosError(error)) {
		message = error.response?.data?.message || error.message;
		code = error.code ?? "AxiosError";
	} else if (error instanceof Error) {
		message = error.message;
	}

	return (
		<main className="flex h-dvh items-center">
			<ErrorMessage message={message} code={code}>
				<Button variant="link" asChild className="text-muted-foreground" size="sm">
					<Link to="/">
						Voltar a home <ArrowUpRightIcon />
					</Link>
				</Button>
			</ErrorMessage>
		</main>
	);
}

export { ErrorPage };
