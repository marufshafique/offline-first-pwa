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

	constructor(data: Movie) {
		this.adult = data.adult;
		this.backdrop_path = data.backdrop_path;
		this.genre_ids = data.genre_ids;
		this.id = data.id;
		this.original_language = data.original_language;
		this.original_title = data.original_title;
		this.overview = data.overview;
		this.popularity = data.popularity;
		this.poster_path = data.poster_path;
		this.release_date = data.release_date;
		this.softcore = data.softcore;
		this.title = data.title;
		this.video = data.video;
		this.vote_average = data.vote_average;
		this.vote_count = data.vote_count;
	}
}
