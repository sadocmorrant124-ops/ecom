import { tintFor } from "@/lib/colors";
import type { Product } from "@/lib/types";

interface Props {
  product: Product;
  color?: string;
  className?: string;
}

/**
 * Visuel produit. Affiche la photo si elle existe (la seconde apparaît au survol),
 * sinon un visuel de remplacement teinté selon la couleur.
 */
export function ProductImage({ product, color, className = "" }: Props) {
  const [first, second] = product.images;

  if (first) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={first} alt={product.name} loading="lazy" className="h-full w-full object-cover" />
        {second && (
          <img
            src={second}
            alt=""
            aria-hidden
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
          />
        )}
      </div>
    );
  }

  const tint = tintFor(color ?? product.variants[0].color);
  return (
    <div
      role="img"
      aria-label={product.name}
      className={`relative flex items-center justify-center overflow-hidden ${className}`}
      style={{ background: `linear-gradient(160deg, ${tint.from}, ${tint.to})` }}
    >
      <span className="font-display text-7xl font-light leading-none opacity-30" style={{ color: tint.ink }} aria-hidden>
        {product.name.charAt(0)}
      </span>
    </div>
  );
}
