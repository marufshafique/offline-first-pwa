import { Show } from '#lib/models/Show';
import BaseStore from './BaseStore.svelte';

class ShowsStore extends BaseStore<Show, 'id'> {
	readonly primaryKey = 'id' as const;

	constructor() {
		super(Show);
	}

	get shows(): Show[] {
		return this.getAll();
	}
}

export const showsStore = new ShowsStore();

$effect.root(() => {
	$effect(() => {
		console.log('[showsStore]', $state.snapshot(showsStore.data));
	});
});
