import { FontAwesome } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import {
	ActivityIndicator,
	FlatList,
	Image,
	Linking,
	RefreshControl,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { Colors } from "../components";
import { type ArkhamGame, fetchArkhamGames } from "../services/arkhamGames";

export default function ArkhamGames() {
	const [games, setGames] = useState<ArkhamGame[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);
	const [error, setError] = useState<string>();

	const loadGames = useCallback(async () => {
		try {
			setError(undefined);
			setGames(await fetchArkhamGames());
		} catch {
			setError("Não foi possível carregar os jogos. Verifique sua conexão.");
		} finally {
			setLoading(false);
			setRefreshing(false);
		}
	}, []);

	useEffect(() => {
		loadGames();
	}, [loadGames]);

	if (loading) {
		return (
			<View style={[styles.screen, styles.centered]}>
				<ActivityIndicator size="large" color={Colors.setima} />
				<Text style={styles.feedback}>Carregando arquivos do Arkham...</Text>
			</View>
		);
	}

	if (error) {
		return (
			<View style={[styles.screen, styles.centered]}>
				<FontAwesome
					name="exclamation-triangle"
					size={32}
					color={Colors.quinta}
				/>
				<Text style={styles.feedback}>{error}</Text>
				<TouchableOpacity
					accessibilityRole="button"
					style={styles.retryButton}
					onPress={() => {
						setLoading(true);
						loadGames();
					}}
				>
					<Text style={styles.retryText}>Tentar novamente</Text>
				</TouchableOpacity>
			</View>
		);
	}

	return (
		<FlatList
			style={styles.screen}
			contentContainerStyle={styles.content}
			data={games}
			keyExtractor={(game) => String(game.id)}
			refreshControl={
				<RefreshControl
					refreshing={refreshing}
					onRefresh={() => {
						setRefreshing(true);
						loadGames();
					}}
					tintColor={Colors.setima}
					colors={[Colors.quarta]}
				/>
			}
			ListHeaderComponent={
				<View style={styles.header}>
					<Text style={styles.eyebrow}>SAGA BATMAN ARKHAM</Text>
					<Text style={styles.title}>Jogos Arkham</Text>
					<Text style={styles.description}>
						Dados da Steam Store e resumos da Wikipédia.
					</Text>
				</View>
			}
			renderItem={({ item }) => <GameCard game={item} />}
		/>
	);
}

function GameCard({ game }: { game: ArkhamGame }) {
	const details = [
		game.releaseDate,
		game.developers.join(", "),
		game.genres.join(", "),
	].filter(Boolean);

	return (
		<View style={styles.card}>
			{game.imageUrl && (
				<Image
					source={{ uri: game.imageUrl }}
					style={styles.image}
					resizeMode="cover"
					accessibilityLabel={`Capa de ${game.title}`}
				/>
			)}

			<View style={styles.cardBody}>
				<View style={styles.titleRow}>
					<Text style={styles.gameTitle}>{game.title}</Text>
					{game.metacritic !== undefined && (
						<View style={styles.score}>
							<Text style={styles.scoreValue}>{game.metacritic}</Text>
							<Text style={styles.scoreLabel}>Metacritic</Text>
						</View>
					)}
				</View>

				{details.length > 0 && (
					<Text style={styles.details}>{details.join("  •  ")}</Text>
				)}

				{game.summary && (
					<Text style={styles.summary} numberOfLines={6}>
						{game.summary}
					</Text>
				)}

				<View style={styles.actions}>
					<LinkButton
						icon="steam"
						label={game.price ? `Steam • ${game.price}` : "Steam"}
						url={game.steamUrl}
					/>
					<LinkButton
						icon="wikipedia-w"
						label="Wikipédia"
						url={game.wikipediaUrl}
					/>
				</View>
			</View>
		</View>
	);
}

function LinkButton({
	icon,
	label,
	url,
}: {
	icon: "steam" | "wikipedia-w";
	label: string;
	url: string;
}) {
	return (
		<TouchableOpacity
			accessibilityRole="link"
			accessibilityLabel={`Abrir ${label}`}
			activeOpacity={0.75}
			style={styles.linkButton}
			onPress={() => Linking.openURL(url)}
		>
			<FontAwesome name={icon} size={15} color={Colors.setima} />
			<Text style={styles.linkText} numberOfLines={1}>
				{label}
			</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	screen: {
		flex: 1,
		backgroundColor: Colors.segunda,
	},
	centered: {
		alignItems: "center",
		justifyContent: "center",
		padding: 24,
	},
	feedback: {
		marginTop: 14,
		color: Colors.oitava,
		fontSize: 15,
		textAlign: "center",
	},
	retryButton: {
		marginTop: 18,
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 8,
		backgroundColor: Colors.quarta,
	},
	retryText: {
		color: Colors.setima,
		fontSize: 15,
		fontWeight: "700",
	},
	content: {
		width: "100%",
		maxWidth: 560,
		alignSelf: "center",
		paddingHorizontal: 18,
		paddingBottom: 30,
	},
	header: {
		paddingTop: 26,
		paddingBottom: 18,
	},
	eyebrow: {
		color: Colors.sexta,
		fontSize: 11,
		fontWeight: "700",
		letterSpacing: 0.6,
	},
	title: {
		marginTop: 8,
		color: Colors.oitava,
		fontSize: 28,
		fontWeight: "700",
	},
	description: {
		marginTop: 8,
		color: Colors.oitava,
		fontSize: 14,
		lineHeight: 21,
		opacity: 0.75,
	},
	card: {
		marginBottom: 16,
		overflow: "hidden",
		borderWidth: 1,
		borderColor: Colors.quarta,
		borderRadius: 10,
		backgroundColor: Colors.primeira,
	},
	image: {
		width: "100%",
		aspectRatio: 460 / 215,
		backgroundColor: Colors.terceira,
	},
	cardBody: {
		padding: 16,
	},
	titleRow: {
		flexDirection: "row",
		alignItems: "flex-start",
	},
	gameTitle: {
		flex: 1,
		marginRight: 12,
		color: Colors.oitava,
		fontSize: 19,
		fontWeight: "700",
	},
	score: {
		minWidth: 62,
		alignItems: "center",
		paddingHorizontal: 8,
		paddingVertical: 5,
		borderRadius: 8,
		backgroundColor: Colors.quarta,
	},
	scoreValue: {
		color: Colors.setima,
		fontSize: 18,
		fontWeight: "800",
	},
	scoreLabel: {
		color: Colors.oitava,
		fontSize: 9,
		opacity: 0.8,
	},
	details: {
		marginTop: 8,
		color: Colors.quinta,
		fontSize: 13,
		lineHeight: 19,
	},
	summary: {
		marginTop: 12,
		color: Colors.oitava,
		fontSize: 14,
		lineHeight: 21,
		opacity: 0.85,
	},
	actions: {
		flexDirection: "row",
		gap: 10,
		marginTop: 16,
	},
	linkButton: {
		flex: 1,
		minHeight: 44,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "center",
		gap: 8,
		paddingHorizontal: 10,
		borderWidth: 1,
		borderColor: Colors.quarta,
		borderRadius: 8,
		backgroundColor: Colors.terceira,
	},
	linkText: {
		flexShrink: 1,
		color: Colors.oitava,
		fontSize: 13,
		fontWeight: "700",
	},
});
