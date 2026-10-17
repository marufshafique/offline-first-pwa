import type { PageLoad } from './$types';
import type { Movie } from '#lib/models/Movie';
export const ssr = false;

type NowPlayingResponse = {
	page: number;
	results: Movie[];
	total_pages: number;
	total_results: number;
};

export const load: PageLoad = async ({ fetch }) => {
	const apiKey = import.meta.env.VITE_TMDB_API_KEY;

	const response = await fetch(
		`https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1&api_key=${apiKey}`
	);

	if (!response.ok) {
		throw new Error(`TMDB request failed: ${response.status} ${response.statusText}`);
	}

	return (await response.json()) as NowPlayingResponse;
};
