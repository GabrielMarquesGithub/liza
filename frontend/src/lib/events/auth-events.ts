export const AUTH_EVENTS = {
	LOGOUT: "auth:logout",
	TOKEN_REFRESHED: "auth:token-refreshed",
	TOKEN_REFRESH_FAILED: "auth:token-refresh-failed"
} as const;

type IAuthEvent = (typeof AUTH_EVENTS)[keyof typeof AUTH_EVENTS];

export const emitAuthEvent = (eventType: IAuthEvent, detail?: unknown) => {
	const event = new CustomEvent(eventType, { detail });
	window.dispatchEvent(event);
};

export const onAuthEvent = (eventType: IAuthEvent, callback: (detail?: unknown) => void) => {
	const handler = (event: Event) => {
		const customEvent = event as CustomEvent;
		callback(customEvent.detail);
	};

	window.addEventListener(eventType, handler);

	return () => {
		window.removeEventListener(eventType, handler);
	};
};
