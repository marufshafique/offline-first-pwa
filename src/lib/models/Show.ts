export type Genre = {
	id: number;
	name: string;
};

export class Show {
	adult: boolean;
	backdrop_path: string | null;
	genre_ids: number[];
	id: number;
	origin_country: string[];
	original_language: string;
	original_name: string;
	overview: string;
	popularity: number;
	poster_path: string | null;
	first_air_date: string;
	last_air_date: string;
	name: string;
	vote_average: number;
	vote_count: number;
	genres: Genre[];
	status: string;
	number_of_seasons: number;
	number_of_episodes: number;
	episode_run_time: number[];
	tagline: string | null;

	constructor(data: Show) {
		this.adult = data.adult;
		this.backdrop_path = data.backdrop_path;
		this.genre_ids = data.genre_ids ?? [];
		this.id = data.id;
		this.origin_country = data.origin_country ?? [];
		this.original_language = data.original_language;
		this.original_name = data.original_name;
		this.overview = data.overview;
		this.popularity = data.popularity;
		this.poster_path = data.poster_path;
		this.first_air_date = data.first_air_date;
		this.last_air_date = data.last_air_date ?? '';
		this.name = data.name;
		this.vote_average = data.vote_average;
		this.vote_count = data.vote_count;
		this.genres = data.genres ?? [];
		this.status = data.status ?? '';
		this.number_of_seasons = data.number_of_seasons ?? 0;
		this.number_of_episodes = data.number_of_episodes ?? 0;
		this.episode_run_time = data.episode_run_time ?? [];
		this.tagline = data.tagline ?? null;
	}

	get year(): string {
		return this.first_air_date ? this.first_air_date.slice(0, 4) : '';
	}

	get formattedReleaseDate(): string {
		if (!this.first_air_date) {
			return '';
		}

		const d = new Date(this.first_air_date);
		if (Number.isNaN(d.getTime())) {
			return this.first_air_date;
		}

		const mm = String(d.getMonth() + 1).padStart(2, '0');
		const dd = String(d.getDate()).padStart(2, '0');
		const yyyy = d.getFullYear();

		return `${mm}/${dd}/${yyyy}`;
	}

	get formattedRuntime(): string {
		const runtime = this.episode_run_time?.[0];
		if (!runtime) return '—';
		const h = Math.floor(runtime / 60);
		const m = runtime % 60;
		return h > 0 ? `${h}h ${m}m` : `${m}m`;
	}

	get genreText(): string {
		if (!this.genres?.length) {
			return '';
		}

		const names = this.genres.map((g) => g.name);
		if (names.length === 2) {
			return names.join(' and ');
		}

		if (names.length > 2) {
			return names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1];
		}

		return names[0];
	}

	get scoreColor(): string {
		if (this.vote_average >= 7) {
			return '#21d07a';
		}

		if (this.vote_average >= 4) {
			return '#d2d531';
		}

		return '#db2360';
	}

	get scoreTrack(): string {
		if (this.vote_average >= 7) {
			return '#204529';
		}

		if (this.vote_average >= 4) {
			return '#423d0f';
		}

		return '#571435';
	}
}
