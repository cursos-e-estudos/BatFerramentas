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

export function savePhoto(temporaryUri: string): File {
	photosDirectory.create({ intermediates: true, idempotent: true });

	const photo = new File(temporaryUri);
	photo.moveSync(new File(photosDirectory, `foto_${Date.now()}.jpg`));
	return photo;
}

export function deletePhoto(photo: File) {
	if (photo.exists) photo.delete();
}
