import { TvShow } from '#lib/models/TvShow';
import BaseStore from './BaseStore.svelte';

class TvShowsStore extends BaseStore<TvShow, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(TvShow);
	}

	get shows(): TvShow[] {
		return this.getAll();
	}
}

export const tvShowsStore = new TvShowsStore();

$effect.root(() => {
	$effect(() => {
		console.log('[tvShowsStore]', $state.snapshot(tvShowsStore.data));
	});
});
