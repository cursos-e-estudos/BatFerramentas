import { Ionicons } from "@expo/vector-icons";
import { useIsFocused } from "@react-navigation/native";
import { type CameraType, CameraView, useCameraPermissions } from "expo-camera";
import type { File } from "expo-file-system";
import { useCallback, useEffect, useRef, useState } from "react";
import {
	ActivityIndicator,
	Alert,
	Image,
	Linking,
	Pressable,
	StyleSheet,
	Text,
	View,
} from "react-native";
import { CameraGallery, Colors, PhotoEditor } from "../components";
import { deletePhoto, discardTemporaryPhoto, listPhotos, savePhoto } from "../storage/photoStorage";

export default function Screen5() {
	const isFocused = useIsFocused();
	const [permission, requestPermission] = useCameraPermissions();
	const cameraRef = useRef<CameraView>(null);
	const [cameraReady, setCameraReady] = useState(false);
	const [facing, setFacing] = useState<CameraType>("back");
	const [isCapturing, setIsCapturing] = useState(false);
	const [photos, setPhotos] = useState<File[]>(() => listPhotos());
	const [galleryOpen, setGalleryOpen] = useState(false);
	const [pendingPhotoUri, setPendingPhotoUri] = useState<string | null>(null);
	const pendingPhotoRef = useRef<string | null>(null);

	useEffect(() => {
		if (!isFocused) setCameraReady(false);
	}, [isFocused]);

	async function takePicture() {
		if (!cameraRef.current || !cameraReady || isCapturing) return;

		setIsCapturing(true);
		try {
			const picture = await cameraRef.current.takePictureAsync({ quality: 0.9 });
			pendingPhotoRef.current = picture.uri;
			setPendingPhotoUri(picture.uri);
		} catch {
			Alert.alert("Erro", "Não foi possível tirar a foto.");
		} finally {
			setIsCapturing(false);
		}
	}

	// Estável de propósito: o PhotoEditor recarrega a foto quando essa função muda.
	const closeEditor = useCallback(() => {
		const uri = pendingPhotoRef.current;
		pendingPhotoRef.current = null;
		setPendingPhotoUri(null);
		if (!uri) return;
		try {
			discardTemporaryPhoto(uri);
		} catch {
			// A foto crua fica no cache do app, que o sistema pode limpar depois.
		}
	}, []);

	function handleSaveEdited(jpegBytes: Uint8Array) {
		try {
			const photo = savePhoto(jpegBytes);
			setPhotos((current) => [photo, ...current]);
			closeEditor();
		} catch {
			Alert.alert("Erro", "Não foi possível salvar a foto.");
		}
	}

	function handleDelete(photo: File) {
		try {
			deletePhoto(photo);
		} catch {
			Alert.alert("Erro", "Não foi possível apagar a foto.");
		}
		setPhotos(listPhotos());
	}

	if (!permission) {
		return <View style={styles.container} />;
	}

	if (!permission.granted) {
		return (
			<View style={[styles.container, styles.permission]}>
				<Text style={styles.permissionText}>
					Precisamos da sua permissão para usar a câmera.
				</Text>
				<Pressable
					style={styles.permissionButton}
					onPress={permission.canAskAgain ? requestPermission : Linking.openSettings}
				>
					<Text style={styles.permissionButtonText}>
						{permission.canAskAgain ? "Permitir câmera" : "Abrir configurações"}
					</Text>
				</Pressable>
			</View>
		);
	}

	const lastPhoto = photos[0];

	return (
		<View style={styles.container}>
			{/* Só mantém a câmera ativa com a aba visível, liberando-a para o Bat Sinal */}
			{isFocused && (
				<CameraView
					ref={cameraRef}
					style={styles.camera}
					facing={facing}
					onCameraReady={() => setCameraReady(true)}
				/>
			)}

			<View style={styles.controls}>
				<Pressable
					style={({ pressed }) => [styles.sideSlot, styles.flipButton, pressed && styles.flipButtonPressed]}
					onPress={() => setFacing((current) => (current === "back" ? "front" : "back"))}
					disabled={isCapturing}
					accessibilityLabel="Virar câmera"
				>
					<Ionicons name="camera-reverse-outline" size={28} color="#fff" />
				</Pressable>

				<Pressable
					style={({ pressed }) => [styles.shutter, pressed && styles.shutterPressed]}
					onPress={takePicture}
					disabled={!cameraReady || isCapturing}
					accessibilityLabel="Tirar foto"
				>
					{isCapturing && <ActivityIndicator color={Colors.primeira} />}
				</Pressable>

				<Pressable
					style={styles.sideSlot}
					onPress={() => setGalleryOpen(true)}
					accessibilityLabel="Abrir galeria"
				>
					<View style={styles.thumbnail}>
						{lastPhoto && <Image source={{ uri: lastPhoto.uri }} style={styles.thumbnailImage} />}
					</View>
				</Pressable>
			</View>

			<PhotoEditor photoUri={pendingPhotoUri} onSave={handleSaveEdited} onDiscard={closeEditor} />

			<CameraGallery
				visible={galleryOpen}
				photos={photos}
				onClose={() => setGalleryOpen(false)}
				onDelete={handleDelete}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#000",
	},
	camera: {
		flex: 1,
	},
	controls: {
		position: "absolute",
		left: 0,
		right: 0,
		bottom: 0,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: 32,
		paddingVertical: 24,
		backgroundColor: "rgba(0, 0, 0, 0.35)",
	},
	sideSlot: {
		width: 56,
		height: 56,
	},
	flipButton: {
		borderRadius: 28,
		alignItems: "center",
		justifyContent: "center",
		backgroundColor: "rgba(255, 255, 255, 0.15)",
	},
	flipButtonPressed: {
		backgroundColor: "rgba(255, 255, 255, 0.3)",
	},
	shutter: {
		width: 76,
		height: 76,
		borderRadius: 38,
		backgroundColor: "#fff",
		borderWidth: 5,
		borderColor: "rgba(255, 255, 255, 0.5)",
		alignItems: "center",
		justifyContent: "center",
	},
	shutterPressed: {
		transform: [{ scale: 0.92 }],
	},
	thumbnail: {
		width: 56,
		height: 56,
		borderRadius: 8,
		borderWidth: 2,
		borderColor: "#fff",
		backgroundColor: Colors.primeira,
		overflow: "hidden",
	},
	thumbnailImage: {
		width: "100%",
		height: "100%",
	},
	permission: {
		alignItems: "center",
		justifyContent: "center",
		padding: 24,
		backgroundColor: Colors.segunda,
	},
	permissionText: {
		color: Colors.oitava,
		fontSize: 16,
		textAlign: "center",
		marginBottom: 16,
	},
	permissionButton: {
		backgroundColor: Colors.quinta,
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 8,
	},
	permissionButtonText: {
		color: Colors.primeira,
		fontWeight: "700",
	},
});
