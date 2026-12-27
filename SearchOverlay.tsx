"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { formatFCFA, minPrice, queryProducts } from "@/lib/catalog";
import { navigation } from "@/lib/navigation";
import { ProductImage } from "./ProductImage";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => (q.trim() ? queryProducts({ q }).slice(0, 6) : []), [q]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  function goToResults() {
    const term = q.trim();
    if (!term) return;
    onClose();
    router.push(`/products?q=${encodeURIComponent(term)}`);
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="search"
          role="dialog"
          aria-modal="true"
          aria-label="Recherche"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] overflow-y-auto bg-bone"
        >
          <div className="mx-auto max-w-4xl px-5 py-6 lg:px-8 lg:py-10">
            <div className="flex items-center justify-between gap-6">
              <form onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); goToResults(); }} className="flex-1" role="search">
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Rechercher un produit"
                  aria-label="Rechercher un produit"
                  className="w-full border-b border-ink bg-transparent pb-3 font-display text-3xl placeholder:text-stone/60 focus:outline-none lg:text-5xl"
                />
              </form>
              <button onClick={onClose} className="shrink-0 text-sm text-stone hover:text-ink">Fermer</button>
            </div>

            {q.trim() ? (
              results.length > 0 ? (
                <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                  {results.map((p, i) => (
                    <motion.li
                      key={p.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <Link href={`/products/${p.slug}`} onClick={onClose} className="group flex items-center gap-4">
                        <div className="h-24 w-[4.5rem] shrink-0 bg-line/50">
                          <ProductImage product={p} className="h-full w-full" />
                        </div>
                        <div>
                          <p className="text-sm tracking-wide transition group-hover:text-accent">{p.name}</p>
                          <p className="mt-1 text-xs text-stone">À partir de {formatFCFA(minPrice(p))}</p>
                        </div>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              ) : (
                <p className="mt-10 text-stone">Aucun produit ne correspond à « {q.trim()} ».</p>
              )
            ) : (
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {navigation.map((g) => (
                  <div key={g.category} className="space-y-3">
                    <Link href={g.href} onClick={onClose} className="font-display text-2xl hover:text-accent">{g.label}</Link>
                    <ul className="flex flex-wrap gap-2 text-xs">
                      {g.subcategories.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} onClick={onClose} className="border border-line px-3 py-1.5 hover:border-ink">{s.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {q.trim() && results.length > 0 && (
              <button
                onClick={goToResults}
                className="mt-10 border-b border-ink pb-1 text-sm"
              >
                Voir tous les résultats pour « {q.trim()} »
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
