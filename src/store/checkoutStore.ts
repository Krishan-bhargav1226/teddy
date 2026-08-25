import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Address, Courier, PaymentMethodType, Order, CartItem } from '../types';
import { checkServiceability, MOCK_COURIERS } from '../data/serviceability';

interface CheckoutState {
  currentStep: number; // 1: Form & Options, 2: Processing, 3: Confirmed
  shippingAddress: Address | null;
  serviceabilityChecked: boolean;
  serviceabilityPassed: boolean;
  selectedCourier: Courier;
  paymentMethod: PaymentMethodType;
  lastPlacedOrder: Order | null;
  restrictedPinCodeDemo: boolean;

  // Actions
  setStep: (step: number) => void;
  setShippingAddress: (address: Address) => void;
  setSelectedCourier: (courier: Courier) => void;
  setPaymentMethod: (method: PaymentMethodType) => void;
  setRestrictedPinCodeDemo: (restricted: boolean) => void;
  setLastPlacedOrder: (order: Order) => void;
  placeOrder: (
    cartItems: CartItem[],
    subtotal: number,
    discount: number,
    giftWrapFee: number,
    isGiftWrapped: boolean,
    giftMessage?: string
  ) => Order;
  resetCheckout: () => void;
}

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      shippingAddress: null,
      serviceabilityChecked: false,
      serviceabilityPassed: true,
      selectedCourier: MOCK_COURIERS[0],
      paymentMethod: 'upi',
      lastPlacedOrder: null,
      restrictedPinCodeDemo: false,

      setStep: (step) => set({ currentStep: step }),

      setShippingAddress: (address) => {
        const passed = checkServiceability(address);
        set({
          shippingAddress: address,
          serviceabilityChecked: true,
          serviceabilityPassed: passed,
        });
      },

      setSelectedCourier: (courier) => set({ selectedCourier: courier }),

      setPaymentMethod: (method) => set({ paymentMethod: method }),

      setRestrictedPinCodeDemo: (restricted) => set({ restrictedPinCodeDemo: restricted }),

      setLastPlacedOrder: (order) => set({ lastPlacedOrder: order }),

      placeOrder: (cartItems, subtotal, discount, giftWrapFee, isGiftWrapped, giftMessage) => {
        const { shippingAddress, selectedCourier, paymentMethod } = get();
        const courier = selectedCourier || MOCK_COURIERS[0];
        const courierFee = courier.price;
        const grandTotal = Math.max(0, subtotal - discount + giftWrapFee + courierFee);

        const randomNum = Math.floor(100000 + Math.random() * 900000);
        const newOrder: Order = {
          id: `ORD-2026-${randomNum}`,
          createdAt: new Date().toISOString(),
          items: [...cartItems],
          shippingAddress: shippingAddress || {
            fullName: 'Valued Customer',
            phone: '+91 9876543210',
            email: 'customer@example.com',
            street: 'Chandni Chowk, Sadar Bazar',
            city: 'Delhi',
            state: 'Delhi',
            pincode: '110006',
            addressType: 'home',
          },
          selectedCourier: courier,
          paymentMethod,
          paymentStatus: paymentMethod === 'cod' ? 'Pending' : 'Paid',
          subtotal,
          discount,
          giftWrapFee,
          courierFee,
          total: grandTotal,
          isGiftWrapped,
          giftMessage,
          trackingNumber: `AWB${Math.floor(1000000000 + Math.random() * 9000000000)}`,
          estimatedDelivery: courier.estimatedDays,
          status: 'Order Placed',
        };

        set({ lastPlacedOrder: newOrder, currentStep: 3 });
        return newOrder;
      },

      resetCheckout: () =>
        set({
          currentStep: 1,
          shippingAddress: null,
          serviceabilityChecked: false,
          serviceabilityPassed: true,
          selectedCourier: MOCK_COURIERS[0],
          paymentMethod: 'upi',
          restrictedPinCodeDemo: false,
        }),
    }),
    {
      name: 'gift-greetings-checkout-storage',
      partialize: (state) => ({
        lastPlacedOrder: state.lastPlacedOrder,
        shippingAddress: state.shippingAddress,
        selectedCourier: state.selectedCourier,
        paymentMethod: state.paymentMethod,
      }),
    }
  )
);
