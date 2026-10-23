export type PrimaryKeyValue = string | number;

export type ModelConstructor<T> = new (data: T) => T;

export default abstract class BaseStore<
	T extends Record<K, PrimaryKeyValue>,
	K extends string = 'id'
> {
	abstract readonly primaryKey: K;

	data = $state<Record<PrimaryKeyValue, T>>({});

	constructor(protected Model: ModelConstructor<T>) {}

	protected getKey(item: T): PrimaryKeyValue {
		return item[this.primaryKey];
	}

	insert(item: T | T[]): void {
		const items = Array.isArray(item) ? item : [item];

		for (const entry of items) {
			const key = this.getKey(entry);
			this.data[key] = new this.Model(entry);
		}
	}

	get(id: PrimaryKeyValue): T | undefined {
		return this.data[id];
	}

	getAll(): T[] {
		return Object.values(this.data);
	}
}
