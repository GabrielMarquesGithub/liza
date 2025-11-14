export const BASE_LINKS = {
	home: "/",
	signin: "/signin",
	signup: "/signup",
	chats: "/chats",
	profile: "/profile"
};

const LINKS = {
	...BASE_LINKS,
	chat: (chatId: string) => BASE_LINKS.chats + `/${chatId}`
};

export { LINKS };
