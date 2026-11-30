import { Directory, File, Paths } from "expo-file-system";

// Pasta privada do app: não exige permissão de armazenamento e é apagada ao desinstalar.
const photosDirectory = new Directory(Paths.document, "BatCamera");

export function listPhotos(): File[] {
	if (!photosDirectory.exists) return [];

	return photosDirectory
		.list()
		.filter((item): item is File => item instanceof File && item.name.endsWith(".jpg"))
		.sort((a, b) => b.name.localeCompare(a.name));
}

export function savePhoto(jpegBytes: Uint8Array): File {
	photosDirectory.create({ intermediates: true, idempotent: true });

	const photo = new File(photosDirectory, `foto_${Date.now()}.jpg`);
	photo.create();
	photo.writeSync(jpegBytes);
	return photo;
}

/** Remove a foto crua que a câmera grava no cache antes de aplicar filtro e moldura. */
export function discardTemporaryPhoto(uri: string) {
	const photo = new File(uri);
	if (photo.exists) photo.delete();
}

export function deletePhoto(photo: File) {
	if (photo.exists) photo.delete();
}
