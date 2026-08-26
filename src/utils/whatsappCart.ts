import type { CartItem } from '../types';
import { formatPrice } from './formatters';
import { WHATSAPP_PHONE_NUMBER } from './whatsapp';

export interface WhatsAppCartPayload {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  address: { street: string; city: string; state: string; pincode: string };
  deliveryPreference?: string;
  giftMessage?: string;
  isGiftWrapped?: boolean;
  appliedCouponCode?: string;
  discountAmount?: number;
  orderId?: string;
}

/**
 * Generate a WhatsApp URL for an entire cart order.
 * Includes each item with hidden internal IDs, total price, and customer details.
 */
export const generateWhatsAppCartUrl = (
  payload: WhatsAppCartPayload,
  phoneNumber: string = WHATSAPP_PHONE_NUMBER
): string => {
  const {
    items,
    customerName,
    customerPhone,
    address,
    deliveryPreference,
    giftMessage,
    isGiftWrapped,
    appliedCouponCode,
    discountAmount = 0,
    orderId,
  } = payload;

  const itemLines = items.map((item, index) => {
    const name = item.product.name;
    const variantId = item.selectedVariant ? item.selectedVariant.id : item.product.id;
    const sizeName = item.selectedVariant ? item.selectedVariant.name : item.product.sizeText;
    const qty = item.quantity;
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    const total = price * qty;
    return `${index + 1}️⃣ *${name}*\n   • Size: ${sizeName} (ID: \`${variantId}\`)\n   • Qty: ${qty} x ${formatPrice(price)} = *${formatPrice(total)}*`;
  });

  const subtotal = items.reduce((sum, item) => {
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    return sum + price * item.quantity;
  }, 0);

  const giftWrapFee = isGiftWrapped ? 99 : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + giftWrapFee);
  const formattedOrderId = orderId || `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  const messageLines = [
    `✨ *GIFTS & GREETINGS (DELHI, INDIA)* 🧸`,
    `📍 *Sadar Bazar Delhi Wholesale & Boutique Hub*`,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `🛍️ *MULTI-ITEM CART ORDER RECEIPT*`,
    `🆔 *Order Ref*: \`#${formattedOrderId}\``,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `📦 *PURCHASED GIFT ITEMS* (${items.length}):`,
    ...itemLines,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `💰 *BILLING SUMMARY*:`,
    `• Items Subtotal: ${formatPrice(subtotal)}`,
    appliedCouponCode ? `• 🏷️ Coupon Applied (\`${appliedCouponCode}\`): -${formatPrice(discountAmount)}` : '',
    isGiftWrapped ? `• 🎁 Boutique Satin Gift Wrap: +${formatPrice(99)}` : '',
    `⭐ *GRAND TOTAL PAYABLE*: *${formatPrice(grandTotal)}*`,
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `👤 *CUSTOMER DELIVERY DETAILS*:`,
    `• *Name*: ${customerName}`,
    `• *Mobile*: ${customerPhone}`,
    `• *Address*: ${address.street}, ${address.city}, ${address.state} - ${address.pincode}`,
    deliveryPreference ? `• 🚚 *Delivery Option*: ${deliveryPreference}` : '',
    giftMessage ? `• 💌 *Greeting Card Note*: "${giftMessage}"` : '',
    isGiftWrapped ? `• 🎁 *Gift Wrapped*: Yes (Satin Ribbon & Sealed Box)` : '',
    `━━━━━━━━━━━━━━━━━━━━━━━`,
    `🙏 *Thank you for choosing Gifts & Greetings Delhi!*`,
    `⚡ *Please confirm item availability & send payment UPI / QR link for instant dispatch.*`
  ].filter(Boolean);

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageLines.join('\n'))}`;
};

/** Open the generated WhatsApp cart URL in a new tab */
export const openWhatsAppCart = (payload: WhatsAppCartPayload) => {
  const url = generateWhatsAppCartUrl(payload);
  window.open(url, '_blank', 'noopener,noreferrer');
};

