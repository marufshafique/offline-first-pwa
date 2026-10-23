<script lang="ts">
	export type CastMember = {
		id: number;
		name: string;
		character: string;
		profile_path: string | null;
		order?: number;
	};

	let { member }: { member: CastMember } = $props();
</script>

<div
	class="w-[138px] shrink-0 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md"
>
	{#if member.profile_path}
		<img
			src={`https://image.tmdb.org/t/p/w185${member.profile_path}`}
			alt={member.name}
			loading="lazy"
			class="aspect-[138/175] w-full object-cover"
		/>
	{:else}
		<div
			class="flex aspect-[138/175] w-full items-center justify-center bg-gray-200 text-gray-400"
		>
			<svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor"
				><path
					d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z"
				/></svg
			>
		</div>
	{/if}
	<div class="p-2.5">
		<p class="text-[15px] font-bold leading-tight text-black">{member.name}</p>
		<p class="mt-1 text-[13px] leading-tight text-gray-600">{member.character}</p>
	</div>
</div>
