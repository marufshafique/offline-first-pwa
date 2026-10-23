<script lang="ts">
	import type { PageProps } from './$types';
	import { tvShowsStore } from '#lib/store/tv_shows.svelte';
	import TvShowCard from '#lib/components/TvShowCard.svelte';

	const { data }: PageProps = $props();

	$effect(() => {
		if (data?.results) {
			for (const s of data.results) {
				tvShowsStore.insert(s);
			}
		}
	});
</script>

<svelte:head>
	<title>TV Shows - Svelte PWA</title>
	<meta name="description" content="Popular TV shows" />
</svelte:head>

<section class="mx-auto w-full max-w-6xl px-4 py-8">
	<h2 class="mb-6 text-2xl font-bold">Popular TV Shows</h2>

	{#if tvShowsStore.shows.length === 0}
		<p class="text-gray-500">Loading TV shows…</p>
	{:else}
		<div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
			{#each tvShowsStore.shows as show (show.id)}
				<TvShowCard {show} />
			{/each}
		</div>
	{/if}
</section>
