// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	vite: {
		build: {
			// Keep processed scripts as files so the production CSP can reject
			// all inline JavaScript without relying on fragile per-build hashes.
			assetsInlineLimit: 0,
		},
	},
	// Canonical domain used by generated canonical and Open Graph URLs.
	site: 'https://ysworks.dev',
	redirects: {
		// /que-hacemos was renamed to /servicios (Website V2 IA). Kept as a
		// redirect for old-link compatibility rather than a dead route.
		'/que-hacemos': '/servicios',
	},
});
