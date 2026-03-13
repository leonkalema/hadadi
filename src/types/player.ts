/**
 * Core player entity.
 */
export interface Player {
	readonly id: number;
	readonly name: string;
	readonly position: Position;
	readonly club: string;
	readonly nationality?: string;
}

/**
 * Valid player positions.
 */
export type Position = 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';

/**
 * Squad of 11 players.
 */
export interface Squad {
	readonly players: readonly [
		Player,
		Player,
		Player,
		Player,
		Player,
		Player,
		Player,
		Player,
		Player,
		Player,
		Player
	];
}

/**
 * Chemistry score breakdown.
 */
export interface ChemistryScore {
	readonly total: number;
	readonly breakdown: {
		readonly coPlayBonus: number;
		readonly clubSynergy: number;
		readonly nationalitySynergy: number;
		readonly positionFit: number;
	};
}
