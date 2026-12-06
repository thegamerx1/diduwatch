import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig(({ command }) => ({
	server: { port: 3000 },
	plugins: [
		sveltekit({
			adapter: adapter(),
			paths: {
				// GitHub Pages serves the site from /diduwatch
				base: command === 'serve' ? '' : '/diduwatch'
			}
		})
	]
}));
