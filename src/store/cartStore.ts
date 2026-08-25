import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, ProductVariant, CartItem, Coupon } from '../types';
import { validateCoupon } from '../data/coupons';

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  appliedCoupon: Coupon | null;
  couponError: string | null;
  isGiftWrapped: boolean;
  giftMessage: string;
  
  // Actions
  addItem: (product: Product, selectedVariant?: ProductVariant, quantity?: number, giftMessage?: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  setDrawerOpen: (open: boolean) => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  setGiftWrap: (wrapped: boolean) => void;
  setGiftMessage: (message: string) => void;

  // Computed helpers
  getSubtotal: () => number;
  getDiscount: () => number;
  getGiftWrapFee: () => number;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      appliedCoupon: null,
      couponError: null,
      isGiftWrapped: false,
      giftMessage: '',

      addItem: (product, selectedVariant, quantity = 1, giftMessage = '') => {
        const variantId = selectedVariant ? selectedVariant.id : 'default';
        const itemId = `${product.id}-${variantId}`;

        const currentItems = get().items;
        const existingIndex = currentItems.findIndex(i => i.id === itemId);

        let newItems: CartItem[];
        if (existingIndex > -1) {
          newItems = [...currentItems];
          newItems[existingIndex].quantity += quantity;
          if (giftMessage) {
            newItems[existingIndex].giftMessage = giftMessage;
          }
        } else {
          newItems = [
            ...currentItems,
            {
              id: itemId,
              product,
              selectedVariant,
              quantity,
              giftMessage,
            }
          ];
        }

        set({ items: newItems, isDrawerOpen: true });
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter(i => i.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(itemId);
          return;
        }
        set({
          items: get().items.map(i => i.id === itemId ? { ...i, quantity } : i)
        });
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null, couponError: null, isGiftWrapped: false, giftMessage: '' });
      },

      setDrawerOpen: (open) => set({ isDrawerOpen: open }),

      applyCoupon: (code) => {
        const subtotal = get().getSubtotal();
        const res = validateCoupon(code, subtotal);
        if (res.valid && res.coupon) {
          set({ appliedCoupon: res.coupon, couponError: null });
          return true;
        } else {
          set({ couponError: res.error || 'Invalid code' });
          return false;
        }
      },

      removeCoupon: () => set({ appliedCoupon: null, couponError: null }),

      setGiftWrap: (wrapped) => set({ isGiftWrapped: wrapped }),

      setGiftMessage: (message) => set({ giftMessage: message }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => {
          const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
          return sum + (price * item.quantity);
        }, 0);
      },

      getDiscount: () => {
        const subtotal = get().getSubtotal();
        const coupon = get().appliedCoupon;
        if (!coupon) return 0;

        if (coupon.discountPercent) {
          return (subtotal * coupon.discountPercent) / 100;
        }
        if (coupon.flatDiscount) {
          return Math.min(coupon.flatDiscount, subtotal);
        }
        return 0;
      },

      getGiftWrapFee: () => {
        return get().isGiftWrapped ? 99 : 0;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscount();
        const giftWrap = get().getGiftWrapFee();
        return Math.max(0, subtotal - discount + giftWrap);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      }
    }),
    {
      name: 'gift-greetings-cart-storage',
      partialize: (state) => ({
        items: state.items,
        appliedCoupon: state.appliedCoupon,
        isGiftWrapped: state.isGiftWrapped,
        giftMessage: state.giftMessage,
      }),
    }
  )
);
