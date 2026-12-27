import Link from "next/link";
import type { Banner } from "@/lib/banners";
import type { Product } from "@/lib/types";
import { ProductImage } from "./ProductImage";

const tones: Record<Banner["tone"], string> = {
  dark: "bg-ink text-bone",
  light: "bg-line text-ink",
  accent: "bg-accent text-bone",
};

const ctaTones: Record<Banner["tone"], string> = {
  dark: "border-bone hover:bg-bone hover:text-ink",
  light: "border-ink hover:bg-ink hover:text-bone",
  accent: "border-bone hover:bg-bone hover:text-accent",
};

export function PromoBanner({ banner, product, size = "large" }: { banner: Banner; product?: Product; size?: "large" | "small" }) {
  return (
    <section className={`group relative isolate overflow-hidden ${tones[banner.tone]} ${size === "large" ? "min-h-[460px] lg:min-h-[560px]" : "min-h-[340px]"}`}>
      {product && (
        <ProductImage
          product={product}
          className="absolute inset-0 -z-10 h-full w-full opacity-70 transition duration-1000 ease-out group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/50 via-black/20 to-transparent" aria-hidden />
      <div className="flex h-full flex-col justify-end gap-5 p-8 lg:p-14">
        <p className="text-[11px] uppercase tracking-[0.3em] opacity-80">{banner.eyebrow}</p>
        <h2 className="max-w-xl font-display text-4xl leading-[1.05] lg:text-6xl">{banner.title}</h2>
        <p className="max-w-md text-sm leading-relaxed opacity-85">{banner.body}</p>
        <Link
          href={banner.cta.href}
          className={`mt-2 inline-flex w-fit items-center gap-3 border px-7 py-3 text-sm tracking-wide transition ${ctaTones[banner.tone]}`}
        >
          {banner.cta.label}
          <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
