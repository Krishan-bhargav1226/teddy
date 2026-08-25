import type { Order, CartItem, Address, Courier, PaymentMethodType } from '../types';

export interface PaymentRequestPayload {
  items: CartItem[];
  shippingAddress: Address;
  selectedCourier: Courier;
  paymentMethod: PaymentMethodType;
  subtotal: number;
  discount: number;
  giftWrapFee: number;
  courierFee: number;
  total: number;
  giftMessage?: string;
  isGiftWrapped: boolean;
}

export interface PaymentResponse {
  success: boolean;
  orderId: string;
  order: Order;
  errorMessage?: string;
}

/**
 * SIMULATED PAYMENT GATEWAY PROCESSOR
 * 
 * TODO: For production, replace this mock function with your actual payment gateway initialization
 * (e.g. Razorpay Checkout SDK `new Razorpay(options)` or Stripe `stripe.confirmCardPayment`).
 */
export async function processPaymentGateway(payload: PaymentRequestPayload): Promise<PaymentResponse> {
  // Simulate 1.5 second front-end payment processing latency
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  const orderId = `ORD-2026-${randomDigits}`;
  const now = new Date().toISOString();

  const mockOrder: Order = {
    id: orderId,
    createdAt: now,
    items: payload.items,
    shippingAddress: payload.shippingAddress,
    selectedCourier: payload.selectedCourier,
    paymentMethod: payload.paymentMethod,
    paymentStatus: payload.paymentMethod === 'cod' ? 'Pending' : 'Paid',
    subtotal: payload.subtotal,
    discount: payload.discount,
    giftWrapFee: payload.giftWrapFee,
    courierFee: payload.courierFee,
    total: payload.total,
    giftMessage: payload.giftMessage,
    isGiftWrapped: payload.isGiftWrapped,
    trackingNumber: `AWB${Math.floor(1000000000 + Math.random() * 9000000000)}`,
    estimatedDelivery: payload.selectedCourier.estimatedDays,
    status: 'Order Placed',
  };

  return {
    success: true,
    orderId,
    order: mockOrder,
  };
}
