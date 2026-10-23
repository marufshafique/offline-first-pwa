import { Movie } from '#lib/models/Movie';
import BaseStore from './BaseStore.svelte';

class NowPlayingStore extends BaseStore<Movie, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(Movie);
	}

	get movies(): Movie[] {
		return this.getAll();
	}
}

export const nowPlayingStore = new NowPlayingStore();

$effect.root(() => {
	$effect(() => {
		console.log('[nowPlayingStore]', $state.snapshot(nowPlayingStore.data));
	});
});
