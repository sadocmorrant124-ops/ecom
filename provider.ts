// Contrat d'intégration paiement. Brancher ici Stripe, FedaPay, CinetPay, KKiaPay, etc.
// Aucune confirmation n'est simulée : sans fournisseur configuré, le checkout est refusé.
export interface CheckoutLine {
  variantId: string;
  name: string;
  unitPrice: number; // FCFA, calculé côté serveur
  quantity: number;
}

export interface CheckoutSession {
  orderId: string;
  redirectUrl: string;
}

export interface PaymentProvider {
  readonly name: string;
  createCheckoutSession(input: {
    orderId: string;
    lines: CheckoutLine[];
    total: number;
    customer: { name: string; phone: string; address: string };
  }): Promise<CheckoutSession>;
}

export class PaymentNotConfiguredError extends Error {
  constructor() {
    super("Aucun fournisseur de paiement n'est configuré.");
  }
}

export function getPaymentProvider(): PaymentProvider | null {
  // Exemple : retourner l'adaptateur sélectionné via variable d'environnement.
  return null;
}
