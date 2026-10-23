import { Movie } from '#lib/models/Movie';
import BaseStore from './BaseStore.svelte';

class MoviesStore extends BaseStore<Movie, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(Movie);
	}
}

export const moviesStore = new MoviesStore();

// $effect.root(() => {
// 	$effect(() => {
// 		console.log('[MoviesStore]', $state.snapshot(moviesStore.data));
// 	});
// });
