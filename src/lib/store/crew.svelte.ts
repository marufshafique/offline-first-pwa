import { Crew } from '#lib/models/Crew.ts';
import BaseStore from './BaseStore.svelte';

class CrewStore extends BaseStore<Crew, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(Crew);
	}

	featuredCrew() {
		const pickJobs = ['Director', 'Screenplay', 'Story', 'Writer', 'Novel'];
		const featuredCrew = pickJobs
			.flatMap((job) => this.getAll().filter((c) => c.job === job))
			.slice(0, 6);
		const crewDisplay = featuredCrew.length > 0 ? featuredCrew : this.getAll().slice(0, 6);

		return crewDisplay;
	}
}

export const crewStore = new CrewStore();

$effect.root(() => {
	$effect(() => {
		console.log('[CrewStore]', $state.snapshot(crewStore.data));
	});
});
