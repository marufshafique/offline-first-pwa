export type Genre = {
	id: number;
	name: string;
};

export type ProductionCompany = {
	id: number;
	logo_path: string | null;
	name: string;
	origin_country: string;
};

export type ProductionCountry = {
	iso_3166_1: string;
	name: string;
};

export type SpokenLanguage = {
	english_name: string;
	iso_639_1: string;
	name: string;
};

export class Movie {
	adult: boolean;
	backdrop_path: string | null;
	genre_ids: number[];
	id: number;
	original_language: string;
	original_title: string;
	overview: string;
	popularity: number;
	poster_path: string | null;
	release_date: string;
	softcore: boolean;
	title: string;
	video: boolean;
	vote_average: number;
	vote_count: number;
	budget: number;
	genres: Genre[];
	homepage: string | null;
	imdb_id: string | null;
	origin_country: string[];
	production_companies: ProductionCompany[];
	production_countries: ProductionCountry[];
	revenue: number;
	runtime: number | null;
	spoken_languages: SpokenLanguage[];
	status: string;
	tagline: string | null;

	constructor(data: Movie) {
		this.adult = data.adult;
		this.backdrop_path = data.backdrop_path;
		this.genre_ids = data.genre_ids ?? [];
		this.id = data.id;
		this.original_language = data.original_language;
		this.original_title = data.original_title;
		this.overview = data.overview;
		this.popularity = data.popularity;
		this.poster_path = data.poster_path;
		this.release_date = data.release_date;
		this.softcore = data.softcore ?? false;
		this.title = data.title;
		this.video = data.video;
		this.vote_average = data.vote_average;
		this.vote_count = data.vote_count;
		this.budget = data.budget ?? 0;
		this.genres = data.genres ?? [];
		this.homepage = data.homepage ?? null;
		this.imdb_id = data.imdb_id ?? null;
		this.origin_country = data.origin_country ?? [];
		this.production_companies = data.production_companies ?? [];
		this.production_countries = data.production_countries ?? [];
		this.revenue = data.revenue ?? 0;
		this.runtime = data.runtime ?? null;
		this.spoken_languages = data.spoken_languages ?? [];
		this.status = data.status ?? '';
		this.tagline = data.tagline ?? null;
	}

	get year(): string {
		return this.release_date ? this.release_date.slice(0, 4) : '';
	}

	get formattedRuntime(): string {
		if (!this.runtime) return '—';
		const h = Math.floor(this.runtime / 60);
		const m = this.runtime % 60;
		return h > 0 ? `${h}h ${m}m` : `${m}m`;
	}
}
