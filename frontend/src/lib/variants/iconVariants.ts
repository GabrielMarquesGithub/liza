import { cva } from "class-variance-authority";

const iconVariants = cva(undefined, {
	variants: {
		variant: {
			default: "text-inherit",
			foreground: "text-foreground",
			secondary: "text-secondary",
			primary: "text-primary"
		},
		size: {
			default: "size-6",
			sm: "size-4",
			lg: "size-8"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});

export { iconVariants };
