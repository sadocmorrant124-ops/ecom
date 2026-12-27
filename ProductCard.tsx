"use client";

import Link from "next/link";
import { useState } from "react";
import { colorsOf, formatFCFA, priceRange, variantsForColor } from "@/lib/catalog";
import { tintFor } from "@/lib/colors";
import type { Product, Variant } from "@/lib/types";
import { ProductImage } from "./ProductImage";
import { useStore } from "./StoreProvider";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWishlist, addToCart, openCart } = useStore();
  const colors = colorsOf(product);
  const [color, setColor] = useState(colors[0]);
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const variants = variantsForColor(product, color);
  const price = priceRange(variants);
  const saved = wishlist.includes(product.id);

  function quickAdd(variant: Variant) {
    addToCart(variant.id, product.id);
    setJustAdded(variant.id);
    openCart();
    window.setTimeout(() => setJustAdded((cur) => (cur === variant.id ? null : cur)), 1600);
  }

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-line/50">
        <Link href={`/products/${product.slug}`} aria-label={product.name} className="block aspect-[3/4]">
          <ProductImage product={product} color={color} className="h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]" />
        </Link>
        {price.onSale && (
          <span className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] tracking-wide text-bone">-{price.discount}%</span>
        )}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Retirer ${product.name} des favoris` : `Ajouter ${product.name} aux favoris`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-bone/90 text-base transition hover:scale-110 hover:text-accent"
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-3">
        <div className="space-y-1">
          <Link href={`/products/${product.slug}`} className="block text-sm tracking-wide transition hover:text-accent">
            {product.name}
          </Link>
          <p className="text-sm tabular-nums">
            {price.compareAt && <span className="mr-2 text-stone line-through">{formatFCFA(price.compareAt)}</span>}
            <span className={price.onSale ? "text-accent" : undefined}>{formatFCFA(price.from)}</span>
          </p>
        </div>

        {colors.length > 1 && (
          <div className="flex gap-2" role="group" aria-label="Couleur">
            {colors.map((c) => {
              const t = tintFor(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  aria-pressed={c === color}
                  onClick={() => setColor(c)}
                  className={`h-5 w-5 rounded-full border border-line transition ${
                    c === color ? "ring-1 ring-ink ring-offset-2 ring-offset-bone" : ""
                  }`}
                  style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                />
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-4 gap-2" role="group" aria-label="Taille">
          {variants.map((v) => {
            const out = v.stock === 0;
            const added = justAdded === v.id;
            return (
              <button
                key={v.id}
                type="button"
                disabled={out}
                onClick={() => quickAdd(v)}
                aria-label={`Ajouter taille ${v.size} au panier${out ? " (épuisé)" : ""}`}
                className={`border py-2 text-xs transition ${
                  out
                    ? "cursor-not-allowed border-line text-stone line-through opacity-60"
                    : added
                      ? "border-accent bg-accent text-bone"
                      : "border-line hover:border-ink hover:bg-ink hover:text-bone"
                }`}
              >
                {added ? "✓" : v.size}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}
