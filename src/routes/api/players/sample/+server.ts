import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

/**
 * Sample player data endpoint.
 * Returns hardcoded players for MVP demonstration.
 * TODO: Replace with database queries once schema is implemented.
 */
export const GET: RequestHandler = async () => {
	const samplePlayers = [
		{ id: 1, name: 'Erling Haaland', position: 'Forward', club: 'Manchester City' },
		{ id: 2, name: 'Kevin De Bruyne', position: 'Midfielder', club: 'Manchester City' },
		{ id: 3, name: 'Mohamed Salah', position: 'Forward', club: 'Liverpool' },
		{ id: 4, name: 'Virgil van Dijk', position: 'Defender', club: 'Liverpool' },
		{ id: 5, name: 'Reece James', position: 'Defender', club: 'Chelsea' }
	];

	return json(samplePlayers, {
		headers: {
			'Cache-Control': 'public, max-age=300, stale-while-revalidate=600'
		}
	});
};
