import { Movie } from '#lib/models/Movie';

class NowPlayingStore {
	movies = $state<Movie[]>([]);

	insert(movie: Movie): void {
		const exists = this.movies.some((m) => m.id === movie.id);
		if (!exists) {
			this.movies.push(movie instanceof Movie ? movie : new Movie(movie));
		}
	}

	insertMany(movies: Movie[]): void {
		for (const movie of movies) {
			this.insert(movie);
		}
	}

	set(movies: Movie[]): void {
		this.movies = movies.map((m) => (m instanceof Movie ? m : new Movie(m)));
	}

	update(id: number, data: Partial<Movie>): boolean {
		const index = this.movies.findIndex((m) => m.id === id);
		if (index === -1) return false;
		Object.assign(this.movies[index], data);
		return true;
	}

	get(id: number): Movie | undefined {
		return this.movies.find((m) => m.id === id);
	}

	getAll(): Movie[] {
		return this.movies;
	}

	clear(): void {
		this.movies = [];
	}
}

export const nowPlayingStore = new NowPlayingStore();

// $inspect can't run at module level (effect_orphan) — it must run
// during component init. Use $effect.root so logging works globally.
$effect.root(() => {
	$effect(() => {
		console.log('[nowPlayingStore]', $state.snapshot(nowPlayingStore.movies));
	});
});
