import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/hooks/useTheme";
import { iconVariants } from "@/lib/variants/iconVariants";

function ToggleThemeButton() {
	const { theme, toggleTheme } = useTheme();

	const title = theme === "light" ? "Mudar para tema escuro" : "Mudar para tema claro";

	return (
		<button type="button" onClick={toggleTheme} title={title}>
			{theme === "light" ? <Moon className={iconVariants()} /> : <Sun className={iconVariants()} />}
		</button>
	);
}

export { ToggleThemeButton };
