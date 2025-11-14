import React from "react";
import { z } from "zod";

const themeSchema = z.enum(["light", "dark"]);

type ITheme = z.infer<typeof themeSchema>;

function useTheme() {
	const [theme, setTheme] = React.useState<ITheme>(() => {
		const stored = localStorage.getItem("theme");

		const parsed = themeSchema.safeParse(stored);
		if (parsed.success) return parsed.data;

		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	});

	React.useEffect(() => {
		const root = document.documentElement;

		if (theme === "dark") {
			root.classList.add("dark");
		} else {
			root.classList.remove("dark");
		}

		localStorage.setItem("theme", theme);
	}, [theme]);

	const toggleTheme = () => {
		setTheme((prev) => (prev === "light" ? "dark" : "light"));
	};

	return { theme, toggleTheme };
}

export { useTheme };
export type { ITheme };
