import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { PromoBanner } from "@/components/PromoBanner";
import { banners } from "@/lib/banners";
import { formatFCFA, minPrice } from "@/lib/catalog";
import { products } from "@/lib/products";

export default function HomePage() {
  const featured = products.filter((product) => product.featured);
  const stage = featured.length >= 3 ? featured : products.slice(0, 3);
  const cheapest = Math.min(...products.map(minPrice));
  const bannerProduct = products.find((product) => product.slug === banners[0].productSlug);

  return (
    <>
      <Hero stage={stage} fromPrice={formatFCFA(cheapest)} />
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-stone">Sélection du moment</p>
            <h2 className="font-display text-4xl lg:text-5xl">À ne pas manquer</h2>
          </div>
          <a href="/ecom/products" className="hidden border-b border-ink pb-1 text-xs uppercase tracking-[0.18em] sm:block">
            Voir tout
          </a>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {featured.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
      <PromoBanner banner={banners[0]} product={bannerProduct} />
    </>
  );
}
