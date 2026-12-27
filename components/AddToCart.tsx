"use client";

import { useState } from "react";
import { colorsOf, formatFCFA, priceRange, variantsForColor } from "@/lib/catalog";
import { tintFor } from "@/lib/colors";
import type { Product, Variant } from "@/lib/types";
import { useStore } from "./StoreProvider";

export function AddToCart({ product }: { product: Product }) {
  const { addToCart, openCart, wishlist, toggleWishlist } = useStore();
  const colors = colorsOf(product);
  const [color, setColor] = useState(colors[0]);
  const [selected, setSelected] = useState<Variant | null>(null);
  const [quantity, setQuantity] = useState(1);

  const variants = variantsForColor(product, color);
  const current = selected && selected.color === color ? selected : null;
  const price = current
    ? { from: current.price, compareAt: current.compareAtPrice && current.compareAtPrice > current.price ? current.compareAtPrice : null }
    : priceRange(variants);
  const maxQty = current ? current.stock : 0;
  const saved = wishlist.includes(product.id);

  function handleAdd() {
    if (!current) return;
    addToCart(current.id, product.id, Math.min(quantity, current.stock));
    openCart();
  }

  return (
    <div className="space-y-8">
      <p className="font-display text-3xl tabular-nums">
        {price.compareAt && <span className="mr-3 text-xl text-stone line-through">{formatFCFA(price.compareAt)}</span>}
        <span className={price.compareAt ? "text-accent" : undefined}>{formatFCFA(price.from)}</span>
      </p>

      {colors.length > 1 && (
        <fieldset className="space-y-3">
          <legend className="text-xs uppercase tracking-[0.2em]">Couleur — {color}</legend>
          <div className="flex gap-3">
            {colors.map((c) => {
              const t = tintFor(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  aria-pressed={c === color}
                  onClick={() => { setColor(c); setSelected(null); setQuantity(1); }}
                  className={`h-9 w-9 rounded-full border border-line transition ${c === color ? "ring-1 ring-ink ring-offset-2 ring-offset-bone" : ""}`}
                  style={{ background: `linear-gradient(135deg, ${t.from}, ${t.to})` }}
                />
              );
            })}
          </div>
        </fieldset>
      )}

      <fieldset className="space-y-3">
        <legend className="text-xs uppercase tracking-[0.2em]">Taille</legend>
        <div className="flex flex-wrap gap-3">
          {variants.map((v) => (
            <button
              key={v.id}
              type="button"
              disabled={v.stock === 0}
              onClick={() => { setSelected(v); setQuantity(1); }}
              className={`min-w-14 border px-4 py-3 text-sm transition disabled:cursor-not-allowed disabled:line-through disabled:opacity-40 ${
                current?.id === v.id ? "border-ink bg-ink text-bone" : "border-line hover:border-ink"
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>
        {current && (
          <p className="text-xs text-stone">
            {current.stock <= 3 ? `Plus que ${current.stock} en stock` : "En stock"}
          </p>
        )}
      </fieldset>

      {current && (
        <fieldset className="space-y-3">
          <legend className="text-xs uppercase tracking-[0.2em]">Quantité</legend>
          <div className="flex w-fit items-center border border-line">
            <button type="button" aria-label="Diminuer" onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="h-11 w-11 hover:bg-line/60">−</button>
            <span className="w-10 text-center tabular-nums" aria-live="polite">{quantity}</span>
            <button type="button" aria-label="Augmenter" disabled={quantity >= maxQty} onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))} className="h-11 w-11 hover:bg-line/60 disabled:opacity-30">+</button>
          </div>
        </fieldset>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={handleAdd}
          disabled={!current}
          className="flex-1 bg-ink py-4 text-sm tracking-wide text-bone transition hover:bg-accent disabled:bg-line disabled:text-stone"
        >
          {current ? "Ajouter au panier" : "Choisir une taille"}
        </button>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={saved}
          className="border border-ink px-5 text-sm transition hover:bg-ink hover:text-bone"
        >
          {saved ? "♥ Favori" : "♡ Favori"}
        </button>
      </div>
    </div>
  );
}
