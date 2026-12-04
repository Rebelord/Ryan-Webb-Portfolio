export const imageWidths = [320, 480, 640, 800, 960, 1280];

export function imageVariantPath(src, width) {
  return `/generated${src.replace(/\.[^.]+$/, '')}-${width}.webp`;
}

// Keep the original as the largest candidate and avoid near-duplicate sizes.
export function smallerWidths(originalWidth) {
  return imageWidths.filter((width) => width <= originalWidth * 0.9);
}
