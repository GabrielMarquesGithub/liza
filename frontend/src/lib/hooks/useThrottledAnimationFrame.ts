import React from "react";

// biome-ignore lint/suspicious/noExplicitAny: Para poder transmit qualquer tipo de função
function useThrottledAnimationFrame<T extends (...args: any[]) => void>(callback: T): T {
	const tickingRef = React.useRef(false);
	const rafIdRef = React.useRef<number | null>(null);
	const callbackRef = React.useRef(callback);

	React.useEffect(() => {
		callbackRef.current = callback;
	}, [callback]);

	React.useEffect(() => {
		return () => {
			tickingRef.current = false;
			if (rafIdRef.current) {
				cancelAnimationFrame(rafIdRef.current);
				rafIdRef.current = null;
			}
		};
	}, []);

	return React.useCallback(
		((...args: Parameters<T>) => {
			if (tickingRef.current) {
				return;
			}
			tickingRef.current = true;
			rafIdRef.current = requestAnimationFrame(() => {
				try {
					callbackRef.current(...args);
				} finally {
					tickingRef.current = false;
					rafIdRef.current = null;
				}
			});
		}) as T,
		[]
	);
}

export { useThrottledAnimationFrame };
