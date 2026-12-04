import { enhancedImages } from '@sveltejs/enhanced-img';
import adapter from '@sveltejs/adapter-auto';
import tailwindcss from '@tailwindcss/vite';
import { withPwa } from '@vite-pwa/sveltekit';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		enhancedImages(),
		withPwa(
			{
				compilerOptions: {
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},

				adapter: adapter()
			},
			{
				// Use our hand-written worker (src/sw.ts) instead of a generated one.
				// NOTE: the key is `strategies` (plural) — `strategy` is silently ignored
				// and the plugin falls back to generating a worker from config.
				strategies: 'buildSW',
				// Update the worker + caches in the background, no "update available" prompt.
				registerType: 'autoUpdate',
				// Don't generate manifest.webmanifest — we ship our own static/manifest.json.
				manifest: false,
				kit: {
					// Precache _app/version.json so every deploy changes the precache
					// manifest and the browser picks up the new service worker.
					includeVersionFile: true,
					// SPA (ssr:false, no prerendered HTML): precache '/' as the app-shell
					// fallback so the NavigationRoute in src/sw.ts can serve it offline.
					// Its revision is derived from _app/version.json (see above).
					spa: true,
					// URL precached as the SPA fallback entry (see `spa` above).
					adapterFallback: '/'
				},
				buildSW: {
					// Our worker source, bundled to .svelte-kit/output/client/sw.js.
					// Kept out of src/service-worker.* so SvelteKit's own SW pipeline ignores it.
					swSrc: 'src/sw.ts',
					// Which build output files to precache (relative to .svelte-kit/output):
					// bundled JS/CSS/icons/fonts, root-level JSON (manifest.json),
					// and root-level TXT (robots.txt). The '/' shell entry is added
					// automatically via kit.spa above.
					globPatterns: [
						'client/**/*.{js,css,ico,png,svg,webp,woff,woff2}',
						'client/*.json',
						'client/*.txt'
					],
					// No prerendered/ dir exists in this ssr:false SPA, so treat
					// unmatched default patterns (prerendered/**) as warnings, not build errors.
					globStrict: false
				}
			}
		)
	]
});
