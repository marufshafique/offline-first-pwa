import { Crew } from '#lib/models/Crew.ts';
import BaseStore from './BaseStore.svelte';

class CrewStore extends BaseStore<Crew, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(Crew);
	}

	featuredCrewForMovie(movieId: number) {
		const movieCrew = this.query().where('movie_id', movieId);
		const pickJobs = ['Director', 'Screenplay', 'Story', 'Writer', 'Novel'];
		const picked = pickJobs.flatMap((job) => movieCrew.filter((c) => c.job === job)).slice(0, 6);

		return picked.length > 0 ? picked : movieCrew.slice(0, 6);
	}

	featuredCrewForShow(showId: number) {
		const showCrew = this.query().where('show_id', showId);
		const pickJobs = ['Director', 'Screenplay', 'Story', 'Writer', 'Novel', 'Creator'];
		const picked = pickJobs.flatMap((job) => showCrew.filter((c) => c.job === job)).slice(0, 6);

		return picked.length > 0 ? picked : showCrew.slice(0, 6);
	}
}

export const crewStore = new CrewStore();
