import type { PageLoad } from './$types';
import type { Crew } from '#lib/models/Crew';
import axios from 'axios';
import tmdbApi from '#lib/plugins/axios';
import type { Show } from '#lib/models/Show.ts';
import { showsStore } from '#lib/store/shows.svelte.ts';
import { crewStore } from '#lib/store/crew.svelte.ts';
import type { Cast } from '#lib/models/Cast.ts';
import { castStore } from '#lib/store/cast.svelte.ts';
export const ssr = false;

type TvCreditsResponse = {
	id: number;
	cast: Cast[];
	crew: Crew[];
};

const baseParams = (apiKey: string) => ({
	language: 'en-US',
	api_key: apiKey
});

export const load: PageLoad = async ({ params }) => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;
	const { id } = params;

	try {
		const [detailsRes, creditsRes] = await Promise.all([
			tmdbApi.get<Show>(`/tv/${id}`, { params: baseParams(apiKey) }),
			tmdbApi.get<TvCreditsResponse>(`/tv/${id}/credits`, {
				params: baseParams(apiKey)
			})
		]);

		showsStore.insert(detailsRes.data);
		crewStore.insert(creditsRes.data.crew.map((c) => ({ ...c, show_id: detailsRes.data.id })));
		castStore.insert(creditsRes.data.cast.map((c) => ({ ...c, show_id: detailsRes.data.id })));
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				`TMDB request failed: ${error.response?.status ?? 'unknown'} ${error.response?.statusText ?? error.message}`
			);
		}

		throw error;
	}
};
