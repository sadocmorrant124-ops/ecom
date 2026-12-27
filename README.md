# SHIFT — boutique e-commerce

Next.js 14 (App Router) · TypeScript · Tailwind CSS

## Démarrer
    npm install
    npm run dev

## Points d'architecture
- `lib/products.ts` : données d'exemple. Remplacer par une base (Postgres/Prisma, Supabase…) en gardant les signatures de `lib/catalog.ts`.
- `lib/catalog.ts` : recherche, filtres, tri, résolution des variations.
- `components/StoreProvider.tsx` : panier et favoris (localStorage). À migrer vers des comptes utilisateurs si nécessaire.
- `lib/payments/provider.ts` : contrat d'intégration paiement. `getPaymentProvider()` retourne `null` tant qu'aucun fournisseur n'est branché : le checkout renvoie alors une erreur 503, jamais une fausse confirmation.
- `app/api/checkout/route.ts` : les prix sont recalculés côté serveur et le stock est vérifié avant tout appel au fournisseur.

## À faire avant la mise en production
- Photos produit réelles (next/image, formats WebP/AVIF).
- Base de données et gestion des stocks transactionnelle.
- Adaptateur de paiement (Stripe, FedaPay, CinetPay, KKiaPay…) + webhook de confirmation de commande.
- Page wishlist (`/wishlist`) et page de détail des avis clients.
- Mega menu complet et navigation mobile (drawer).
