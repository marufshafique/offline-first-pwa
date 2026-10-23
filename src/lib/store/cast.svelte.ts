import { Cast } from '#lib/models/Cast.ts';
import BaseStore from './BaseStore.svelte';

class CastStore extends BaseStore<Cast, 'id'> {
	readonly primaryKey = 'id' as const;

  constructor() {
    super(Cast);
  }
}

export const castStore = new CastStore();

$effect.root(() => {
  $effect(() => {
    console.log('[CastStore]', $state.snapshot(castStore.data));
  });
});
