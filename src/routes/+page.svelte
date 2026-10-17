<script lang="ts">
	import type { PageProps } from './$types';
	import { Movie } from '#lib/models/Movie';
	import { nowPlayingStore } from '#lib/store/now_playing.svelte';
	import MovieCard from '#lib/components/MovieCard.svelte';

	const { data }: PageProps = $props();

	$effect(() => {
		if (data?.results) {
			nowPlayingStore.insertMany(data.results.map((m) => new Movie(m)));
		}
	});
</script>

<svelte:head>
	<title>Svelte PWA</title>
	<meta name="description" content="Svelte PWA app" />
</svelte:head>

<section class="mx-auto w-full max-w-6xl px-4 py-8">
	<h2 class="mb-6 text-2xl font-bold">Now Playing</h2>

	{#if nowPlayingStore.movies.length === 0}
		<p class="text-gray-500">Loading movies…</p>
	{:else}
		<div class="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
			{#each nowPlayingStore.movies as movie (movie.id)}
				<MovieCard {movie} />
			{/each}
		</div>
	{/if}
</section>
