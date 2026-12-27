"use client";

import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";
import { getProductById } from "@/lib/catalog";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const products = wishlist.map(getProductById).filter((product) => product !== undefined);

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-stone">Vos favoris</p>
      <h1 className="mb-10 font-display text-5xl">Favoris</h1>
      {products.length ? (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p className="border-y border-line py-16 text-center text-stone">Votre liste de favoris est vide.</p>
      )}
    </section>
  );
}
