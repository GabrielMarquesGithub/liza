import { Link } from "react-router";
import { Typography } from "@/components/ui/typography";

function Logo() {
	return (
		<Link to="/">
			<Typography as="h1" variant="heading">
				Liza
			</Typography>
		</Link>
	);
}

export { Logo };
