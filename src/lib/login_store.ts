import { writable } from 'svelte/store';
import { browser } from '$app/env';
import { getUserAnime, getUserData } from '#lib/api.ts';

const OauthURL = (x: string) =>
	`https://anilist.co/api/v2/oauth/authorize?client_id=${x}&response_type=token`;

interface UserLogin {
	userid: number;
	token: string;
	valid: boolean;
}

interface UserData {
	list: AnimeEntry[];
	favourites: number[];
	user?: {
		name: string;
		avatar: string;
		id: number;
	};
}

export const UserData = writable<UserData>({
	list: [],
	favourites: []
});

const JWT_KEY = 'diduwatch:login';
const loggedOut: UserLogin = { userid: NaN, token: '', valid: false };

function storedLogin(): UserLogin {
	if (!browser) return loggedOut;
	try {
		return JSON.parse(localStorage.getItem(JWT_KEY) ?? 'null') ?? loggedOut;
	} catch {
		return loggedOut;
	}
}

// the token is kept so a reload doesn't send the user through OAuth again
export const JWT = writable<UserLogin>(storedLogin());

if (browser) {
	JWT.subscribe((login) => {
		if (login.valid) {
			localStorage.setItem(JWT_KEY, JSON.stringify(login));
		} else {
			localStorage.removeItem(JWT_KEY);
		}
	});
}

export async function loadUserData(token: string, userid: number) {
	const user = await getUserData(token, userid);
	const list = await getUserAnime(token, user.id);
	UserData.set({
		user,
		list,
		favourites: list.filter((a) => a.isFav).map((a) => a.id)
	});
}

export const login_url = OauthURL(import.meta.env.VITE_CLIENT_ID);
