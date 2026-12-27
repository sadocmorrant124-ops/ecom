"use client";

import Link from "next/link";
import { useStore } from "@/components/StoreProvider";
import { formatFCFA, getVariant } from "@/lib/catalog";

export default function CartPage() {
  const { cart, cartSubtotal, setQuantity, removeFromCart } = useStore();

  if (!cart.length) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-display text-4xl">Votre panier est vide</h1>
        <Link href="/products" className="mt-8 inline-block border-b border-ink pb-1 text-sm">Continuer mes achats</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
      <h1 className="mb-10 font-display text-5xl">Panier</h1>
      <ul className="divide-y divide-line border-y border-line">
        {cart.map((line) => {
          const found = getVariant(line.variantId);
          if (!found) return null;
          return (
            <li key={line.variantId} className="flex items-center justify-between gap-6 py-5">
              <div>
                <p>{found.product.name}</p>
                <p className="mt-1 text-xs text-stone">Taille {found.variant.size} · {found.variant.color}</p>
              </div>
              <div className="flex items-center gap-5">
                <input aria-label="Quantité" type="number" min={1} max={found.variant.stock} value={line.quantity}
                  onChange={(event) => setQuantity(line.variantId, Number(event.target.value))}
                  className="h-10 w-16 border border-line bg-bone text-center" />
                <p className="w-28 text-right tabular-nums">{formatFCFA(found.variant.price * line.quantity)}</p>
                <button onClick={() => removeFromCart(line.variantId)} className="text-xs text-stone underline">Retirer</button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-8 flex items-center justify-between">
        <p className="text-stone">Total</p>
        <p className="font-display text-3xl tabular-nums">{formatFCFA(cartSubtotal)}</p>
      </div>
      <Link href="/checkout" className="mt-8 block bg-ink py-4 text-center text-sm text-bone hover:bg-accent">Passer la commande</Link>
    </section>
  );
}
