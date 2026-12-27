export type Category = "t-shirts" | "cargos" | "jogging" | "accessoires" | "friperie";

export interface Variant {
  id: string;
  size: string;
  color: string;
  price: number; // FCFA, entier
  compareAtPrice?: number; // prix barré (promotion)
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  subcategory: string;
  description: string;
  tags: string[];
  images: string[]; // chemins/URLs des photos ; vide = visuel de remplacement
  variants: Variant[];
  createdAt: string;
  featured?: boolean;
}

export type SortKey = "newest" | "price-asc" | "price-desc" | "name";

export interface CatalogQuery {
  q?: string;
  category?: Category;
  subcategory?: string;
  sort?: SortKey;
  maxPrice?: number;
  size?: string;
  onSale?: boolean;
}

export interface CartLine {
  variantId: string;
  productId: string;
  quantity: number;
}
