"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { formatFCFA, minPrice } from "@/lib/catalog";
import { navigation } from "@/lib/navigation";
import { MobileMenu } from "./MobileMenu";
import { ProductImage } from "./ProductImage";
import { SearchOverlay } from "./SearchOverlay";
import { useStore } from "./StoreProvider";

function CountBadge({ value }: { value: number }) {
  return (
    <AnimatePresence mode="popLayout">
      {value > 0 && (
        <motion.span
          key={value}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-medium tabular-nums text-bone"
        >
          {value}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const { cartCount, wishlist, openCart, hydrated } = useStore();
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!openGroup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenGroup(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openGroup]);

  const activeGroup = navigation.find((g) => g.category === openGroup);

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-bone/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? "shadow-[0_1px_0_#E6E2DA]" : ""
        }`}
        onMouseLeave={() => setOpenGroup(null)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-8">
          <button
            type="button"
            aria-label="Ouvrir le menu"
            onClick={() => setMenuOpen(true)}
            className="-ml-2 p-2 lg:hidden"
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
              <path d="M0 1h22M0 8h22M0 15h14" />
            </svg>
          </button>

          <Link href="/" className="font-display text-2xl tracking-[0.2em] lg:text-[1.75rem]">
            SHIFT
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:flex lg:items-center lg:gap-9 text-[12px] uppercase tracking-[0.16em]">
            {navigation.map((group) => {
              const isOpen = openGroup === group.category;
              return (
                <div key={group.category} onMouseEnter={() => setOpenGroup(group.category)}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`mega-${group.category}`}
                    onClick={() => setOpenGroup(isOpen ? null : group.category)}
                    className={`relative block py-7 transition hover:text-accent ${isOpen ? "text-accent" : ""}`}
                  >
                    {group.label}
                    <span
                      className={`absolute inset-x-0 bottom-5 h-px origin-left bg-accent transition-transform duration-300 ${
                        isOpen ? "scale-x-100" : "scale-x-0"
                      }`}
                      aria-hidden
                    />
                  </button>
                </div>
              );
            })}
            <Link
              href="/products?sort=newest"
              onMouseEnter={() => setOpenGroup(null)}
              className="block py-7 transition hover:text-accent"
            >
              Nouveautés
            </Link>
            <Link href="/products?promo=1" onMouseEnter={() => setOpenGroup(null)} className="block py-7 transition hover:text-accent">
              Promotions
            </Link>
          </nav>

          <div className="flex items-center gap-5">
            <button type="button" aria-label="Rechercher" onClick={() => setSearchOpen(true)} className="p-1 transition hover:text-accent">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                <circle cx="8.5" cy="8.5" r="6.5" />
                <path d="M13.5 13.5L19 19" />
              </svg>
            </button>
            <Link href="/wishlist" aria-label={`Favoris, ${wishlist.length} article(s)`} className="relative p-1 transition hover:text-accent">
              <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                <path d="M10 17L2.4 9.6A4.5 4.5 0 0110 3.6a4.5 4.5 0 017.6 6L10 17z" />
              </svg>
              {hydrated && <CountBadge value={wishlist.length} />}
            </Link>
            <button
              type="button"
              aria-label={`Ouvrir le panier, ${cartCount} article(s)`}
              onClick={openCart}
              className="relative p-1 transition hover:text-accent"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
                <path d="M3 6h14l-1.2 11H4.2L3 6z" />
                <path d="M7 6V4.5a3 3 0 016 0V6" />
              </svg>
              {hydrated && <CountBadge value={cartCount} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {activeGroup && (
            <motion.div
              key={activeGroup.category}
              id={`mega-${activeGroup.category}`}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-x-0 top-full hidden border-t border-line bg-bone shadow-[0_30px_40px_-30px_rgba(0,0,0,0.25)] lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-8 py-12">
                <div className="col-span-3 space-y-6">
                  <Link href={activeGroup.href} className="font-display text-4xl transition hover:text-accent">
                    {activeGroup.label}
                  </Link>
                  <ul className="space-y-3 text-sm">
                    {activeGroup.subcategories.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} className="flex justify-between gap-6 text-stone transition hover:translate-x-1 hover:text-ink">
                          <span>{s.label}</span>
                          <span className="text-xs tabular-nums">{s.count}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={activeGroup.href} className="inline-block border-b border-ink pb-1 text-[11px] uppercase tracking-[0.2em]">
                    Tout voir
                  </Link>
                </div>
                <div className="col-span-9 grid grid-cols-3 gap-6">
                  {activeGroup.products.map((p) => (
                    <Link key={p.id} href={`/products/${p.slug}`} className="group">
                      <div className="aspect-[3/4] overflow-hidden bg-line/50">
                        <ProductImage product={p} className="h-full w-full transition duration-700 group-hover:scale-[1.04]" />
                      </div>
                      <p className="mt-3 text-sm tracking-wide">{p.name}</p>
                      <p className="mt-1 text-xs text-stone tabular-nums">À partir de {formatFCFA(minPrice(p))}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
