import type React from "react";

type IFormCardProps = Pick<React.HTMLAttributes<HTMLElement>, "children">;

function FormCard({ children }: IFormCardProps) {
	return (
		<main className="flex flex-1 items-center justify-center px-4">
			<section className="flex w-full flex-col gap-10 rounded-2xl sm:max-w-130 sm:gap-20 sm:border sm:border-border sm:bg-card sm:px-6 sm:py-8 sm:text-card-foreground">
				{children}
			</section>
		</main>
	);
}

export { FormCard };
