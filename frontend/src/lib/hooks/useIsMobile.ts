"use client";

import { useLayoutEffect, useState } from "react";

type BreakpointInput = number | string;

export function useIsMobile(breakpoint: BreakpointInput): boolean {
	const [isMobile, setIsMobile] = useState<boolean>(true);

	useLayoutEffect(() => {
		const getMediaQuery = (): MediaQueryList => {
			// Se for número, converte para media query
			if (typeof breakpoint === "number") {
				return window.matchMedia(`(width < ${breakpoint}px)`);
			}

			// Se começa com --, busca a variável CSS
			if (breakpoint.startsWith("--")) {
				const styles = getComputedStyle(document.documentElement);
				const value = styles.getPropertyValue(breakpoint).trim();
				return window.matchMedia(`(width < ${value})`);
			}

			// Já é uma media query, usa direto
			return window.matchMedia(breakpoint);
		};

		const mediaQuery = getMediaQuery();

		const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
			setIsMobile(e.matches);
		};

		handleChange(mediaQuery);

		mediaQuery.addEventListener("change", handleChange);

		return () => {
			mediaQuery.removeEventListener("change", handleChange);
		};
	}, [breakpoint]);

	return isMobile;
}
