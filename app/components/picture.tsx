import { images } from "../data/images.generated";

export type ImageName = keyof typeof images;

type PictureProps = {
  name: ImageName;
  /** What the image shows, for people who can't see it. Use "" only if it's decorative. */
  alt: string;
  /** How wide the image is on the page, such as "(min-width: 48rem) 50vw, 100vw". */
  sizes: string;
  /** Set this on the main image at the top of a page, so it loads first. */
  priority?: boolean;
  className?: string;
};

const srcSet = (name: ImageName, format: "avif" | "webp"): string =>
  images[name].widths.map((width) => `/images/${name}-${width}.${format} ${width}w`).join(", ");

/** Shows an image from `npm run images`: AVIF where the browser supports it, otherwise WebP. */
export function Picture({ name, alt, sizes, priority = false, className }: PictureProps) {
  const { width, height } = images[name];

  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={sizes} />
      <img
        src={`/images/${name}-${width}.webp`}
        srcSet={srcSet(name, "webp")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
