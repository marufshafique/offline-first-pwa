<script lang="ts">
	import CastCard, { type CastMember } from './CastCard.svelte';

	let { cast }: { cast: CastMember[] } = $props();
</script>

<div class="min-w-0">
	<h2 class="text-[22px] font-semibold text-black">Top Billed Cast</h2>
	<div class="mt-4 flex gap-4 overflow-x-auto pb-4">
		{#each cast as member (member.id)}
			<CastCard {member} />
		{/each}
	</div>
</div>
