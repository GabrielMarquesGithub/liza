import { MessageCircleDashed } from "lucide-react";
import type React from "react";
import { Link, type LinkProps } from "react-router";
import { Button } from "@/components/ui/button";
import { iconVariants } from "@/lib/variants/iconVariants";

type INewChatButtonProps = Pick<LinkProps, "to"> &
	Pick<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled" | "onClick">;

const NewChatButton = ({ disabled, to, onClick }: INewChatButtonProps) => {
	return (
		<Button size="lg" className="w-full rounded-full" disabled={disabled} asChild onClick={onClick}>
			<Link to={to}>
				Nova Conversa
				<MessageCircleDashed className={iconVariants({ size: "sm" })} />
			</Link>
		</Button>
	);
};

export { NewChatButton };
