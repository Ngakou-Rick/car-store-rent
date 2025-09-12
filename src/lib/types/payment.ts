// Payment method types
export type PaymentMethod = 'credit-card' | 'paypal';

// Payment status types
export type PaymentStatus = 'pending' | 'success' | 'failed' | 'error';

// Payment details interface
export interface PaymentDetails {
  method: PaymentMethod;
  cardNumber?: string;
  expiryDate?: string;
  cvc?: string;
  email?: string;
}

// Order details interface
export interface OrderDetails {
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  total: number;
}

// Transaction interface
export interface Transaction {
  id: string;
  status: PaymentStatus;
  method: PaymentMethod;
  amount: number;
  date: Date;
  orderId: string;
}

// Payment error interface
export interface PaymentError {
  code: string;
  message: string;
}
