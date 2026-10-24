# Basics — Movies & TV Shows Browser

Demo app for the article "Building Offline-Capable Web Apps using Vite PWA and Workbox" — a small SvelteKit app for browsing movies and TV shows via the [TMDB API](https://www.themoviedb.org/documentation/api).

## Setup

```sh
yarn install
cp .env.dist .env
```

Add your TMDB API key to `.env`:

```
VITE_TMDB_API_KEY=your_key_here
```

Get a key at https://www.themoviedb.org/settings/api (free account required).

## Developing

```sh
yarn dev
```

## Building

```sh
yarn build
```
