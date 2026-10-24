<script lang="ts">
	import type { Show } from '#lib/models/Show';

	let { show }: { show: Show } = $props();
</script>

<a
	href={`/tv/${show.id}`}
	class="block overflow-hidden rounded-lg bg-white shadow transition-all hover:-translate-y-1 hover:shadow-xl"
>
	{#if show.poster_path}
		<img
			src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
			alt={show.name}
			loading="lazy"
			class="aspect-[2/3] w-full object-cover"
		/>
	{/if}
	<div class="p-3">
		<h3 class="truncate text-sm font-semibold" title={show.name}>{show.name}</h3>
		<p class="mt-1 text-xs text-gray-500">
			{show.first_air_date} · ⭐ {show.vote_average.toFixed(1)}
		</p>
	</div>
</a>
