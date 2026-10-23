import type { PageLoad } from './$types';
import axios from 'axios';
import tmdbApi from '#lib/plugins/axios';
import { tvShowsStore } from '#lib/store/tv_shows.svelte.ts';
export const ssr = false;

export const load: PageLoad = async () => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;

	try {
		const { data } = await tmdbApi.get('/tv/popular', {
			params: {
				language: 'en-US',
				page: 1,
				api_key: apiKey
			}
		});

    tvShowsStore.insert(data.results);
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				`TMDB request failed: ${error.response?.status ?? 'unknown'} ${error.response?.statusText ?? error.message}`
			);
		}

		throw error;
	}
};
