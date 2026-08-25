import type { Coupon } from '../types';

export const VALID_COUPONS: Record<string, Coupon> = {
  'GIFT10': {
    code: 'GIFT10',
    discountPercent: 10,
    description: '10% off your entire order',
  },
  'WELCOME15': {
    code: 'WELCOME15',
    discountPercent: 15,
    description: '15% off first order for new members',
  },
  'FREESHIP': {
    code: 'FREESHIP',
    freeShipping: true,
    description: 'Free courier shipping upgrade',
  },
  'LOVE20': {
    code: 'LOVE20',
    flatDiscount: 20,
    minSpend: 60,
    description: '$20 off orders over $60',
  }
};

export const validateCoupon = (code: string, subtotal: number): { valid: boolean; coupon?: Coupon; error?: string } => {
  const normalized = code.trim().toUpperCase();
  const coupon = VALID_COUPONS[normalized];

  if (!coupon) {
    return { valid: false, error: 'Invalid coupon code. Try GIFT10 or WELCOME15' };
  }

  if (coupon.minSpend && subtotal < coupon.minSpend) {
    return { valid: false, error: `Code ${coupon.code} requires a minimum purchase of $${coupon.minSpend}` };
  }

  return { valid: true, coupon };
};
