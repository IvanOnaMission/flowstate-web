import sizes from "./image-sizes.json";

const known: Record<string, number[]> = sizes;

/** The WebP copy of a photo that is at least `width` pixels wide, or its largest one.
 *  Anything without copies (an SVG, a photo not listed yet) is served as it is.
 *  next/image uses this for every <Image> (next.config.ts, loaderFile). */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const widths = known[src];
  if (!widths) return src;
  const w = widths.find((x) => x >= width) ?? widths[widths.length - 1];
  return src.replace("/assets/", "/assets/sized/").replace(/\.\w+$/, `-${w}.webp`);
}

/** srcset for a plain <img> or <source>. Undefined when the photo has no copies. */
export function srcSet(src: string) {
  return known[src]?.map((w) => `${imageLoader({ src, width: w })} ${w}w`).join(", ");
}
