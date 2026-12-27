"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { ProductImage } from "./ProductImage";

const headline = ["Porté", "avec", "intention."];
const positions = [
  "left-[0%] top-[16%] w-[46%] z-10",
  "right-[2%] top-[0%] w-[42%] z-20",
  "left-[28%] bottom-[0%] w-[44%] z-30",
];

export function Hero({ stage, fromPrice }: { stage: Product[]; fromPrice: string }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid lg:min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-14 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        <div className="space-y-8 lg:col-span-5">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.32em] text-stone"
          >
            Collection — saison en cours
          </motion.p>

          <h1 className="font-display text-[3.25rem] leading-[0.98] sm:text-7xl xl:text-[6.5rem]">
            {headline.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: "0.4em" }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mr-[0.25em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="max-w-md text-base leading-relaxed text-stone sm:text-lg"
          >
            Des basiques coupés avec soin, en quantités limitées. Cargos, t-shirts et joggings pensés pour un usage quotidien.
            <span className="mt-2 block text-ink">Dès {fromPrice}.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-3 bg-ink px-8 py-4 text-sm tracking-wide text-bone transition hover:bg-accent"
            >
              Shop now
              <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
            </Link>
            <Link
              href="/products?sort=newest"
              className="inline-flex items-center border border-ink px-8 py-4 text-sm tracking-wide transition hover:bg-ink hover:text-bone"
            >
              Explorer la collection
            </Link>
          </motion.div>
        </div>

        <div className="relative h-[470px] sm:h-[580px] lg:col-span-7">
          {stage.slice(0, 3).map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40, rotate: i === 1 ? 4 : -3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className={`absolute ${positions[i]}`}
            >
              <motion.div
                animate={reduce ? undefined : { y: [0, -12, 0] }}
                transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              >
                <Link href={`/products/${p.slug}`} className="group block">
                  <div className="aspect-[3/4] overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                    <ProductImage product={p} className="h-full w-full transition duration-700 ease-out group-hover:scale-105" />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs tracking-wide">
                    <span>{p.name}</span>
                    <span className="text-stone underline-offset-4 group-hover:underline">Voir</span>
                  </div>
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
