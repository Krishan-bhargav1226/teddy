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
}

export const generateWhatsAppCheckoutUrl = (
  payload: WhatsAppCheckoutPayload,
  phoneNumber: string = WHATSAPP_PHONE_NUMBER
): string => {
  const { product, variant, quantity, customerName, customerPhone, address, deliveryPreference, giftMessage, isGiftWrapped } = payload;
  const selectedVariant = variant || (product.variants ? product.variants[0] : undefined);
  const productId = selectedVariant ? selectedVariant.id : product.id;
  const price = selectedVariant ? selectedVariant.price : product.price;
  const sizeName = selectedVariant ? selectedVariant.name : product.sizeText;
  const grandTotal = price * quantity + (isGiftWrapped ? 99 : 0);

  const messageLines = [
    `🎁 *GIFTS AND GREETINGS (DELHI, INDIA)*`,
    `🧸 *NEW TEDDY BEAR ORDER*`,
    `----------------------------------------`,
    `🆔 *Internal Product ID*: \`${productId}\``,
    `🧸 *Model*: *${product.name}*`,
    `📏 *Size / Style*: *${sizeName}*`,
    `🎨 *Color*: ${product.color}`,
    `🔢 *Quantity*: ${quantity}`,
    `💰 *Price*: *${formatPrice(grandTotal)}*`,
    product.isCoupleOffer ? `💖 *Special Offer*: FREE Premium Heart Pillow Included!` : '',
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

export const openWhatsAppCheckout = (payload: WhatsAppCheckoutPayload) => {
  const url = generateWhatsAppCheckoutUrl(payload);
  window.open(url, '_blank', 'noopener,noreferrer');
};

export const openWhatsAppOrder = (
  product: Product,
  variant?: ProductVariant,
  quantity: number = 1,
  userNote?: string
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
    giftMessage: userNote
  });
};
