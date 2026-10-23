<script lang="ts">
	import type { Movie } from '#lib/models/Movie';

	let { movie }: { movie: Movie } = $props();
</script>

<a
	href={`/movie/${movie.id}`}
	class="block overflow-hidden rounded-lg bg-white shadow transition-all hover:-translate-y-1 hover:shadow-xl"
>
	{#if movie.poster_path}
		<img
			src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
			alt={movie.title}
			loading="lazy"
			class="aspect-[2/3] w-full object-cover"
		/>
	{/if}
	<div class="p-3">
		<h3 class="truncate text-sm font-semibold" title={movie.title}>{movie.title}</h3>
		<p class="mt-1 text-xs text-gray-500">
			{movie.release_date} · ⭐ {movie.vote_average.toFixed(1)}
		</p>
	</div>
</a>
