/** Large editorial artwork, rendered as an image. UI glyphs remain in glyphs.tsx / Iconsax. */
export function EditorialImage({
  name,
  size = 192,
  alt = "",
  className = "",
}: {
  name: string;
  size?: number;
  alt?: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/illustrations/icons/${name}.svg`}
      width={size}
      height={size}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      loading="lazy"
      decoding="async"
      className={`block max-w-full object-contain ${className}`}
      data-editorial-image={name}
    />
  );
}
