import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

import { cn } from "@/lib/utils";

const typographyVariants = cva("font-base font-normal", {
	variants: {
		variant: {
			title: "font-stylized text-2xl",
			heading: "font-stylized text-3xl text-primary",
			subtitle: "",
			caption: "text-muted-foreground text-sm",
			text: ""
		}
	}
});

type ITypographyBaseProps = React.HTMLAttributes<HTMLElement> &
	Omit<VariantProps<typeof typographyVariants>, "variant"> &
	Required<Pick<VariantProps<typeof typographyVariants>, "variant">>;

export type ITypographyProps = ITypographyBaseProps &
	(
		| {
				asChild: true;
				as?: never;
		  }
		| {
				asChild?: false;
				as: React.ElementType;
		  }
	);

const Typography = React.forwardRef<HTMLElement, ITypographyProps>(
	({ className, variant, asChild, as, ...props }, ref) => {
		const Comp = asChild ? Slot : as;

		return (
			<Comp data-slot="typography" className={cn(typographyVariants({ variant, className }))} ref={ref} {...props} />
		);
	}
);
Typography.displayName = "Typography";

export { Typography, typographyVariants };
