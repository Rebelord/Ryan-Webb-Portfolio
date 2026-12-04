import { imageVariantPath, smallerWidths } from './image-variants.mjs';

export const imageSizes = {
  feature: '(max-width: 600px) calc(100vw - 76px), (max-width: 900px) calc(94vw - 48px), (max-width: 1328px) 58vw, 710px',
  client: '(max-width: 600px) calc(100vw - 32px), (max-width: 900px) calc(50vw - 24px), (max-width: 1328px) calc((100vw - 48px) / 3), 426px',
  archive: '(max-width: 600px) calc(100vw - 76px), (max-width: 1328px) calc(44vw - 36px), 548px',
  hero: '(max-width: 600px) calc(100vw - 56px), (max-width: 1328px) calc(97vw - 48px), 1236px',
  decision: '(max-width: 600px) calc(100vw - 56px), (max-width: 900px) calc(100vw - 76px), (max-width: 1328px) 53vw, 680px',
  gallery: '(max-width: 600px) calc(100vw - 60px), (max-width: 1328px) calc(50vw - 50px), 600px',
  tall: '(max-width: 600px) calc(100vw - 60px), (max-width: 808px) calc(100vw - 76px), 732px',
};

type ResponsiveImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
};

export default function ResponsiveImage({
  src, alt, width, height, sizes, priority = false,
}: ResponsiveImageProps) {
  const srcSet = [
    ...smallerWidths(width).map((size) => `${imageVariantPath(src, size)} ${size}w`),
    `${src} ${width}w`,
  ].join(', ');

  // The build generates these files for static hosting.
  // eslint-disable-next-line @next/next/no-img-element
  return <img
    src={src}
    srcSet={srcSet}
    sizes={sizes}
    alt={alt}
    width={width}
    height={height}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
  />;
}
