import type { Product, ProductVariant } from '../types';
import { formatPrice } from './formatters';

export const WHATSAPP_PHONE_NUMBER = '919368219005';

export interface WhatsAppCheckoutPayload {
  product: Product;
  variant?: ProductVariant;
  quantity: number;
  customerName: string;
  customerPhone: string;
  address: {
    street: string;
    city: string;
    state: string;
    pincode: string;
  };
  deliveryPreference?: string;
  giftMessage?: string;
  isGiftWrapped?: boolean;
  appliedCouponCode?: string;
  discountAmount?: number;
  orderId?: string;
}

export const generateWhatsAppCheckoutUrl = (
  payload: WhatsAppCheckoutPayload,
  phoneNumber: string = WHATSAPP_PHONE_NUMBER
): string => {
  const {
    product,
    variant,
    quantity,
    customerName,
    customerPhone,
    address,
    deliveryPreference,
    giftMessage,
    isGiftWrapped,
    appliedCouponCode,
    discountAmount = 0,
    orderId
  } = payload;

  const selectedVariant = variant || (product.variants ? product.variants[0] : undefined);
  const productId = selectedVariant ? selectedVariant.id : product.id;
  const unitPrice = selectedVariant ? selectedVariant.price : product.price;
  const sizeName = selectedVariant ? selectedVariant.name : product.sizeText;
  
  const subtotal = unitPrice * quantity;
  const giftWrapFee = isGiftWrapped ? 99 : 0;
  const finalTotal = Math.max(0, subtotal - discountAmount + giftWrapFee);
  const formattedOrderId = orderId || `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  const messageLines = [
    `✨ *GIFTS & GREETINGS (DELHI, INDIA)* 🧸`,
    `📍 *Sadar Bazar Delhi Wholesale & Boutique Hub*`,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `🛍️ *NEW TEDDY BEAR ORDER*`,
    `🆔 *Order Ref*: \`#${formattedOrderId}\``,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `📦 *ITEM DETAILS*:`,
    `• *Model*: ${product.name}`,
    `• *Item Code*: \`${productId}\``,
    `• *Size / Height*: ${sizeName}`,
    `• *Color*: ${product.color}`,
    `• *Quantity*: ${quantity} unit(s)`,
    `• *Unit Price*: ${formatPrice(unitPrice)}`,
    product.isCoupleOffer ? `• 💖 *Special Offer*: FREE Premium Heart Pillow Included!` : '',
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `💰 *BILLING SUMMARY*:`,
    `• Item Subtotal: ${formatPrice(subtotal)}`,
    appliedCouponCode ? `• 🏷️ Coupon Applied (\`${appliedCouponCode}\`): -${formatPrice(discountAmount)}` : '',
    isGiftWrapped ? `• 🎁 Boutique Satin Gift Wrap: +${formatPrice(99)}` : '',
    `⭐ *GRAND TOTAL PAYABLE*: *${formatPrice(finalTotal)}*`,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `👤 *CUSTOMER DELIVERY ADDRESS*:`,
    `• *Name*: ${customerName}`,
    `• *Mobile*: ${customerPhone}`,
    `• *Address*: ${address.street}, ${address.city}, ${address.state} - ${address.pincode}`,
    deliveryPreference ? `• 🚚 *Shipping Mode*: ${deliveryPreference}` : '',
    giftMessage ? `• 💌 *Greeting Card Note*: "${giftMessage}"` : '',
    isGiftWrapped ? `• 🎁 *Gift Wrapped*: Yes (Satin Ribbon & Sealed Box)` : '',
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `🙏 *Thank you for shopping with Gifts & Greetings Delhi!*`,
    `⚡ *Please confirm item availability and send payment UPI / QR code for fast dispatch.*`
  ].filter(Boolean);

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageLines.join('\n'))}`;
};

export const openWhatsAppCheckout = (payload: WhatsAppCheckoutPayload) => {
  const url = generateWhatsAppCheckoutUrl(payload);
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const openWhatsAppOrder = (
  product: Product,
  variant?: ProductVariant,
  quantity: number = 1,
  userNote?: string,
  appliedCouponCode?: string,
  discountAmount?: number
) => {
  openWhatsAppCheckout({
    product,
    variant,
    quantity,
    customerName: 'Valued Customer',
    customerPhone: '9368219005',
    address: {
      street: 'Sadar Bazar, Delhi-6',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110006'
    },
    giftMessage: userNote,
    appliedCouponCode,
    discountAmount
  });
};

