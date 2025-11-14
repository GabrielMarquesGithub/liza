"use client";

import React from "react";
import { useThrottledAnimationFrame } from "@/lib/hooks/useThrottledAnimationFrame";

export function useIsScrolled(threshold = 0): boolean {
	const [isScrolled, setIsScrolled] = React.useState(false);

	const thresholdRef = React.useRef(threshold);

	React.useEffect(() => {
		thresholdRef.current = threshold;
	}, [threshold]);

	const handleScroll = useThrottledAnimationFrame(() => {
		setIsScrolled(window.scrollY > thresholdRef.current);
	});

	React.useLayoutEffect(() => {
		setIsScrolled(window.scrollY > thresholdRef.current);

		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => {
			window.removeEventListener("scroll", handleScroll);
		};
	}, [handleScroll]);

	return isScrolled;
}
