// Données d'exemple. En production, remplacer par un accès à la base (Postgres, Prisma, Supabase...).
import type { Product } from "./types";

export const products: Product[] = [
  {
    id: "p-001", slug: "cargo-utility-noir", name: "Cargo utility noir", category: "cargos", subcategory: "utilitaire",
    description: "Coupe droite, six poches, toile coton épaisse. Pensé pour un usage quotidien.",
    tags: ["cargo", "noir", "utilitaire"], images: [], createdAt: "2026-11-02", featured: true,
    variants: [
      { id: "v-001-m-noir", size: "M", color: "Noir", price: 18000, compareAtPrice: 21000, stock: 6 },
      { id: "v-001-l-noir", size: "L", color: "Noir", price: 18000, compareAtPrice: 21000, stock: 0 },
      { id: "v-001-xl-noir", size: "XL", color: "Noir", price: 18500, compareAtPrice: 21000, stock: 4 },
    ],
  },
  {
    id: "p-002", slug: "tshirt-essentiel-sable", name: "T-shirt essentiel sable", category: "t-shirts", subcategory: "essentiels",
    description: "Jersey 220 g/m², col renforcé, coupe légèrement oversize.",
    tags: ["t-shirt", "basique", "sable"], images: [], createdAt: "2026-12-01", featured: true,
    variants: [
      { id: "v-002-s-sable", size: "S", color: "Sable", price: 8500, stock: 12 },
      { id: "v-002-m-sable", size: "M", color: "Sable", price: 8500, stock: 9 },
      { id: "v-002-l-sable", size: "L", color: "Sable", price: 8500, stock: 3 },
      { id: "v-002-s-ecru", size: "S", color: "Écru", price: 8500, stock: 4 },
      { id: "v-002-m-ecru", size: "M", color: "Écru", price: 8500, stock: 7 },
    ],
  },
  {
    id: "p-003", slug: "jogging-fluide-anthracite", name: "Jogging fluide anthracite", category: "jogging", subcategory: "fluide",
    description: "Tombant fluide, taille élastiquée, finition poignets ajustés.",
    tags: ["jogging", "anthracite"], images: [], createdAt: "2026-10-15",
    variants: [
      { id: "v-003-m-anth", size: "M", color: "Anthracite", price: 15000, stock: 5 },
      { id: "v-003-l-anth", size: "L", color: "Anthracite", price: 15000, stock: 7 },
    ],
  },
  {
    id: "p-004", slug: "casquette-minimal-ecru", name: "Casquette minimal écru", category: "accessoires", subcategory: "casquettes",
    description: "Visière courbée, réglage arrière, coton brossé.",
    tags: ["casquette", "écru"], images: [], createdAt: "2026-09-20",
    variants: [{ id: "v-004-unique", size: "Unique", color: "Écru", price: 6000, stock: 20 }],
  },
  {
    id: "p-005", slug: "tshirt-oversize-noir", name: "T-shirt oversize noir", category: "t-shirts", subcategory: "oversize",
    description: "Épaules tombantes, jersey épais 240 g/m², finition col double couture.",
    tags: ["t-shirt", "oversize", "noir"], images: [], createdAt: "2026-12-10", featured: true,
    variants: [
      { id: "v-005-s-noir", size: "S", color: "Noir", price: 9500, compareAtPrice: 12000, stock: 5 },
      { id: "v-005-m-noir", size: "M", color: "Noir", price: 9500, compareAtPrice: 12000, stock: 8 },
      { id: "v-005-l-noir", size: "L", color: "Noir", price: 9500, compareAtPrice: 12000, stock: 2 },
      { id: "v-005-xl-noir", size: "XL", color: "Noir", price: 9500, compareAtPrice: 12000, stock: 0 },
    ],
  },
];
