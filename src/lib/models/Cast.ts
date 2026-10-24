export class Cast {
	adult: boolean;
	cast_id: number;
	character: string;
	credit_id: string;
	gender: number;
	id: number;
	known_for_department: string;
	name: string;
	order: number;
	original_name: string;
	popularity: number;
	movie_id?: number;
	show_id?: number;
	profile_path: string | null;

	constructor(data: Cast) {
		this.adult = data.adult;
		this.cast_id = data.cast_id;
		this.character = data.character;
		this.credit_id = data.credit_id;
		this.gender = data.gender;
		this.id = data.id;
		this.known_for_department = data.known_for_department;
		this.name = data.name;
		this.order = data.order;
		this.original_name = data.original_name;
		this.popularity = data.popularity;
		this.profile_path = data.profile_path;
		this.movie_id = data.movie_id;
		this.show_id = data.show_id;
	}
}
