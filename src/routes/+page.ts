import type { PageLoad } from './$types';
import type { Movie } from '#lib/models/Movie';
import axios from 'axios';
import tmdbApi from '#lib/plugins/axios';
import { nowPlayingStore } from '#lib/store/now_playing.svelte.ts';
export const ssr = false;

type NowPlayingResponse = {
	page: number;
	results: Movie[];
	total_pages: number;
	total_results: number;
};

export const load: PageLoad = async () => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;

	try {
		const { data } = await tmdbApi.get<NowPlayingResponse>('/movie/now_playing', {
			params: {
				language: 'en-US',
				page: 1,
				api_key: apiKey
			}
		});

    nowPlayingStore.insert(data.results);
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				`TMDB request failed: ${error.response?.status ?? 'unknown'} ${error.response?.statusText ?? error.message}`
			);
		}

		throw error;
	}
};
