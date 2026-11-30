import { Ionicons } from "@expo/vector-icons";
import type { File } from "expo-file-system";
import * as Sharing from "expo-sharing";
import { useState } from "react";
import {
	Alert,
	FlatList,
	Image,
	Modal,
	Pressable,
	StyleSheet,
	Text,
	useWindowDimensions,
	View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "./Colors";

type CameraGalleryProps = {
	visible: boolean;
	photos: File[];
	onClose: () => void;
	onDelete: (photo: File) => void;
};

const COLUMNS = 3;
const GAP = 2;

export default function CameraGallery({ visible, photos, onClose, onDelete }: CameraGalleryProps) {
	const { width } = useWindowDimensions();
	const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
	const [sharing, setSharing] = useState(false);
	const thumbnailSize = (width - GAP * (COLUMNS - 1)) / COLUMNS;

	function handleClose() {
		if (selectedPhoto) {
			setSelectedPhoto(null);
			return;
		}
		onClose();
	}

	async function sharePhoto(photo: File) {
		if (sharing) return;

		setSharing(true);
		try {
			if (!(await Sharing.isAvailableAsync())) {
				Alert.alert("Compartilhar", "O compartilhamento não está disponível neste dispositivo.");
				return;
			}
			await Sharing.shareAsync(photo.uri, {
				mimeType: "image/jpeg",
				UTI: "public.jpeg",
				dialogTitle: "Compartilhar foto",
			});
		} catch {
			Alert.alert("Erro", "Não foi possível compartilhar a foto.");
		} finally {
			setSharing(false);
		}
	}

	function confirmDelete(photo: File) {
		Alert.alert("Apagar foto", "Essa foto será removida do app.", [
			{ text: "Cancelar", style: "cancel" },
			{
				text: "Apagar",
				style: "destructive",
				onPress: () => {
					onDelete(photo);
					setSelectedPhoto(null);
				},
			},
		]);
	}

	return (
		<Modal visible={visible} animationType="slide" onRequestClose={handleClose}>
			<SafeAreaView style={styles.container}>
				<View style={styles.header}>
					<Pressable onPress={handleClose} hitSlop={12} accessibilityLabel="Voltar">
						<Ionicons name={selectedPhoto ? "arrow-back" : "close"} size={26} color={Colors.oitava} />
					</Pressable>
					<Text style={styles.title}>
						{selectedPhoto ? "Foto" : `Galeria (${photos.length})`}
					</Text>
					<View style={styles.headerSpacer} />
				</View>

				{selectedPhoto ? (
					<View style={styles.viewer}>
						<Image source={{ uri: selectedPhoto.uri }} style={styles.fullImage} resizeMode="contain" />
						<View style={styles.toolbar}>
							<Pressable
								style={({ pressed }) => [styles.toolbarButton, pressed && styles.toolbarButtonPressed]}
								onPress={() => sharePhoto(selectedPhoto)}
								disabled={sharing}
								accessibilityLabel="Compartilhar foto"
							>
								<Ionicons name="share-social-outline" size={26} color="#fff" />
							</Pressable>
							<Pressable
								style={({ pressed }) => [styles.toolbarButton, pressed && styles.toolbarButtonPressed]}
								onPress={() => confirmDelete(selectedPhoto)}
								accessibilityLabel="Apagar foto"
							>
								<Ionicons name="trash-outline" size={26} color="#fff" />
							</Pressable>
						</View>
					</View>
				) : (
					<FlatList
						data={photos}
						keyExtractor={(photo) => photo.uri}
						numColumns={COLUMNS}
						columnWrapperStyle={{ gap: GAP }}
						contentContainerStyle={{ gap: GAP }}
						ListEmptyComponent={<Text style={styles.empty}>Nenhuma foto ainda.</Text>}
						renderItem={({ item }) => (
							<Pressable onPress={() => setSelectedPhoto(item)}>
								<Image
									source={{ uri: item.uri }}
									style={{ width: thumbnailSize, height: thumbnailSize }}
								/>
							</Pressable>
						)}
					/>
				)}
			</SafeAreaView>
		</Modal>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: Colors.primeira,
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 16,
		height: 56,
		backgroundColor: Colors.terceira,
	},
	title: {
		color: Colors.oitava,
		fontSize: 18,
		fontWeight: "700",
	},
	headerSpacer: {
		width: 26,
	},
	viewer: {
		flex: 1,
		backgroundColor: "#000",
	},
	fullImage: {
		flex: 1,
	},
	toolbar: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
		flexDirection: "row",
		justifyContent: "center",
		gap: 48,
		paddingVertical: 20,
		backgroundColor: "rgba(0, 0, 0, 0.35)",
	},
	toolbarButton: {
		width: 56,
		height: 56,
		borderRadius: 28,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "rgba(255, 255, 255, 0.15)",
	},
	toolbarButtonPressed: {
		backgroundColor: "rgba(255, 255, 255, 0.3)",
	},
	empty: {
		color: Colors.oitava,
		textAlign: "center",
		marginTop: 40,
		fontSize: 16,
	},
});
