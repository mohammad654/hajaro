import { ImageConfig, ImageLoaderConfig } from '@angular/common';

/**
 * Photos shown large exist in two sizes: `<name>-large.webp`, up to 1600px wide, and `<name>.webp`,
 * at most 800px. Code refers to the large one; `NgOptimizedImage` then offers both, so phones
 * download the small one. Every other image, such as a link to another website, has a single size.
 */
const PHONE_WIDTH = 800;
const LARGE_PHOTO = /^(images\/home\/.+)-large\.webp$/;

export const PHOTO_WIDTHS: ImageConfig = { breakpoints: [PHONE_WIDTH, 1600] };

export function photoLoader({ src, width }: ImageLoaderConfig): string {
  return width && width <= PHONE_WIDTH ? src.replace(LARGE_PHOTO, '$1.webp') : src;
}
