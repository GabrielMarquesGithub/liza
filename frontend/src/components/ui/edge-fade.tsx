import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const edgeFadeVariants = cva("pointer-events-none sticky h-4 w-full from-background to-transparent", {
	variants: {
		side: {
			top: "top-0 bg-linear-to-b",
			bottom: "bottom-0 bg-linear-to-t"
		}
	}
});

type EdgeFadeProps = React.HTMLAttributes<HTMLDivElement> & Required<VariantProps<typeof edgeFadeVariants>>;

const EdgeFade = React.forwardRef<HTMLDivElement, EdgeFadeProps>(({ className, side, ...props }, ref) => (
	<div ref={ref} className={cn(edgeFadeVariants({ side }), className)} {...props} />
));

EdgeFade.displayName = "EdgeFade";

export { EdgeFade, edgeFadeVariants };
