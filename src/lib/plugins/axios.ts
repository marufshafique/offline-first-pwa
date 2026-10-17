import axios from 'axios';

export const tmdbApi = axios.create({
	baseURL: 'https://api.themoviedb.org/3',
	timeout: 10_000,
	headers: {
		'Content-Type': 'application/json'
	}
});

export default tmdbApi;
