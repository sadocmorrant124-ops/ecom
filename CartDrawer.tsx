"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { formatFCFA, getVariant } from "@/lib/catalog";
import { ProductImage } from "./ProductImage";
import { useStore } from "./StoreProvider";

export function CartDrawer() {
  const { cart, cartOpen, closeCart, setQuantity, removeFromCart, cartSubtotal, cartCount } = useStore();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [cartOpen, closeCart]);

  const rows = cart
    .map((line) => ({ line, found: getVariant(line.variantId) }))
    .filter((r): r is { line: typeof r.line; found: NonNullable<typeof r.found> } => Boolean(r.found));

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            key="cart-overlay"
            className="fixed inset-0 z-50 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Panier"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-bone shadow-2xl"
            initial={reduce ? { opacity: 0 } : { x: "100%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 320 }}
          >
            <header className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-display text-2xl">Panier ({cartCount})</h2>
              <button onClick={closeCart} className="text-sm text-stone hover:text-ink">Fermer</button>
            </header>

            {rows.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
                <p className="font-display text-2xl">Votre panier est vide</p>
                <button onClick={closeCart} className="border-b border-ink pb-1 text-sm">Continuer mes achats</button>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
                  {rows.map(({ line, found }) => {
                    const { product, variant } = found;
                    return (
                      <li key={line.variantId} className="flex gap-4 py-5">
                        <div className="h-28 w-20 shrink-0 bg-line/50">
                          <ProductImage product={product} color={variant.color} className="h-full w-full" />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate text-sm tracking-wide">{product.name}</p>
                              <p className="mt-1 text-xs text-stone">Taille {variant.size} · {variant.color}</p>
                            </div>
                            <button
                              onClick={() => removeFromCart(line.variantId)}
                              className="shrink-0 text-xs text-stone underline underline-offset-4 hover:text-accent"
                            >
                              Retirer
                            </button>
                          </div>
                          <div className="flex items-end justify-between">
                            <div className="flex items-center border border-line text-sm">
                              <button
                                aria-label="Diminuer la quantité"
                                onClick={() => setQuantity(line.variantId, line.quantity - 1)}
                                className="h-8 w-8 hover:bg-line/60"
                              >
                                −
                              </button>
                              <span className="w-8 text-center tabular-nums" aria-live="polite">{line.quantity}</span>
                              <button
                                aria-label="Augmenter la quantité"
                                disabled={line.quantity >= variant.stock}
                                onClick={() => setQuantity(line.variantId, line.quantity + 1)}
                                className="h-8 w-8 hover:bg-line/60 disabled:opacity-30"
                              >
                                +
                              </button>
                            </div>
                            <p className="text-sm tabular-nums">{formatFCFA(variant.price * line.quantity)}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <footer className="space-y-4 border-t border-line px-6 py-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-stone">Total</span>
                    <span className="font-display text-2xl tabular-nums">{formatFCFA(cartSubtotal)}</span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="block bg-ink py-4 text-center text-sm tracking-wide text-bone transition hover:bg-accent"
                  >
                    Passer la commande
                  </Link>
                  <button onClick={closeCart} className="w-full text-center text-xs text-stone underline underline-offset-4">
                    Continuer mes achats
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
