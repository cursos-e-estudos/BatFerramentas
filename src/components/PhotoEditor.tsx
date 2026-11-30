import { Ionicons } from "@expo/vector-icons";
import { Canvas, createPicture, Picture, type SkImage } from "@shopify/react-native-skia";
import { useEffect, useMemo, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	type LayoutChangeEvent,
	Modal,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PHOTO_FILTERS, type PhotoFilter } from "../photoEffects/filters";
import { drawBatPhoto, exportBatPhoto, loadPhotoImage } from "../photoEffects/renderBatPhoto";
import { Colors } from "./Colors";

type PhotoEditorProps = {
	/** URI da foto crua recém-tirada; `null` mantém o editor fechado. */
	photoUri: string | null;
	onSave: (jpegBytes: Uint8Array) => void;
	onDiscard: () => void;
};

const THUMB_SIZE = 64;

export default function PhotoEditor({ photoUri, onSave, onDiscard }: PhotoEditorProps) {
	const [image, setImage] = useState<SkImage | null>(null);
	const [filter, setFilter] = useState<PhotoFilter>(PHOTO_FILTERS[0]);
	const [area, setArea] = useState<{ width: number; height: number } | null>(null);
	const [saving, setSaving] = useState(false);

	useEffect(() => {
		setImage(null);
		setFilter(PHOTO_FILTERS[0]);
		if (!photoUri) return;

		let cancelled = false;
		loadPhotoImage(photoUri)
			.then((loaded) => {
				if (!cancelled) setImage(loaded);
			})
			.catch(() => {
				if (cancelled) return;
				Alert.alert("Erro", "Não foi possível abrir a foto.");
				onDiscard();
			});
		return () => {
			cancelled = true;
		};
	}, [photoUri, onDiscard]);

	const preview = useMemo(() => {
		if (!image || !area) return null;

		const ratio = image.width() / image.height();
		let width = area.width;
		let height = width / ratio;
		if (height > area.height) {
			height = area.height;
			width = height * ratio;
		}
		const picture = createPicture((canvas) => drawBatPhoto(canvas, image, filter, width, height), {
			width,
			height,
		});
		return { width, height, picture };
	}, [image, area, filter]);

	const thumbnails = useMemo(() => {
		if (!image) return [];
		return PHOTO_FILTERS.map((item) => ({
			filter: item,
			picture: createPicture(
				(canvas) => drawBatPhoto(canvas, image, item, THUMB_SIZE, THUMB_SIZE, false),
				{ width: THUMB_SIZE, height: THUMB_SIZE },
			),
		}));
	}, [image]);

	function handleLayout(event: LayoutChangeEvent) {
		const { width, height } = event.nativeEvent.layout;
		setArea({ width, height });
	}

	async function handleSave() {
		if (!image || saving) return;

		setSaving(true);
		// Dá um frame para o indicador de carregamento aparecer antes da renderização pesada.
		await new Promise((resolve) => setTimeout(resolve, 50));
		try {
			onSave(exportBatPhoto(image, filter));
		} catch {
			Alert.alert("Erro", "Não foi possível salvar a foto.");
		} finally {
			setSaving(false);
		}
	}

	return (
		<Modal
			visible={photoUri !== null}
			animationType="fade"
			onRequestClose={() => {
				if (!saving) onDiscard();
			}}
		>
			<SafeAreaView style={styles.container}>
				<View style={styles.previewArea} onLayout={handleLayout}>
					{preview ? (
						<Canvas style={{ width: preview.width, height: preview.height }}>
							<Picture picture={preview.picture} />
						</Canvas>
					) : (
						<ActivityIndicator color="#fff" size="large" />
					)}
				</View>

				<ScrollView
					horizontal
					showsHorizontalScrollIndicator={false}
					style={styles.filterStrip}
					contentContainerStyle={styles.filters}
				>
					{thumbnails.map(({ filter: item, picture }) => {
						const selected = item.id === filter.id;
						return (
							<Pressable
								key={item.id}
								style={styles.filterItem}
								onPress={() => setFilter(item)}
								disabled={saving}
								accessibilityLabel={`Filtro ${item.label}`}
								accessibilityState={{ selected }}
							>
								<View
									style={[styles.thumbnail, { borderColor: selected ? item.neon : "transparent" }]}
								>
									<Canvas style={styles.thumbnailCanvas}>
										<Picture picture={picture} />
									</Canvas>
								</View>
								<Text
									numberOfLines={1}
									style={[styles.filterLabel, selected && { color: item.neon }]}
								>
									{item.label}
								</Text>
							</Pressable>
						);
					})}
				</ScrollView>

				<View style={styles.toolbar}>
					<Pressable
						style={({ pressed }) => [styles.toolbarButton, pressed && styles.toolbarButtonPressed]}
						onPress={onDiscard}
						disabled={saving}
						accessibilityLabel="Descartar foto"
					>
						<Ionicons name="trash-outline" size={24} color="#fff" />
						<Text style={styles.toolbarText}>Descartar</Text>
					</Pressable>

					<Pressable
						style={({ pressed }) => [
							styles.toolbarButton,
							styles.saveButton,
							pressed && styles.saveButtonPressed,
						]}
						onPress={handleSave}
						disabled={!image || saving}
						accessibilityLabel="Salvar foto"
					>
						{saving ? (
							<ActivityIndicator color={Colors.primeira} />
						) : (
							<Ionicons name="checkmark" size={24} color={Colors.primeira} />
						)}
						<Text style={[styles.toolbarText, styles.saveText]}>Salvar</Text>
					</Pressable>
				</View>
			</SafeAreaView>
		</Modal>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#000",
	},
	previewArea: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
		marginHorizontal: 8,
		marginTop: 8,
	},
	// ScrollView cresce por padrão (flexGrow: 1) e dividiria a altura com a prévia.
	filterStrip: {
		flexGrow: 0,
		flexShrink: 0,
	},
	filters: {
		gap: 12,
		paddingHorizontal: 16,
		paddingVertical: 12,
	},
	filterItem: {
		alignItems: "center",
		width: THUMB_SIZE + 8,
	},
	thumbnail: {
		borderWidth: 3,
		borderRadius: 10,
		overflow: "hidden",
	},
	thumbnailCanvas: {
		width: THUMB_SIZE,
		height: THUMB_SIZE,
	},
	filterLabel: {
		color: Colors.oitava,
		fontSize: 11,
		marginTop: 4,
	},
	toolbar: {
		flexDirection: "row",
		justifyContent: "space-between",
		paddingHorizontal: 24,
		paddingVertical: 16,
		backgroundColor: "rgba(255, 255, 255, 0.08)",
	},
	toolbarButton: {
		flexDirection: "row",
		alignItems: "center",
		gap: 8,
		paddingHorizontal: 20,
		height: 48,
		borderRadius: 24,
		backgroundColor: "rgba(255, 255, 255, 0.15)",
	},
	toolbarButtonPressed: {
		backgroundColor: "rgba(255, 255, 255, 0.3)",
	},
	saveButton: {
		backgroundColor: "#fff",
	},
	saveButtonPressed: {
		backgroundColor: "rgba(255, 255, 255, 0.75)",
	},
	toolbarText: {
		color: "#fff",
		fontSize: 15,
		fontWeight: "600",
	},
	saveText: {
		color: Colors.primeira,
	},
});
