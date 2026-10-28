import { srcFor, type Still } from "./higgsfield";

/** A Higgsfield still as AVIF, then WebP, at the width the layout needs. */
export default function HfPicture({
  still,
  sizes,
  className = "",
  style,
  priority = false,
}: {
  still: Still;
  sizes: string;
  className?: string;
  style?: React.CSSProperties;
  priority?: boolean;
}) {
  const [small, large] = still.widths;
  const set = (ext: "avif" | "webp") =>
    `${srcFor(still.name, small, ext)} ${small}w, ${srcFor(still.name, large, ext)} ${large}w`;

  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={srcFor(still.name, large, "webp")}
        alt={still.alt}
        width={still.width}
        height={still.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}
