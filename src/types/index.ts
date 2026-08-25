export type Category = 
  | '1-feet-bears' 
  | '2-feet-bears' 
  | '3-feet-bears' 
  | '4-feet-bears' 
  | 'feet-bears' 
  | 'couple-offers' 
  | 'romantic-hearts' 
  | 'themed-costume' 
  | 'vintage-knits'
  | 'flowers-chocolates'
  | 'greeting-cards'
  | 'personalized-gifts';

export interface ProductVariant {
  id: string; // Unique internal variant ID e.g. TEDDY-101-3FT
  sku: string;
  name: string;
  sizeFeet?: string;
  price: number;
  originalPrice?: number;
  stock?: number;
}

export interface ProductReview {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Product {
  id: string; // Unique internal product ID e.g. TEDDY-101
  sku: string;
  name: string;
  slug: string;
  category: Category;
  color: string;
  sizeText: string;
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  shortDescription: string;
  rating: number;
  reviewCount: number;
  isBestseller?: boolean;
  isNew?: boolean;
  isCoupleOffer?: boolean;
  isPersonalized?: boolean;
  tags: string[];
  variants?: ProductVariant[];
  reviews: ProductReview[];
  details: string[];
}

// Simple & clean input interface for easy editing with minimal knowledge
export interface ProductInput {
  id: string;
  name: string;
  category: Category;
  color: string;
  sizeText: string;
  price: number;
  originalPrice?: number;
  image?: string;
  images?: string[];
  description: string;
  shortDescription?: string;
  slug?: string;
  sku?: string;
  rating?: number;
  reviewCount?: number;
  isBestseller?: boolean;
  isNew?: boolean;
  isCoupleOffer?: boolean;
  isPersonalized?: boolean;
  tags?: string[];
  variants?: ProductVariant[];
  reviews?: ProductReview[];
  details?: string[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
  giftMessage?: string;
}

export interface Address {
  fullName: string;
  phone: string;
  email: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  pincode: string;
  addressType: 'home' | 'work' | 'other';
  isGiftRecipient?: boolean;
  recipientMessage?: string;
}

export interface Courier {
  id: string;
  name: string;
  logo: string;
  estimatedDays: string;
  price: number;
  badge?: string;
  rating: number;
}

export type PaymentMethodType = 'card' | 'upi' | 'netbanking' | 'cod' | 'whatsapp';

export interface Order {
  id: string;
  createdAt: string;
  items: CartItem[];
  shippingAddress: Address;
  selectedCourier: Courier;
  paymentMethod: PaymentMethodType;
  paymentStatus: 'Paid' | 'Pending';
  subtotal: number;
  discount: number;
  giftWrapFee: number;
  courierFee: number;
  total: number;
  giftMessage?: string;
  isGiftWrapped: boolean;
  trackingNumber: string;
  estimatedDelivery: string;
  status: 'Order Placed' | 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  flatDiscount?: number;
  freeShipping?: boolean;
  minSpend?: number;
  description: string;
}
