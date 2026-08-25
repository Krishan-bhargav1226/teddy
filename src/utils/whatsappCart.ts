import type { CartItem } from '../types';
import { formatPrice } from './formatters';
import { WHATSAPP_PHONE_NUMBER } from './whatsapp';

/**
 * Generate a WhatsApp URL for an entire cart order.
 * Includes each item with hidden internal IDs, total price, and customer details.
 */
export const generateWhatsAppCartUrl = (
  payload: {
    items: CartItem[];
    customerName: string;
    customerPhone: string;
    address: { street: string; city: string; state: string; pincode: string };
    deliveryPreference?: string;
    giftMessage?: string;
    isGiftWrapped?: boolean;
  },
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
  } = payload;

  const itemLines = items.map((item) => {
    const name = item.product.name;
    const variantId = item.selectedVariant ? item.selectedVariant.id : item.product.id;
    const qty = item.quantity;
    const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
    const total = price * qty;
    return `🔹 *${name}* (${variantId}) x${qty} — ${formatPrice(total)}`;
  });

  const grandTotal =
    items.reduce((sum, item) => {
      const price = item.selectedVariant ? item.selectedVariant.price : item.product.price;
      return sum + price * item.quantity;
    }, 0) + (isGiftWrapped ? 99 : 0);

  const messageLines = [
    `🎁 *GIFTS AND GREETINGS (DELHI, INDIA)*`,
    `🧸 *ORDER SUMMARY*`,
    `----------------------------------------`,
    ...itemLines,
    `----------------------------------------`,
    `💰 *Grand Total*: ${formatPrice(grandTotal)}`,
    `----------------------------------------`,
    `👤 *Customer Name*: ${customerName}`,
    `📞 *WhatsApp / Phone*: ${customerPhone}`,
    `📍 *Delivery Address*: ${address.street}, ${address.city}, ${address.state} - ${address.pincode}`,
    deliveryPreference ? `🚚 *Delivery Preference*: ${deliveryPreference}` : '',
    giftMessage ? `💌 *Greeting Card Note*: ${giftMessage}` : '',
    isGiftWrapped ? `🎁 *Gift Ribbon Packaging*: Yes` : '',
    `----------------------------------------`,
    `Please confirm order availability and send payment UPI / QR link for dispatch!`
  ].filter(Boolean);

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(messageLines.join('\n'))}`;
};

/** Open the generated WhatsApp cart URL in a new tab */
export const openWhatsAppCart = (payload: {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  address: { street: string; city: string; state: string; pincode: string };
  deliveryPreference?: string;
  giftMessage?: string;
  isGiftWrapped?: boolean;
}) => {
  const url = generateWhatsAppCartUrl(payload);
  window.open(url, '_blank', 'noopener,noreferrer');
};
