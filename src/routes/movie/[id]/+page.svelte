<script lang="ts">
	import type { PageProps } from './$types';
	import TopBilledCast from '#lib/components/TopBilledCast.svelte';
	import { moviesStore } from '#lib/store/movies.svelte.ts';
	import type { Movie } from '#lib/models/Movie.ts';
	import { castStore } from '#lib/store/cast.svelte.ts';
	import { crewStore } from '#lib/store/crew.svelte.ts';

	const { params }: PageProps = $props();

	const movie = $derived(moviesStore.get(Number(params.id)) ?? ({} as Movie));

	const crew = $derived(crewStore.featuredCrew() ?? []);

	const cast = $derived(
		castStore.query().where('movie_id', Number(params.id)).sort('order').take(15) ?? []
	);

	const backgroundImage = $derived(
		movie?.backdrop_path ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}` : null
	);

	function formatRelease(dateStr: string): string {
		if (!dateStr) return movie?.release_date ?? '';
		const d = new Date(dateStr);
		if (Number.isNaN(d.getTime())) return movie?.release_date ?? '';
		const mm = String(d.getMonth() + 1).padStart(2, '0');
		const dd = String(d.getDate()).padStart(2, '0');
		const yyyy = d.getFullYear();
		return `${mm}/${dd}/${yyyy}`;
	}

	function genreText(): string {
		if (!movie?.genres?.length) return '';
		const names = movie.genres.map((g) => g.name);
		if (names.length === 2) return names.join(' and ');
		if (names.length > 2) {
			return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
		}
		return names[0];
	}

	function scoreColor(score: number): string {
		if (score >= 7) return '#21d07a';
		if (score >= 4) return '#d2d531';
		return '#db2360';
	}

	function scoreTrack(score: number): string {
		if (score >= 7) return '#204529';
		if (score >= 4) return '#423d0f';
		return '#571435';
	}

	function crewJobs(name: string): string {
		const jobs = crew.filter((c) => c.name === name).map((c) => c.job);
		return [...new Set(jobs)].join(', ');
	}

	function uniqueCrew(): { name: string; jobs: string }[] {
		const seen = new Map<string, string>();
		for (const c of crew) {
			if (!seen.has(c.name)) seen.set(c.name, crewJobs(c.name));
		}
		return [...seen.entries()].map(([name, jobs]) => ({ name, jobs })).slice(0, 6);
	}
</script>

<svelte:head>
	<title>{movie ? `${movie.title} (${movie.year})` : 'Movie details'}</title>
	<meta name="description" content={movie?.overview ?? 'Movie details'} />
</svelte:head>

{#if !movie}
	<p class="mx-auto w-full max-w-7xl px-6 py-16 text-gray-500">Loading movie…</p>
{:else}
	<section
		class="h-3/4 bg-[#0e1b29] bg-cover bg-center bg-no-repeat text-white"
		style={backgroundImage ? `background-image: url('${backgroundImage}')` : undefined}
	>
		<div class="bg-linear-to-r from-[#0e1b29]/95 via-[#0e1b29]/70 to-[#0e1b29]/30">
			<div class="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
				<div class="flex flex-col gap-6 lg:flex-row">
					<div class="w-50 shrink-0">
						{#if movie.poster_path}
							<img
								src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
								alt={movie.title}
								class="aspect-2/3 rounded-2xl w-full object-cover"
							/>
						{/if}
					</div>

					<!-- Main info -->
					<div class="min-w-0 flex-1 py-2">
						<h1 class="text-3xl font-bold tracking-tight lg:text-4xl">
							{movie.title}
							<span class="font-normal opacity-80">({movie.year})</span>
						</h1>

						<div class="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[15px] text-gray-200">
							<span>{formatRelease(movie.release_date)}</span>
							<span>({movie.origin_country?.[0]})</span>
							<span class="mx-1">•</span>
							<span>{genreText()}</span>
							{#if movie.runtime}
								<span class="mx-1">•</span>
								<span>{movie.formattedRuntime}</span>
							{/if}
						</div>

						<!-- Score + actions -->
						<div class="mt-5 flex flex-wrap items-center gap-4">
							<div class="flex items-center gap-2.5">
								<div
									class="relative flex h-17 w-17 items-center justify-center rounded-full bg-[#081c22]"
									style={`background: conic-gradient(${scoreColor(movie.vote_average)} ${movie.vote_average * 36}deg, ${scoreTrack(movie.vote_average)} 0deg)`}
								>
									<div class="flex h-14 w-14 items-center justify-center rounded-full bg-[#081c22]">
										<span class="text-xl font-bold text-white">
											{Math.round(movie.vote_average * 10)}<span class="text-xs align-top">%</span>
										</span>
									</div>
								</div>
								<div class="text-[17px] font-bold leading-tight">User<br />Score</div>
							</div>

							<button
								class="rounded-full bg-[#032541] px-4 py-2 text-[15px] font-semibold text-white transition hover:bg-[#01447d]"
							>
								What's your <span class="underline decoration-dotted underline-offset-4">Vibe?</span
								>
								<span class="ml-1 inline-block rounded-full bg-white/20 px-1 text-xs">i</span>
							</button>

							<div class="flex items-center gap-3">
								<button
									title="Add to list"
									class="flex h-11 w-11 items-center justify-center rounded-full bg-[#032541] text-white transition hover:bg-[#01447d]"
								>
									<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
										><path
											d="M4 6h2v2H4zm0 5h2v2H4zm0 5h2v2H4zm3-10h13v2H7zm0 5h13v2H7zm0 5h13v2H7z"
										/></svg
									>
								</button>
								<button
									title="Favorite"
									class="flex h-11 w-11 items-center justify-center rounded-full bg-[#032541] text-white transition hover:bg-[#01447d]"
								>
									<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
										><path
											d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.6 5 6.1 5c2 0 3.4 1.1 4.2 2.3h3.4C14.5 6.1 15.9 5 17.9 5c3.5 0 5.4 3.6 3.8 6.8C19.5 16.1 12 21 12 21z"
											transform="scale(0.9) translate(1.3 1)"
										/></svg
									>
								</button>
								<button
									title="Watchlist"
									class="flex h-11 w-11 items-center justify-center rounded-full bg-[#032541] text-white transition hover:bg-[#01447d]"
								>
									<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
										><path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z" /></svg
									>
								</button>
							</div>

							<span class="flex items-center gap-2 text-[16px] font-semibold text-gray-300">
								<span class="text-xl">▶</span> Play Trailer
							</span>
						</div>

						<h2 class="mt-6 text-[21px] font-semibold">Overview</h2>
						<p class="mt-2 max-w-4xl text-[16px] leading-relaxed text-gray-100">
							{movie.overview}
						</p>

						<!-- Crew -->
						<div class="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3">
							{#each uniqueCrew() as person (person.name)}
								<div>
									<p
										class="text-[16px] font-bold underline decoration-gray-500/50 underline-offset-4"
									>
										{person.name}
									</p>
									<p class="mt-1 text-[14px] text-gray-300">{person.jobs}</p>
								</div>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- BODY — white like TMDB -->
	<section class="bg-white text-gray-900">
		<div class="mx-auto grid w-full max-w-7xl gap-8 px-6 py-8 lg:grid-cols-[1fr_260px] lg:px-10">
			<TopBilledCast {cast} />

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
		</div>
	</section>
{/if}
