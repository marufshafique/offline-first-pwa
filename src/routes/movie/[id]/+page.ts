import type { PageLoad } from './$types';
import type { Crew as CrewMember } from '#lib/models/Crew';
import axios from 'axios';
import tmdbApi from '#lib/plugins/axios';
import type { Movie } from '#lib/models/Movie.ts';
import { moviesStore } from '#lib/store/movies.svelte.ts';
export const ssr = false;

export type CastMember = {
	id: number;
	name: string;
	character: string;
	profile_path: string | null;
	order: number;
};

export type { CrewMember };

export type VideoResult = {
	id: string;
	key: string;
	name: string;
	site: string;
	type: string;
	official: boolean;
};

export type ReleaseDateEntry = {
	certification: string;
	iso_639_1: string;
	release_date: string;
	type: number;
	note: string;
};

const baseParams = (apiKey: string) => ({
	language: 'en-US',
	api_key: apiKey
});

export const load: PageLoad = async ({ params }) => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;
	const { id } = params;

	try {
		const [detailsRes, creditsRes, videosRes, releasesRes, providersRes] = await Promise.all([
			tmdbApi.get<Movie>(`/movie/${id}`, { params: baseParams(apiKey) }),
			tmdbApi.get<{ id: number; cast: CastMember[]; crew: CrewMember[] }>(`/movie/${id}/credits`, {
				params: baseParams(apiKey)
			}),
			tmdbApi.get<{ results: VideoResult[] }>(`/movie/${id}/videos`, {
				params: baseParams(apiKey)
			}),
			tmdbApi.get<{ results: { iso_3166_1: string; release_dates: ReleaseDateEntry[] }[] }>(
				`/movie/${id}/release_dates`,
				{ params: { api_key: apiKey } }
			),
			tmdbApi.get(`/movie/${id}/watch/providers`, { params: { api_key: apiKey } })
		]);

		moviesStore.insert(detailsRes.data);

		const cast = [...(creditsRes.data.cast ?? [])].sort((a, b) => a.order - b.order).slice(0, 15);

		// Prefer director / writers for the crew strip like TMDB
		const crew = creditsRes.data.crew ?? [];
		const pickJobs = ['Director', 'Screenplay', 'Story', 'Writer', 'Novel'];
		const featuredCrew = pickJobs.flatMap((job) => crew.filter((c) => c.job === job)).slice(0, 6);
		const crewDisplay = featuredCrew.length > 0 ? featuredCrew : crew.slice(0, 6);

		const trailers = (videosRes.data.results ?? []).filter(
			(r) => r.site === 'YouTube' && (r.type === 'Trailer' || r.type === 'Teaser')
		);
		const trailer = trailers.find((t) => t.official) ?? trailers[0] ?? null;

		// Certification like "R" + country like "FR" / "US"
		let certification = '';
		let certificationCountry = '';
		let localizedDate = '';
		const releaseResults = releasesRes.data.results ?? [];
		const usEntry =
			releaseResults.find((r) => r.iso_3166_1 === 'US') ??
			releaseResults.find((r) => r.release_dates?.some((d) => d.certification));
		if (usEntry) {
			const dated = usEntry.release_dates.find((d) => d.certification) ?? usEntry.release_dates[0];
			if (dated) {
				certification = dated.certification;
				certificationCountry = usEntry.iso_3166_1;
				localizedDate = dated.release_date;
			}
		}

		const providersData = providersRes.data?.results ?? {};
		const providerRegion =
			providersData['US'] ?? providersData['FR'] ?? Object.values(providersData)[0];
		const watchProvider = providerRegion?.flatrate?.[0] ?? providerRegion?.rent?.[0] ?? null;
		const watchLink: string | null = providerRegion?.link ?? null;

		return {
			movie: detailsRes.data,
			cast,
			crew: crewDisplay,
			trailerKey: trailer?.key ?? null,
			certification,
			certificationCountry,
			certificationDate: localizedDate,
			watchProvider,
			watchLink
		};
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				`TMDB request failed: ${error.response?.status ?? 'unknown'} ${error.response?.statusText ?? error.message}`
			);
		}

		throw error;
	}
};
