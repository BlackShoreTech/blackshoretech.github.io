import { paraglideVitePlugin } from '@inlang/paraglide-js';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import mkcert from 'vite-plugin-mkcert';
import mdsvexConfig from './mdsvex.config.js';

export default defineConfig({
	plugins: [
		mkcert(),
		tailwindcss(),
		mdsvex(mdsvexConfig),
		sveltekit({
			adapter: adapter({
				fallback: '404.html'
			}),
			extensions: ['.svelte', ...mdsvexConfig.extensions]
		}),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide'
		})
	]
});
