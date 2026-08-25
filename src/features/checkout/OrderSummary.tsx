import React from 'react';
import { useCartStore } from '../../store/cartStore';
import { useCheckoutStore } from '../../store/checkoutStore';
import { formatPrice } from '../../utils/formatters';
import { ShoppingBag, Truck } from 'lucide-react';

export const OrderSummary: React.FC = () => {
  const { items, getSubtotal, getDiscount, getGiftWrapFee, isGiftWrapped, appliedCoupon } = useCartStore();
  const { selectedCourier } = useCheckoutStore();

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const giftWrapFee = getGiftWrapFee();
  const courierFee = selectedCourier ? selectedCourier.price : 0;
  const grandTotal = Math.max(0, subtotal - discount + giftWrapFee + courierFee);

  return (
    <div className="bg-white p-6 rounded-3xl border border-blush-200 shadow-soft space-y-6">
      <div className="flex items-center justify-between border-b border-blush-100 pb-3">
        <h3 className="font-heading font-bold text-chocolate-900 text-lg flex items-center gap-2">
          <ShoppingBag className="w-4 h-4 text-honey-600" />
          <span>Checkout Summary</span>
        </h3>
        <span className="text-xs font-semibold text-chocolate-500 bg-cream-200 px-2 py-0.5 rounded-full">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {/* Mini Items List */}
      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
        {items.map((item) => {
          const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
          return (
            <div key={item.id} className="flex gap-3 items-center text-xs">
              <img
                src={item.product.images[0]}
                alt={item.product.name}
                className="w-12 h-12 object-cover rounded-xl bg-cream-100 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-chocolate-900 truncate">{item.product.name}</h4>
                {item.selectedVariant && (
                  <span className="text-[10px] text-honey-600 block">{item.selectedVariant.name}</span>
                )}
                <span className="text-chocolate-500 text-[11px]">Qty: {item.quantity}</span>
              </div>
              <span className="font-bold text-chocolate-900 shrink-0">
                {formatPrice(unitPrice * item.quantity)}
              </span>
            </div>
          );
        })}
      </div>

      {/* Summary Cost Lines */}
      <div className="space-y-2 text-xs text-chocolate-700 pt-3 border-t border-blush-100">
        <div className="flex justify-between">
          <span>Items Subtotal</span>
          <span className="font-semibold text-chocolate-900">{formatPrice(subtotal)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-emerald-600 font-medium">
            <span>Coupon ({appliedCoupon?.code})</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}

        {isGiftWrapped && (
          <div className="flex justify-between">
            <span>Gift Packaging</span>
            <span className="font-semibold text-chocolate-900">{formatPrice(giftWrapFee)}</span>
          </div>
        )}

        {selectedCourier && (
          <div className="flex justify-between text-chocolate-800">
            <span className="flex items-center gap-1">
              <Truck className="w-3.5 h-3.5 text-honey-600" />
              <span>{selectedCourier.name}</span>
            </span>
            <span className="font-semibold text-chocolate-900">{formatPrice(courierFee)}</span>
          </div>
        )}

        <div className="flex justify-between text-base font-bold text-chocolate-900 pt-3 border-t border-blush-200">
          <span>Grand Total</span>
          <span className="text-honey-600 font-heading text-xl">{formatPrice(grandTotal)}</span>
        </div>
      </div>
    </div>
  );
};
