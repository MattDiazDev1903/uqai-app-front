export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  timestamp: string;
}

export interface ApiError {
  status: number;
  error: string;
  message: string;
  timestamp: string;
  details: string[];
}

export interface Customer {
  id: number;
  name: string;
  identityDocument: string;
}

export interface Account {
  id: number;
  accountNumber: string;
  balance: number;
  customerId: number;
}

export interface Merchant {
  id: number;
  name: string;
}

export interface Payment {
  id: number;
  accountId: number;
  merchantId: number;
  merchantName: string;
  amount: number;
  createdAt: string;
}

export interface CreatePaymentRequest {
  accountId: number;
  merchantId: number;
  amount: number;
}

export interface Refund {
  id: number;
  paymentId: number;
  amount: number;
  createdAt: string;
}

export interface CreateRefundRequest {
  paymentId: number;
  amount: number;
}

export type MovementType = 'PAGO' | 'DEVOLUCION';

export interface Movement {
  id: number;
  accountId: number;
  type: MovementType;
  amount: number;
  createdAt: string;
}
