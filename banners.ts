export interface Banner {
  id: string;
  productSlug: string; // visuel de fond : produit du catalogue
  eyebrow: string;
  title: string;
  body: string;
  cta: { label: string; href: string };
  tone: "dark" | "light" | "accent";
}

export const banners: Banner[] = [
  {
    id: "new-cargo",
    productSlug: "cargo-utility-noir",
    eyebrow: "Nouvelle collection",
    title: "Utilitaire, pensé pour la ville",
    body: "Coupe droite, six poches et toile épaisse. Les cargos de la saison.",
    cta: { label: "Découvrir les cargos", href: "/products?category=cargos" },
    tone: "dark",
  },
  {
    id: "offer-tees",
    productSlug: "tshirt-oversize-noir",
    eyebrow: "Offre spéciale",
    title: "Des t-shirts à prix réduit",
    body: "Une sélection en promotion, dans la limite des stocks disponibles.",
    cta: { label: "Voir les promotions", href: "/products?promo=1" },
    tone: "light",
  },
  {
    id: "newest",
    productSlug: "casquette-minimal-ecru",
    eyebrow: "Nouveautés",
    title: "Les dernières arrivées",
    body: "Accessoires et basiques ajoutés récemment à la boutique.",
    cta: { label: "Voir les nouveautés", href: "/products?sort=newest" },
    tone: "accent",
  },
];
