export const SITE_NAME    = "AutoTrack";
export const SITE_TAGLINE = "Nigerian and global automotive news.";

export const CATEGORIES = [
  { slug: "nigeria",       label: "Nigeria" },
  { slug: "international", label: "International" },
  { slug: "electric",      label: "Electric" },
  { slug: "business",      label: "Business" },
];

export function categoryLabel(slug) {
  return CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;
}
