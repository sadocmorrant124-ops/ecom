export interface Tint {
  from: string;
  to: string;
  ink: string;
}

const tints: Record<string, Tint> = {
  Noir: { from: "#3A3A3A", to: "#0E0E0E", ink: "#F7F5F1" },
  Sable: { from: "#EFE3CE", to: "#CDB998", ink: "#3B3224" },
  Anthracite: { from: "#6B6E74", to: "#2B2C2F", ink: "#F7F5F1" },
  Écru: { from: "#F7F3EA", to: "#DED5C2", ink: "#3B3224" },
  Blanc: { from: "#FFFFFF", to: "#E6E3DD", ink: "#111111" },
};

const fallback: Tint = { from: "#E9E4DA", to: "#CFC6B6", ink: "#111111" };

export function tintFor(color: string): Tint {
  return tints[color] ?? fallback;
}
