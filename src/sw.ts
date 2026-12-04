import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import {
	cleanupOutdatedCaches,
	createHandlerBoundToURL,
	precacheAndRoute
} from 'workbox-precaching';
import { NavigationRoute, registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst, StaleWhileRevalidate } from 'workbox-strategies';

declare const self: ServiceWorkerGlobalScope & {
	__WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

registerRoute(new NavigationRoute(createHandlerBoundToURL('/')));

registerRoute(
	({ request }) =>
		request.destination === 'style' ||
		request.destination === 'script' ||
		request.destination === 'worker',
	new StaleWhileRevalidate({
		cacheName: 'static-resources',
		plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
	})
);

registerRoute(
	({ url, request }) =>
		request.destination === 'font' ||
		url.origin === 'https://fonts.googleapis.com' ||
		url.origin === 'https://fonts.gstatic.com',
	new CacheFirst({
		cacheName: 'fonts',
		plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
	})
);

registerRoute(
	({ url }) => url.href.startsWith('https://image.tmdb.org/t/p'),
	new CacheFirst({
		cacheName: 'tmdb-images',
		plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
	})
);

registerRoute(
	({ url }) => url.href.startsWith('https://api.themoviedb.org/3/'),
	new NetworkFirst({
		cacheName: 'tmdb-api',
		networkTimeoutSeconds: 10,
		plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })]
	}),
	'GET'
);
