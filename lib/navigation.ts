import { products } from "./products";
import type { Category, Product } from "./types";

export const categoryLabels: Record<Category, string> = {
  "t-shirts": "T-shirts",
  cargos: "Cargos",
  jogging: "Joggings",
  accessoires: "Accessoires",
  friperie: "Friperie",
};

export const subcategoryLabels: Record<string, string> = {
  essentiels: "Essentiels",
  oversize: "Oversize",
  utilitaire: "Utilitaires",
  fluide: "Fluides",
  casquettes: "Casquettes",
};

export interface NavGroup {
  category: Category;
  label: string;
  href: string;
  count: number;
  subcategories: { label: string; href: string; count: number }[];
  products: Product[];
}

/** Menu construit à partir du catalogue : une catégorie n'apparaît que si elle contient des produits. */
export function buildNavigation(): NavGroup[] {
  const groups: NavGroup[] = [];
  for (const category of Object.keys(categoryLabels) as Category[]) {
    const items = products.filter((p) => p.category === category);
    if (items.length === 0) continue;
    const subs = [...new Set(items.map((p) => p.subcategory))];
    groups.push({
      category,
      label: categoryLabels[category],
      href: `/products?category=${category}`,
      count: items.length,
      subcategories: subs.map((s) => ({
        label: subcategoryLabels[s] ?? s,
        href: `/products?category=${category}&sub=${s}`,
        count: items.filter((p) => p.subcategory === s).length,
      })),
      products: items.slice(0, 3),
    });
  }
  return groups;
}

export const navigation: NavGroup[] = buildNavigation();
