export type PhotoFilter = {
	id: string;
	label: string;
	/** Matriz de cor 4x5 (RGBA), com deslocamentos normalizados entre 0 e 1. */
	matrix: number[];
	/** Cor do neon da moldura, combinando com o clima do filtro. */
	neon: string;
	/** Intensidade do granulado de filme (0 = sem granulado). */
	grain?: number;
};

// Matrizes baseadas na pesquisa em src/effects.md (filtros do modo foto de Batman: Arkham Knight).
export const PHOTO_FILTERS: PhotoFilter[] = [
	{
		id: "normal",
		label: "Normal",
		neon: "#FFD400",
		matrix: [
			1, 0, 0, 0, 0,
			0, 1, 0, 0, 0,
			0, 0, 1, 0, 0,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "crusader",
		label: "Crusader",
		neon: "#FFC83D",
		matrix: [
			1.12, 0.05, 0.0, 0, -0.02,
			0.03, 1.08, 0.03, 0, -0.02,
			0.0, 0.05, 1.15, 0, -0.02,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "theKnight",
		label: "The Knight",
		neon: "#4DA3FF",
		matrix: [
			0.85, 0.1, 0.05, 0, -0.08,
			0.05, 0.9, 0.1, 0, -0.06,
			0.1, 0.15, 1.15, 0, -0.02,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "noir",
		label: "Noir",
		neon: "#FFFFFF",
		matrix: [
			0.5, 0.9, 0.2, 0, -0.25,
			0.5, 0.9, 0.2, 0, -0.25,
			0.5, 0.9, 0.2, 0, -0.25,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "fear",
		label: "Fear",
		neon: "#FF8A00",
		matrix: [
			1.25, 0.2, 0.0, 0, -0.05,
			0.15, 0.85, 0.0, 0, -0.08,
			0.0, 0.05, 0.4, 0, -0.1,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "cold",
		label: "Cold",
		neon: "#3EF2FF",
		matrix: [
			0.7, 0.0, 0.1, 0, -0.05,
			0.05, 0.95, 0.2, 0, 0.0,
			0.1, 0.25, 1.35, 0, 0.05,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "killingJoke",
		label: "Killing Joke",
		neon: "#C04DFF",
		matrix: [
			1.3, -0.1, 0.35, 0, -0.08,
			-0.1, 1.25, -0.1, 0, -0.08,
			0.35, -0.1, 1.3, 0, -0.05,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "poison",
		label: "Poison",
		neon: "#39FF6A",
		matrix: [
			0.75, 0.1, 0.0, 0, -0.05,
			0.1, 1.25, 0.1, 0, -0.02,
			0.0, 0.15, 0.75, 0, -0.05,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "film",
		label: "Film",
		neon: "#FF7A45",
		grain: 0.1,
		matrix: [
			1.08, 0.05, 0.0, 0, 0.03,
			0.02, 1.02, 0.04, 0, 0.03,
			0.0, 0.08, 1.1, 0, 0.05,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "robin",
		label: "Robin",
		neon: "#FF3B3B",
		matrix: [
			1.25, 0.1, 0.0, 0, -0.03,
			0.05, 1.1, 0.0, 0, -0.02,
			0.0, 0.0, 0.85, 0, -0.04,
			0, 0, 0, 1, 0,
		],
	},
	{
		id: "toxic",
		label: "Toxic",
		neon: "#B6FF00",
		matrix: [
			0.9, 0.35, 0.0, 0, -0.08,
			0.2, 1.35, 0.05, 0, -0.05,
			0.0, 0.1, 0.45, 0, -0.1,
			0, 0, 0, 1, 0,
		],
	},
];
