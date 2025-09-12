import { PaymentMethod, PaymentStatus, PaymentDetails, OrderDetails } from '../types/payment';

export class PaymentService {
  // Simulate payment processing
  static async processPayment(
    paymentMethod: PaymentMethod, 
    orderDetails: OrderDetails, 
    paymentDetails: PaymentDetails
  ): Promise<{
    status: PaymentStatus, 
    transactionId?: string, 
    message: string
  }> {
    // Validate input
    if (!this.validatePaymentDetails(paymentDetails)) {
      return {
        status: 'failed',
        message: 'Détails de paiement invalides'
      };
    }

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Mock payment processing logic
    try {
      // Simulate different payment scenarios
      const randomSuccess = Math.random() > 0.1; // 90% success rate

      if (randomSuccess) {
        return {
          status: 'success',
          transactionId: this.generateTransactionId(),
          message: 'Paiement traité avec succès'
        };
      } else {
        return {
          status: 'failed',
          message: 'Le paiement a été refusé. Veuillez réessayer.'
        };
      }
    } catch (error) {
      return {
        status: 'error',
        message: 'Une erreur est survenue lors du traitement du paiement'
      };
    }
  }

  // Validate payment details
  private static validatePaymentDetails(details: PaymentDetails): boolean {
    // Credit card validation
    if (details.method === 'credit-card') {
      const { cardNumber, expiryDate, cvc } = details;
      
      // Basic validation
      const cardNumberValid = /^\d{16}$/.test(cardNumber.replace(/\s/g, ''));
      const expiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDate);
      const cvcValid = /^\d{3}$/.test(cvc);

      return cardNumberValid && expiryValid && cvcValid;
    }

    // PayPal validation (simplified)
    if (details.method === 'paypal') {
      return !!details.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email);
    }

    return false;
  }

  // Generate a mock transaction ID
  private static generateTransactionId(): string {
    const timestamp = new Date().getTime();
    const randomPart = Math.random().toString(36).substring(2, 15);
    return `CARSTORE-${timestamp}-${randomPart}`.toUpperCase();
  }

  // Calculate total with tax
  static calculateTotal(subtotal: number, taxRate: number = 0.2): number {
    return subtotal * (1 + taxRate);
  }

  // Format currency
  static formatCurrency(amount: number, locale: string = 'fr-FR'): string {
    return new Intl.NumberFormat(locale, { 
      style: 'currency', 
      currency: 'EUR' 
    }).format(amount);
  }
}
