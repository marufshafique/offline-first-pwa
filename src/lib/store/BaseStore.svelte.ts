export type PrimaryKeyValue = string | number;

export type ModelConstructor<T> = new (data: T) => T;

export type WhereOperator = '=' | '==' | '===' | '!=' | '!==' | '>' | '>=' | '<' | '<=';

function matches<T>(item: T, field: keyof T, op: WhereOperator, value: unknown): boolean {
	const actual = item[field];

	switch (op) {
		case '=':
		case '==':
		case '===':
			return actual === value;
		case '!=':
		case '!==':
			return actual !== value;
		case '>':
			return (actual as number) > (value as number);
		case '>=':
			return (actual as number) >= (value as number);
		case '<':
			return (actual as number) < (value as number);
		case '<=':
			return (actual as number) <= (value as number);
	}
}

export class StoreQuery<T> extends Array<T> {
	static get [Symbol.species]() {
		return Array;
	}

	constructor(items: T[] | number = []) {
		super();
		if (typeof items === 'number') {
			// Defensive: called with a length (e.g. legacy species path). Pre-size only.
			this.length = items;
			return;
		}
		for (const item of items) this.push(item);
	}

	where<F extends keyof T>(field: F, value: T[F]): StoreQuery<T>;
	where<F extends keyof T>(field: F, op: WhereOperator, value: T[F]): StoreQuery<T>;
	where<F extends keyof T>(field: F, opOrValue: T[F] | WhereOperator, value?: T[F]): StoreQuery<T> {
		const op: WhereOperator = value === undefined ? '=' : (opOrValue as WhereOperator);
		const expected: unknown = value === undefined ? opOrValue : value;

		const source: T[] = Array.from(this);
		const filtered = source.filter((item) => matches(item, field, op, expected));
		return new StoreQuery(filtered);
	}

	first(): T | undefined {
		return this[0];
	}

	get(): T[] {
		return [...this];
	}
}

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

	query(): StoreQuery<T> {
		return new StoreQuery(this.getAll());
	}

	where<F extends keyof T>(field: F, value: T[F]): StoreQuery<T>;
	where<F extends keyof T>(field: F, op: WhereOperator, value: T[F]): StoreQuery<T>;
	where<F extends keyof T>(field: F, opOrValue: T[F] | WhereOperator, value?: T[F]): StoreQuery<T> {
		if (value === undefined) {
			return this.query().where(field, opOrValue as T[F]);
		}

		return this.query().where(field, opOrValue as WhereOperator, value);
	}
}
