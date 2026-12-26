import { CanvasTexture } from "three";

interface FaceOptions {
  width: number;
  height: number;
  background: string;
  /** Abstand zum Rand in Pixeln */
  padding?: number;
  /** Fläche füllen (oben ausgerichtet) statt Bild einpassen */
  cover?: boolean;
}

/** Zeichnet ein Bild auf eine farbige Fläche, damit jedes Format auf jede Form passt. */
export function faceTexture(
  src: string,
  { width, height, background, padding = 0, cover = false }: FaceOptions,
) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, width, height);
  const texture = new CanvasTexture(canvas);
  texture.anisotropy = 8;

  const image = new Image();
  image.onload = () => {
    const fit = cover ? Math.max : Math.min;
    const scale = fit(
      (width - 2 * padding) / image.width,
      (height - 2 * padding) / image.height,
    );
    const w = image.width * scale;
    const h = image.height * scale;
    ctx.drawImage(image, (width - w) / 2, cover ? 0 : (height - h) / 2, w, h);
    texture.needsUpdate = true;
  };
  image.src = src;
  return texture;
}
