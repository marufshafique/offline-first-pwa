<script lang="ts">
	import type { Movie } from '#lib/models/Movie.ts';

	let { movie }: { movie: Movie } = $props();
</script>

<aside class="space-y-6 text-[15px]">
	<div>
		<p class="font-bold text-black">Status</p>
		<p class="text-gray-700">{movie.status}</p>
	</div>

	<div>
		<p class="font-bold text-black">Original Language</p>
		<p class="text-gray-700">
			{movie.original_language === 'en' ? 'English' : movie.original_language.toUpperCase()}
		</p>
	</div>

	<div>
		<p class="font-bold text-black">Budget</p>
		<p class="text-gray-700">
			{movie.budget
				? new Intl.NumberFormat('en-US', {
						style: 'currency',
						currency: 'USD',
						maximumFractionDigits: 0
					}).format(movie.budget)
				: '-'}
		</p>
	</div>

	<div>
		<p class="font-bold text-black">Revenue</p>
		<p class="text-gray-700">
			{movie.revenue
				? new Intl.NumberFormat('en-US', {
						style: 'currency',
						currency: 'USD',
						maximumFractionDigits: 0
					}).format(movie.revenue)
				: '-'}
		</p>
	</div>
</aside>
