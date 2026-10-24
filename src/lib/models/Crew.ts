export class Crew {
	adult: boolean;
	credit_id: string;
	department: string;
	gender: number;
	id: number;
	job: string;
	known_for_department: string;
	name: string;
	original_name: string;
	movie_id?: number;
	show_id?: number;
	popularity: number;
	profile_path: string | null;

	constructor(data: Crew) {
		this.adult = data.adult;
		this.credit_id = data.credit_id;
		this.department = data.department;
		this.gender = data.gender;
		this.id = data.id;
		this.job = data.job;
		this.known_for_department = data.known_for_department;
		this.name = data.name;
		this.original_name = data.original_name;
		this.popularity = data.popularity;
		this.profile_path = data.profile_path;
		this.movie_id = data.movie_id;
		this.show_id = data.show_id;
	}
}
