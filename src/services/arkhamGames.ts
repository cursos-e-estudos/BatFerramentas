import { Platform } from "react-native";

const arkhamGames = [
	{ steamAppId: 35140, wikipediaTitle: "Batman:_Arkham_Asylum" },
	{ steamAppId: 200260, wikipediaTitle: "Batman:_Arkham_City" },
	{ steamAppId: 209000, wikipediaTitle: "Batman:_Arkham_Origins" },
	{ steamAppId: 208650, wikipediaTitle: "Batman:_Arkham_Knight" },
];

export type ArkhamGame = {
	id: number;
	title: string;
	imageUrl?: string;
	releaseDate?: string;
	developers: string[];
	genres: string[];
	metacritic?: number;
	price?: string;
	summary?: string;
	steamUrl: string;
	wikipediaUrl: string;
};

type SteamAppDetails = {
	name: string;
	header_image?: string;
	short_description?: string;
	release_date?: { date?: string };
	developers?: string[];
	genres?: { description: string }[];
	metacritic?: { score?: number };
	price_overview?: { final_formatted?: string };
};

type SteamResponse = Record<
	string,
	{ success: boolean; data?: SteamAppDetails }
>;

type WikipediaSummary = {
	title: string;
	extract?: string;
	thumbnail?: { source: string };
	content_urls?: { mobile?: { page?: string } };
};

// A Wikimedia bloqueia (403) o User-Agent padrão do Android (okhttp).
// Na web o navegador já envia o próprio User-Agent; enviá-lo exigiria preflight CORS.
const wikipediaHeaders =
	Platform.OS === "web"
		? undefined
		: {
				"User-Agent":
					"BatFerramentas/1.0 (https://github.com/cursos-e-estudos/BatFerramentas)",
			};

async function getJson<T>(
	url: string,
	headers?: Record<string, string>,
): Promise<T> {
	const response = await fetch(url, { headers });
	if (!response.ok) throw new Error(`HTTP ${response.status}`);
	return response.json() as Promise<T>;
}

async function fetchSteamGame(appId: number) {
	const response = await getJson<SteamResponse>(
		`https://store.steampowered.com/api/appdetails?appids=${appId}&l=brazilian&cc=br`,
	);
	const app = response[appId];
	if (!app?.success || !app.data) throw new Error("Jogo não encontrado");
	return app.data;
}

function fetchWikipediaSummary(title: string) {
	return getJson<WikipediaSummary>(
		`https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`,
		wikipediaHeaders,
	);
}

function stripHtml(text?: string) {
	return text
		?.replace(/<[^>]*>/g, "")
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, "&")
		.trim();
}

async function fetchArkhamGame({
	steamAppId,
	wikipediaTitle,
}: (typeof arkhamGames)[number]): Promise<ArkhamGame> {
	// A Steam não libera CORS no navegador; na web o card usa só a Wikipédia.
	const [steamResult, wikipediaResult] = await Promise.allSettled([
		fetchSteamGame(steamAppId),
		fetchWikipediaSummary(wikipediaTitle),
	]);
	const steam =
		steamResult.status === "fulfilled" ? steamResult.value : undefined;
	const wikipedia =
		wikipediaResult.status === "fulfilled" ? wikipediaResult.value : undefined;

	if (!steam && !wikipedia) throw new Error("Falha ao consultar as APIs");

	return {
		id: steamAppId,
		title: wikipedia?.title ?? steam?.name ?? wikipediaTitle,
		imageUrl: steam?.header_image ?? wikipedia?.thumbnail?.source,
		releaseDate: steam?.release_date?.date,
		developers: steam?.developers ?? [],
		genres: steam?.genres?.map((genre) => genre.description) ?? [],
		metacritic: steam?.metacritic?.score,
		price: steam?.price_overview?.final_formatted,
		summary: wikipedia?.extract ?? stripHtml(steam?.short_description),
		steamUrl: `https://store.steampowered.com/app/${steamAppId}`,
		wikipediaUrl:
			wikipedia?.content_urls?.mobile?.page ??
			`https://pt.wikipedia.org/wiki/${wikipediaTitle}`,
	};
}

export async function fetchArkhamGames() {
	const results = await Promise.allSettled(arkhamGames.map(fetchArkhamGame));
	const games = results.flatMap((result) =>
		result.status === "fulfilled" ? [result.value] : [],
	);
	if (games.length === 0) throw new Error("Nenhum jogo pôde ser carregado");
	return games;
}
