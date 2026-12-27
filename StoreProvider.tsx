"use client";

import {
  createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode,
} from "react";
import { getVariant } from "@/lib/catalog";
import type { CartLine } from "@/lib/types";

interface StoreState {
  cart: CartLine[];
  wishlist: string[]; // productId
}

type Action =
  | { type: "add"; line: CartLine }
  | { type: "remove"; variantId: string }
  | { type: "setQty"; variantId: string; quantity: number }
  | { type: "clear" }
  | { type: "toggleWish"; productId: string }
  | { type: "hydrate"; state: StoreState };

const initial: StoreState = { cart: [], wishlist: [] };
const STORAGE_KEY = "shift-shop:v1";

function reducer(state: StoreState, action: Action): StoreState {
  switch (action.type) {
    case "add": {
      const found = getVariant(action.line.variantId);
      if (!found) return state;
      const existing = state.cart.find((l) => l.variantId === action.line.variantId);
      const current = existing?.quantity ?? 0;
      // Le stock est imposé ici, pas seulement dans l'interface.
      const next = Math.min(current + action.line.quantity, found.variant.stock);
      if (next <= current) return state;
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((l) => (l.variantId === action.line.variantId ? { ...l, quantity: next } : l)),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.line, quantity: next }] };
    }
    case "remove":
      return { ...state, cart: state.cart.filter((l) => l.variantId !== action.variantId) };
    case "setQty": {
      const found = getVariant(action.variantId);
      const max = found?.variant.stock ?? 0;
      const requested = Number.isFinite(action.quantity) ? Math.floor(action.quantity) : 0;
      const quantity = Math.min(Math.max(0, requested), max);
      return {
        ...state,
        cart: state.cart
          .map((l) => (l.variantId === action.variantId ? { ...l, quantity } : l))
          .filter((l) => l.quantity > 0),
      };
    }
    case "clear":
      return { ...state, cart: [] };
    case "toggleWish":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.productId)
          ? state.wishlist.filter((id) => id !== action.productId)
          : [...state.wishlist, action.productId],
      };
    case "hydrate":
      return action.state;
  }
}

/** Valide les données lues en localStorage : tout ce qui est invalide est ignoré. */
function sanitize(raw: unknown): StoreState {
  const r = (raw ?? {}) as Partial<StoreState>;
  const cart = Array.isArray(r.cart)
    ? r.cart.filter(
        (l): l is CartLine =>
          typeof l?.variantId === "string" &&
          typeof l?.productId === "string" &&
          Number.isInteger(l?.quantity) &&
          l.quantity > 0,
      )
    : [];
  const wishlist = Array.isArray(r.wishlist) ? r.wishlist.filter((id): id is string => typeof id === "string") : [];
  return { cart, wishlist };
}

interface StoreContextValue extends StoreState {
  hydrated: boolean;
  cartOpen: boolean;
  cartCount: number;
  cartSubtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (variantId: string, productId: string, quantity?: number) => void;
  removeFromCart: (variantId: string) => void;
  setQuantity: (variantId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [hydrated, setHydrated] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  // 1) Lecture du stockage une seule fois au montage.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", state: sanitize(JSON.parse(raw)) });
    } catch {
      /* stockage indisponible ou JSON corrompu : on repart d'un état vide */
    }
    setHydrated(true);
  }, []);

  // 2) Écriture uniquement après lecture, pour ne jamais écraser les données sauvegardées.
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* quota ou stockage bloqué : l'achat reste possible pendant la session */
    }
  }, [state, hydrated]);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const cartSubtotal = useMemo(
    () =>
      state.cart.reduce((sum, l) => {
        const found = getVariant(l.variantId);
        return sum + (found ? found.variant.price * l.quantity : 0);
      }, 0),
    [state.cart],
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      ...state,
      hydrated,
      cartOpen,
      cartCount: state.cart.reduce((n, l) => n + l.quantity, 0),
      cartSubtotal,
      openCart,
      closeCart,
      addToCart: (variantId, productId, quantity = 1) =>
        dispatch({ type: "add", line: { variantId, productId, quantity } }),
      removeFromCart: (variantId) => dispatch({ type: "remove", variantId }),
      setQuantity: (variantId, quantity) => dispatch({ type: "setQty", variantId, quantity }),
      clearCart: () => dispatch({ type: "clear" }),
      toggleWishlist: (productId) => dispatch({ type: "toggleWish", productId }),
    }),
    [state, hydrated, cartOpen, cartSubtotal, openCart, closeCart],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore doit être utilisé dans StoreProvider");
  return ctx;
}
