import type React from "react";
import { Link, type LinkProps } from "react-router";
import { iconVariants } from "@/lib/variants/iconVariants";

type IMobileLinkProps = LinkProps & {
	Icon: React.FC<React.SVGProps<SVGSVGElement>>;
};

function MobileLink({ Icon, ...rest }: IMobileLinkProps) {
	return (
		<div className="flex items-center gap-2">
			<Icon className={iconVariants()} />
			<Link className="text-center font-medium text-2xl" {...rest} />
		</div>
	);
}

export { MobileLink };
