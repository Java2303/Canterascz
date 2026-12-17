// Fotos procesadas por Astro (src/assets/img). Se referencian con la misma ruta de siempre: 'img/foto.jpg'
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*', { eager: true });

export function asset(path: string): ImageMetadata {
  const file = files[`../assets/img/${path.replace(/^img\//, '')}`];
  if (!file) throw new Error(`Imagen no encontrada en src/assets/img: ${path}`);
  return file.default;
}

// URL del archivo original (lightbox, poster de video, og:image)
export const full = (path: string) => asset(path).src;
