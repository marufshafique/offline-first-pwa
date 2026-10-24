<script lang="ts">
	import type { Show } from '#lib/models/Show.ts';

	let { show }: { show: Show } = $props();
</script>

<aside class="space-y-6 text-[15px]">
	<div>
		<p class="font-bold text-black">Status</p>
		<p class="text-gray-700">{show.status || '-'}</p>
	</div>

	<div>
		<p class="font-bold text-black">Original Language</p>
		<p class="text-gray-700">
			{show.original_language === 'en' ? 'English' : show.original_language?.toUpperCase() || '-'}
		</p>
	</div>

	<div>
		<p class="font-bold text-black">Seasons</p>
		<p class="text-gray-700">{show.number_of_seasons || '-'}</p>
	</div>

	<div>
		<p class="font-bold text-black">Episodes</p>
		<p class="text-gray-700">{show.number_of_episodes || '-'}</p>
	</div>

	<div>
		<p class="font-bold text-black">First Air Date</p>
		<p class="text-gray-700">{show.formattedReleaseDate || '-'}</p>
	</div>

	{#if show.last_air_date}
		<div>
			<p class="font-bold text-black">Last Air Date</p>
			<p class="text-gray-700">{show.last_air_date}</p>
		</div>
	{/if}
</aside>
