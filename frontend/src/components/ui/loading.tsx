import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Spinner } from "@/components/ui/spinner";

function Loading() {
	return (
		<Empty>
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<Spinner />
				</EmptyMedia>
				<EmptyTitle>Carregando...</EmptyTitle>
				<EmptyDescription>Por favor, aguarde enquanto carregamos os dados necessários.</EmptyDescription>
			</EmptyHeader>
		</Empty>
	);
}

export { Loading };
