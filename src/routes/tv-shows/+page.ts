import type { PageLoad } from './$types';
import type { TvShow } from '#lib/models/TvShow';
import axios from 'axios';
import tmdbApi from '#lib/plugins/axios';
export const ssr = false;

type PopularTvResponse = {
	page: number;
	results: TvShow[];
	total_pages: number;
	total_results: number;
};

export const load: PageLoad = async () => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;

	try {
		const { data } = await tmdbApi.get<PopularTvResponse>('/tv/popular', {
			params: {
				language: 'en-US',
				page: 1,
				api_key: apiKey
			}
		});

		return data;
	} catch (error) {
		if (axios.isAxiosError(error)) {
			throw new Error(
				`TMDB request failed: ${error.response?.status ?? 'unknown'} ${error.response?.statusText ?? error.message}`
			);
		}

		throw error;
	}
};
