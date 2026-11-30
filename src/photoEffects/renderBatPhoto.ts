import {
	BlendMode,
	BlurStyle,
	createPicture,
	drawAsImageFromPicture,
	FilterMode,
	ImageFormat,
	matchFont,
	MipmapMode,
	PaintStyle,
	type SkCanvas,
	type SkImage,
	Skia,
	StrokeCap,
	StrokeJoin,
} from "@shopify/react-native-skia";
import { Platform } from "react-native";
import type { PhotoFilter } from "./filters";

const WATERMARK = "Bat Tools";
const MAX_EXPORT_SIDE = 2560;
const fontFamily = Platform.select({ ios: "Helvetica Neue", default: "sans-serif" });

/** Desenha a foto recortada para preencher width x height (como "cover"), com o filtro aplicado. */
function drawFilteredImage(canvas: SkCanvas, image: SkImage, filter: PhotoFilter, width: number, height: number) {
	const imageRatio = image.width() / image.height();
	const targetRatio = width / height;
	let srcWidth = image.width();
	let srcHeight = image.height();
	if (imageRatio > targetRatio) srcWidth = srcHeight * targetRatio;
	else srcHeight = srcWidth / targetRatio;

	const src = Skia.XYWHRect((image.width() - srcWidth) / 2, (image.height() - srcHeight) / 2, srcWidth, srcHeight);
	const paint = Skia.Paint();
	paint.setColorFilter(Skia.ColorFilter.MakeMatrix(filter.matrix));
	canvas.drawImageRectOptions(image, src, Skia.XYWHRect(0, 0, width, height), FilterMode.Linear, MipmapMode.None, paint);

	if (filter.grain) {
		// Ruído convertido em cinza opaco; no blend Overlay, cinza médio não altera a foto e o resto vira grão.
		const toGray = [
			0.33, 0.33, 0.33, 0, 0,
			0.33, 0.33, 0.33, 0, 0,
			0.33, 0.33, 0.33, 0, 0,
			0, 0, 0, 0, 1,
		];
		const grain = Skia.Paint();
		grain.setShader(Skia.Shader.MakeFractalNoise(0.9, 0.9, 2, 7, 0, 0));
		grain.setColorFilter(Skia.ColorFilter.MakeMatrix(toGray));
		grain.setBlendMode(BlendMode.Overlay);
		grain.setAlphaf(filter.grain);
		canvas.drawRect(Skia.XYWHRect(0, 0, width, height), grain);
	}
}

/** Moldura neon com um vão na borda de baixo onde fica o texto "Bat Tools". */
function drawNeonFrame(canvas: SkCanvas, color: string, width: number, height: number) {
	const base = Math.min(width, height);
	const inset = base * 0.04;
	const stroke = Math.max(1.5, base * 0.006);
	const font = matchFont({ fontFamily, fontSize: base * 0.055, fontWeight: "bold" });

	const textWidth = font.measureText(WATERMARK).width;
	const metrics = font.getMetrics();
	const gap = font.getSize() * 0.45;
	const bottom = height - inset;
	const textX = (width - textWidth) / 2;
	const baseline = bottom - (metrics.ascent + metrics.descent) / 2;

	const frame = Skia.Path.Polygon(
		[
			Skia.Point(textX + textWidth + gap, bottom),
			Skia.Point(width - inset, bottom),
			Skia.Point(width - inset, inset),
			Skia.Point(inset, inset),
			Skia.Point(inset, bottom),
			Skia.Point(textX - gap, bottom),
		],
		false,
	);
	const corner = Skia.PathEffect.MakeCorner(base * 0.035);
	const neon = Skia.Color(color);
	const white = Skia.Color("#FFFFFF");

	const makePaint = (paintColor: typeof neon, alpha: number, blur: number) => {
		const paint = Skia.Paint();
		paint.setAntiAlias(true);
		paint.setColor(paintColor);
		paint.setAlphaf(alpha);
		if (blur > 0) paint.setMaskFilter(Skia.MaskFilter.MakeBlur(BlurStyle.Normal, blur, true));
		return paint;
	};

	// Borda: sombra escura (destaca o neon em fotos claras), halos, tubo colorido e núcleo claro.
	const shadow = Skia.Color("#000000");
	const frameLayers = [
		{ width: stroke * 7, blur: stroke * 5, alpha: 0.45, color: shadow },
		{ width: stroke * 5, blur: stroke * 4, alpha: 0.55, color: neon },
		{ width: stroke * 2.5, blur: stroke * 1.5, alpha: 0.85, color: neon },
		{ width: stroke, blur: 0, alpha: 1, color: neon },
		{ width: stroke * 0.4, blur: 0, alpha: 0.85, color: white },
	];
	for (const layer of frameLayers) {
		const paint = makePaint(layer.color, layer.alpha, layer.blur);
		paint.setStyle(PaintStyle.Stroke);
		paint.setStrokeWidth(layer.width);
		paint.setStrokeCap(StrokeCap.Round);
		paint.setStrokeJoin(StrokeJoin.Round);
		paint.setPathEffect(corner);
		canvas.drawPath(frame, paint);
	}

	// Texto: sombra escura, halos desfocados, letra colorida e um clareamento para parecer luz.
	const textLayers = [
		{ blur: stroke * 5, alpha: 0.6, color: shadow },
		{ blur: stroke * 4, alpha: 0.7, color: neon },
		{ blur: stroke * 1.5, alpha: 0.9, color: neon },
		{ blur: 0, alpha: 1, color: neon },
		{ blur: 0, alpha: 0.35, color: white },
	];
	for (const layer of textLayers) {
		canvas.drawText(WATERMARK, textX, baseline, makePaint(layer.color, layer.alpha, layer.blur), font);
	}
}

export function drawBatPhoto(
	canvas: SkCanvas,
	image: SkImage,
	filter: PhotoFilter,
	width: number,
	height: number,
	withFrame = true,
) {
	drawFilteredImage(canvas, image, filter, width, height);
	if (withFrame) drawNeonFrame(canvas, filter.neon, width, height);
}

/** Gera o JPEG final (filtro + moldura) limitado a MAX_EXPORT_SIDE no maior lado. */
export function exportBatPhoto(image: SkImage, filter: PhotoFilter): Uint8Array {
	const scale = Math.min(1, MAX_EXPORT_SIDE / Math.max(image.width(), image.height()));
	const width = Math.round(image.width() * scale);
	const height = Math.round(image.height() * scale);

	const picture = createPicture((canvas) => drawBatPhoto(canvas, image, filter, width, height), {
		width,
		height,
	});
	const output = drawAsImageFromPicture(picture, { width, height });
	if (!output) throw new Error("Não foi possível renderizar a foto.");

	return output.encodeToBytes(ImageFormat.JPEG, 90);
}

export async function loadPhotoImage(uri: string): Promise<SkImage> {
	const data = await Skia.Data.fromURI(uri);
	const image = Skia.Image.MakeImageFromEncoded(data);
	if (!image) throw new Error("Não foi possível abrir a foto.");
	return image;
}
