<script lang="ts">
	import { page } from '$app/state';

	const links = [
		{ label: 'Movies', href: '/' },
		{ label: 'TV Shows', href: '/tv-shows' }
	];
</script>

<header class="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
	<div class="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3">
		<a href="/" class="flex items-center gap-2.5">
			<span
				class="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-red-500 to-orange-500 text-lg shadow-lg shadow-red-500/25"
			>
				🎬
			</span>
			<span class="flex flex-col leading-none">
				<span class="text-base font-bold tracking-tight text-white">PWA App</span>
				<span class="text-[11px] font-medium tracking-widest text-gray-400 uppercase"
					>Movies & TVs</span
				>
			</span>
		</a>

		<nav class="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1">
			{#each links as link (link.href)}
				{@const active =
					link.href === '/' ? page.url.pathname === '/' : page.url.pathname.startsWith(link.href)}
				<a
					href={link.href}
					class={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${active ? 'bg-white text-slate-950 shadow' : 'text-gray-300 hover:bg-white/10 hover:text-white'}`}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="hidden items-center sm:flex">
			<span
				class="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300"
			>
				● 10 movies loaded
			</span>
		</div>
	</div>
</header>
