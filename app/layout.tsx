import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartDrawer } from "@/components/CartDrawer";
import { Header } from "@/components/Header";
import { StoreProvider } from "@/components/StoreProvider";
import { navigation } from "@/lib/navigation";

export const metadata: Metadata = {
  title: { default: "SHIFT", template: "%s — SHIFT" },
  description: "Basiques coupés avec soin, en quantités limitées.",
};

export const viewport: Viewport = {
  themeColor: "#F6F3EE",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Inter:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-bone font-sans text-ink antialiased">
        <StoreProvider>
          <Header />
          <CartDrawer />
          <main>{children}</main>
          <footer className="mt-32 border-t border-line">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 text-sm lg:grid-cols-4 lg:px-8">
              <div className="space-y-4 lg:col-span-2">
                <p className="font-display text-3xl tracking-[0.2em]">SHIFT</p>
                <p className="max-w-sm text-stone">Basiques coupés avec soin, en quantités limitées.</p>
              </div>
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-stone">Boutique</p>
                {navigation.map((g) => (
                  <a key={g.category} href={g.href} className="block transition hover:text-accent">{g.label}</a>
                ))}
              </div>
              <div className="space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-stone">Vos achats</p>
                <a href="/ecom/wishlist" className="block transition hover:text-accent">Favoris</a>
                <a href="/ecom/cart" className="block transition hover:text-accent">Panier</a>
                <a href="/ecom/checkout" className="block transition hover:text-accent">Commande</a>
              </div>
            </div>
            <div className="border-t border-line">
              <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-stone lg:px-8">
                © {new Date().getFullYear()} SHIFT. Tous droits réservés.
              </p>
            </div>
          </footer>
        </StoreProvider>
      </body>
    </html>
  );
}
