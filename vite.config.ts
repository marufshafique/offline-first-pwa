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
				paths: {
					relative: false
				},
				adapter: adapter()
			},
			{
				strategies: 'buildSW',
				registerType: 'autoUpdate',
				manifest: false,
				kit: {
					includeVersionFile: true,
					spa: true,
					adapterFallback: '/'
				},
				buildSW: {
					swSrc: 'src/sw.ts',
					globPatterns: [
						'client/**/*.{js,css,ico,png,svg,webp,woff,woff2}',
						'client/*.json',
						'client/*.txt'
					],
					globStrict: false
				}
			}
		)
	]
});
