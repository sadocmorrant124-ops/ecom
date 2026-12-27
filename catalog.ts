import { products } from "./products";
import type { CatalogQuery, Product, Variant } from "./types";

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getVariant(variantId: string): { product: Product; variant: Variant } | undefined {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return undefined;
}

export interface PriceInfo {
  from: number;
  compareAt: number | null;
  onSale: boolean;
  discount: number; // pourcentage entier
}

/** Prix d'appel : la variante la moins chère de l'ensemble fourni. */
export function priceRange(variants: Variant[]): PriceInfo {
  const cheapest = variants.reduce((a, b) => (b.price < a.price ? b : a));
  const compareAt =
    cheapest.compareAtPrice && cheapest.compareAtPrice > cheapest.price ? cheapest.compareAtPrice : null;
  return {
    from: cheapest.price,
    compareAt,
    onSale: compareAt !== null,
    discount: compareAt ? Math.round((1 - cheapest.price / compareAt) * 100) : 0,
  };
}

export function minPrice(p: Product): number {
  return priceRange(p.variants).from;
}

export function inStock(p: Product): boolean {
  return p.variants.some((v) => v.stock > 0);
}

export function isOnSale(p: Product): boolean {
  return p.variants.some((v) => v.compareAtPrice !== undefined && v.compareAtPrice > v.price);
}

export function colorsOf(p: Product): string[] {
  return [...new Set(p.variants.map((v) => v.color))];
}

export function variantsForColor(p: Product, color: string): Variant[] {
  return p.variants.filter((v) => v.color === color);
}

export function queryProducts(query: CatalogQuery): Product[] {
  const q = query.q?.trim().toLowerCase();
  let result = products.filter((p) => {
    if (query.category && p.category !== query.category) return false;
    if (query.subcategory && p.subcategory !== query.subcategory) return false;
    if (query.maxPrice && minPrice(p) > query.maxPrice) return false;
    if (query.size && !p.variants.some((v) => v.size === query.size)) return false;
    if (query.onSale && !isOnSale(p)) return false;
    if (q) {
      const haystack = [p.name, p.description, ...p.tags].join(" ").toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  switch (query.sort) {
    case "price-asc": result = [...result].sort((a, b) => minPrice(a) - minPrice(b)); break;
    case "price-desc": result = [...result].sort((a, b) => minPrice(b) - minPrice(a)); break;
    case "name": result = [...result].sort((a, b) => a.name.localeCompare(b.name, "fr")); break;
    default: result = [...result].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  return result;
}

export function formatFCFA(amount: number): string {
  return `${amount.toLocaleString("fr-FR")} FCFA`;
}
