import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductImage } from "@/components/ProductImage";
import { getProductBySlug } from "@/lib/catalog";
import { categoryLabels } from "@/lib/navigation";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  return { title: product?.name ?? "Produit" };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <nav aria-label="Fil d'Ariane" className="mb-8 text-xs text-stone">
        <Link href="/products" className="hover:text-ink">Boutique</Link>
        <span className="mx-2">/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-ink">{categoryLabels[product.category]}</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <div className="aspect-[3/4] overflow-hidden bg-line/50">
            <ProductImage product={product} className="h-full w-full" />
          </div>
        </div>

        <div className="space-y-8 lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <div className="space-y-4">
            <h1 className="font-display text-4xl lg:text-5xl">{product.name}</h1>
            <p className="max-w-lg leading-relaxed text-stone">{product.description}</p>
          </div>
          <AddToCart product={product} />
          <details className="border-t border-line pt-6 text-sm text-stone">
            <summary className="cursor-pointer text-ink">Détails du produit</summary>
            <p className="mt-4">Matière et entretien : étiquette intérieure du vêtement.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
