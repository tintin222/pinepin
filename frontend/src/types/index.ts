// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  category: ProductCategory;
  price: number;
  currency: 'USD';
  cryptoPrices: CryptoPrice[];
  image: string;
  brand?: string;
  denomination?: number; // For gift cards and e-pins
  regions: string[]; // Available regions
  inStock: boolean;
  featured?: boolean;
  tags?: string[];
}

export interface CryptoPrice {
  currency: CryptoCurrency;
  amount: number;
  symbol: string;
}

export type CryptoCurrency = 'BTC' | 'ETH' | 'USDT' | 'USDC' | 'LTC' | 'BCH';

export type ProductCategory =
  | 'gift-cards'
  | 'mobile-refills'
  | 'gaming'
  | 'entertainment'
  | 'subscriptions'
  | 'utilities';

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
  selectedCrypto?: CryptoCurrency;
}

export interface Cart {
  items: CartItem[];
  total: number;
  cryptoTotal?: {
    currency: CryptoCurrency;
    amount: number;
  };
}

// Order Types
export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  total: number;
  paymentMethod: CryptoCurrency;
  paymentAddress: string;
  paymentAmount: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
  email: string;
  pins?: PinCode[];
}

export type OrderStatus =
  | 'pending'
  | 'awaiting_payment'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'refunded';

export interface PinCode {
  productId: string;
  code: string;
  expiryDate?: string;
  instructions?: string;
}

// User Types
export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  orders: Order[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// Payment Types
export interface PaymentRequest {
  orderId: string;
  cryptoCurrency: CryptoCurrency;
  amount: number;
}

export interface PaymentResponse {
  address: string;
  amount: number;
  currency: CryptoCurrency;
  qrCode: string;
  expiresAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
