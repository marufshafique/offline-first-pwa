export class TvShow {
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
	name: string;
	vote_average: number;
	vote_count: number;

	constructor(data: TvShow) {
		this.adult = data.adult;
		this.backdrop_path = data.backdrop_path;
		this.genre_ids = data.genre_ids;
		this.id = data.id;
		this.origin_country = data.origin_country;
		this.original_language = data.original_language;
		this.original_name = data.original_name;
		this.overview = data.overview;
		this.popularity = data.popularity;
		this.poster_path = data.poster_path;
		this.first_air_date = data.first_air_date;
		this.name = data.name;
		this.vote_average = data.vote_average;
		this.vote_count = data.vote_count;
	}
}
