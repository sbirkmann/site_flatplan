import { breadcrumbs } from "@/components/JsonLd";

export type Crumb = { name: string; path: string };

/** Liefert sichtbare Brotkrumen und das passende BreadcrumbList-Schema. */
export function trail(items: Crumb[]) {
  const all = [{ name: "Start", path: "/" }, ...items];
  return {
    schema: breadcrumbs(all),
    visible: all.map((c, i) => (i < all.length - 1 ? { name: c.name, href: c.path } : { name: c.name })),
  };
}
