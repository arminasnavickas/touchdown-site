import imageUrlBuilder from "@sanity/image-url";
import type { Image } from "sanity";
import { sanityClient } from "./sanityClient";

const builder = sanityClient ? imageUrlBuilder(sanityClient) : null;

const SANITY_IMAGE_PREFIX = "https://cdn.sanity.io/images/";
const DEFAULT_RESPONSIVE_WIDTHS = [400, 800, 1200, 1600] as const;

export function urlForImage(source?: Image | null, maxWidth = 1600) {
  // source is often null (e.g. a blog post author with no photo) - that's
  // valid, expected data, not an error. Without this guard, builder.image()
  // throws on null/undefined, which was silently tripping the try/catch in
  // lib/content.ts and falling all the way back to hardcoded placeholder
  // content. The try/catch below also covers a source that's present but
  // malformed (missing asset ref etc.), so a bad image never takes down an
  // entire section.
  if (!builder || !source) return "";
  try {
    return builder.image(source).width(maxWidth).auto("format").fit("max").url();
  } catch {
    return "";
  }
}

export function isSanityRasterUrl(src: string): boolean {
  if (!src.startsWith(SANITY_IMAGE_PREFIX)) return false;
  return !src.split("?")[0].toLowerCase().endsWith(".svg");
}

function parseSanityWidth(src: string): number | null {
  const match = src.split("?")[0].match(/-(\d+)x(\d+)\.[a-z0-9]+$/i);
  return match ? Number(match[1]) : null;
}

export function withSanityWidth(src: string, width: number): string {
  if (!isSanityRasterUrl(src)) return src;
  const naturalWidth = parseSanityWidth(src);
  const clampedWidth = naturalWidth !== null ? Math.min(width, naturalWidth) : width;
  const url = new URL(src);
  url.searchParams.set("w", String(clampedWidth));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  if (!url.searchParams.has("q")) {
    url.searchParams.set("q", "82");
  }
  return url.toString();
}

export function buildSanitySrcSet(
  src: string,
  widths: readonly number[] = DEFAULT_RESPONSIVE_WIDTHS,
): { src: string; srcSet?: string } {
  if (!isSanityRasterUrl(src)) return { src };
  const naturalWidth = parseSanityWidth(src);
  const candidates = widths.filter((w) => naturalWidth === null || w <= naturalWidth);
  if (naturalWidth !== null && candidates.length === 0) {
    candidates.push(naturalWidth);
  } else if (
    naturalWidth !== null &&
    naturalWidth < widths[widths.length - 1] &&
    !candidates.includes(naturalWidth)
  ) {
    candidates.push(naturalWidth);
  }
  const unique = Array.from(new Set(candidates)).sort((a, b) => a - b);
  const fallbackWidth = unique[unique.length - 1];
  return {
    src: withSanityWidth(src, fallbackWidth),
    srcSet: unique.map((w) => `${withSanityWidth(src, w)} ${w}w`).join(", "),
  };
}
