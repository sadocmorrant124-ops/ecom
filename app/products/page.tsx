"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useMemo } from "react";
import { ProductCard } from "@/components/ProductCard";
import { queryProducts } from "@/lib/catalog";
import { categoryLabels } from "@/lib/navigation";
import type { CatalogQuery, Category, SortKey } from "@/lib/types";

function ProductsView() {
  const searchParams = useSearchParams();
  const query = useMemo<CatalogQuery>(() => ({
    q: searchParams.get("q") ?? undefined,
    category: (searchParams.get("category") as Category) || undefined,
    subcategory: searchParams.get("sub") ?? searchParams.get("subcategory") ?? undefined,
    sort: (searchParams.get("sort") as SortKey) || "newest",
    onSale: searchParams.get("promo") === "1",
  }), [searchParams]);

  const products = queryProducts(query);
  const title = query.category ? categoryLabels[query.category] : "Toute la boutique";

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-stone">Catalogue</p>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-5xl">{title}</h1>
        <p className="text-sm text-stone">{products.length} article{products.length > 1 ? "s" : ""}</p>
      </div>
      {products.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="border-y border-line py-16 text-center text-stone">Aucun produit ne correspond à cette sélection.</p>
      )}
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-5 py-16">Chargement...</div>}>
      <ProductsView />
    </Suspense>
  );
}
