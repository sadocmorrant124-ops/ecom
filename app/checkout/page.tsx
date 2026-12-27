"use client";

import { useState } from "react";
import { useStore } from "@/components/StoreProvider";
import { formatFCFA } from "@/lib/catalog";

export default function CheckoutPage() {
  const { cart, cartSubtotal } = useStore();
  const [submitted, setSubmitted] = useState(false);

  if (!cart.length) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-display text-4xl">Votre panier est vide</h1>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8 lg:py-16">
      <h1 className="mb-10 font-display text-5xl">Commande</h1>
      {submitted ? (
        <div className="border border-line p-8">
          <p className="font-display text-2xl">Paiement non configuré</p>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Cette boutique est publiée en démonstration. Aucun paiement ni commande réelle n’a été traité.
          </p>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm">Nom complet<input required name="name" className="mt-2 h-12 w-full border border-line bg-bone px-4" /></label>
            <label className="text-sm">Téléphone<input required name="phone" className="mt-2 h-12 w-full border border-line bg-bone px-4" /></label>
          </div>
          <label className="block text-sm">Adresse<textarea required name="address" rows={3} className="mt-2 w-full border border-line bg-bone p-4" /></label>
          <div className="flex items-center justify-between border-t border-line pt-6">
            <p className="text-stone">Total</p>
            <p className="font-display text-3xl tabular-nums">{formatFCFA(cartSubtotal)}</p>
          </div>
          <button type="submit" className="w-full bg-ink py-4 text-sm text-bone hover:bg-accent">Continuer vers le paiement</button>
        </form>
      )}
    </section>
  );
}
