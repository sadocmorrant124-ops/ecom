import { NextResponse } from "next/server";
import { getVariant } from "@/lib/catalog";
import { getPaymentProvider, PaymentNotConfiguredError, type CheckoutLine } from "@/lib/payments/provider";

interface Body {
  lines: { variantId: string; quantity: number }[];
  customer: { name: string; phone: string; address: string };
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (!body.customer?.name || !body.customer?.phone || !body.customer?.address) {
    return NextResponse.json({ error: "Informations client incomplètes." }, { status: 400 });
  }

  // Les prix sont recalculés côté serveur : le client n'est jamais cru sur les montants.
  const lines: CheckoutLine[] = [];
  for (const line of body.lines ?? []) {
    const found = getVariant(line.variantId);
    if (!found || line.quantity < 1 || line.quantity > found.variant.stock) {
      return NextResponse.json({ error: "Un article n'est plus disponible." }, { status: 409 });
    }
    lines.push({
      variantId: line.variantId,
      name: `${found.product.name} (${found.variant.size})`,
      unitPrice: found.variant.price,
      quantity: line.quantity,
    });
  }
  if (lines.length === 0) {
    return NextResponse.json({ error: "Panier vide." }, { status: 400 });
  }

  const provider = getPaymentProvider();
  if (!provider) {
    return NextResponse.json(
      { error: "Le paiement n'est pas encore activé sur cette boutique." },
      { status: 503 },
    );
  }

  try {
    const total = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
    const session = await provider.createCheckoutSession({
      orderId: crypto.randomUUID(),
      lines,
      total,
      customer: body.customer,
    });
    return NextResponse.json({ redirectUrl: session.redirectUrl });
  } catch (err) {
    if (err instanceof PaymentNotConfiguredError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Erreur de paiement, réessayez." }, { status: 502 });
  }
}
