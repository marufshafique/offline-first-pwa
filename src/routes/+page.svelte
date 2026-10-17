<script lang="ts">
	import type { PageProps } from './$types';
	import { Movie } from '../models/Movie';
	import { nowPlayingStore } from '../store/now_playing.svelte';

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

<section>
	<h1>
		<span class="welcome">
			<enhanced:img class="welcome-image" src="#lib/images/svelte-welcome.png" alt="Welcome" />
		</span>

		to your new<br />SvelteKit app
	</h1>

	<h2>
		try editing <strong>src/routes/+page.svelte</strong>
	</h2>
</section>
