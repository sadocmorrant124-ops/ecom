"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navigation } from "@/lib/navigation";
import { useStore } from "./StoreProvider";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { openCart, wishlist } = useStore();

  useEffect(() => {
    if (!open) return;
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

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "spring", damping: 34, stiffness: 340 }}
          className="fixed inset-0 z-[55] flex flex-col overflow-y-auto bg-bone"
        >
          <div className="flex h-16 items-center justify-between px-5">
            <span className="font-display text-2xl tracking-[0.2em]">SHIFT</span>
            <button onClick={onClose} className="text-sm text-stone hover:text-ink">Fermer</button>
          </div>

          <nav className="flex-1 px-5 pb-10" aria-label="Menu mobile">
            <ul className="divide-y divide-line border-y border-line">
              {navigation.map((g) => {
                const isOpen = expanded === g.category;
                return (
                  <li key={g.category}>
                    <button
                      className="flex w-full items-center justify-between py-5 font-display text-3xl"
                      aria-expanded={isOpen}
                      onClick={() => setExpanded(isOpen ? null : g.category)}
                    >
                      {g.label}
                      <span className={`text-base transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-4 overflow-hidden pb-5 pl-2 text-sm"
                        >
                          <li>
                            <Link href={g.href} onClick={onClose} className="font-medium">Tout voir · {g.label}</Link>
                          </li>
                          {g.subcategories.map((s) => (
                            <li key={s.href}>
                              <Link href={s.href} onClick={onClose} className="text-stone">{s.label} ({s.count})</Link>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 grid gap-4 text-sm">
              <Link href="/products?sort=newest" onClick={onClose}>Nouveautés</Link>
              <Link href="/products?promo=1" onClick={onClose}>Promotions</Link>
              <Link href="/wishlist" onClick={onClose}>Favoris ({wishlist.length})</Link>
              <button className="text-left" onClick={() => { onClose(); openCart(); }}>Panier</button>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
