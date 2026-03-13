import { describe, it, expect } from 'vitest';
import { GET } from '../../../src/routes/api/players/sample/+server';

describe('GET /api/players/sample', () => {
	it('returns array of sample players', async () => {
		const response = await GET();
		const data = await response.json();

		expect(Array.isArray(data)).toBe(true);
		expect(data.length).toBeGreaterThan(0);
	});

	it('returns players with required fields', async () => {
		const response = await GET();
		const data = await response.json();

		data.forEach((player: unknown) => {
			expect(player).toHaveProperty('id');
			expect(player).toHaveProperty('name');
			expect(player).toHaveProperty('position');
			expect(player).toHaveProperty('club');
		});
	});

	it('sets cache headers for performance', async () => {
		const response = await GET();
		const cacheControl = response.headers.get('Cache-Control');

		expect(cacheControl).toContain('public');
		expect(cacheControl).toContain('max-age=300');
		expect(cacheControl).toContain('stale-while-revalidate');
	});

	it('returns valid player positions', async () => {
		const response = await GET();
		const data = await response.json();
		const validPositions = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];

		data.forEach((player: { position: string }) => {
			expect(validPositions).toContain(player.position);
		});
	});
});
