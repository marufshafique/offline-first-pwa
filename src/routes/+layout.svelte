<script lang="ts">
	import '../app.css';
	import type { LayoutProps } from './$types';
	import Header from '#lib/components/Header.svelte';
	import { onMount } from 'svelte';
	import { registerSW } from 'virtual:pwa-register';

	let { children }: LayoutProps = $props();

	onMount(() => {
		registerSW({
			onRegistered(r: ServiceWorkerRegistration | undefined) {
				console.log(`SW Registered: ${r}`);
			},
			onRegisterError(error: unknown) {
				console.log('SW registration error', error);
			}
		});
	});
</script>

<svelte:head>
	<link rel="manifest" href="/manifest.json" />
	<meta name="theme-color" content="#0f172a" />
</svelte:head>

<div class="app">
	<Header />
	<main>
		{@render children()}
	</main>
</div>
