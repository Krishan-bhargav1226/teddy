import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, Gift, ArrowRight, Tag, Sparkles } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatters';
import { Button } from '../components/Button';

export const Cart: React.FC = () => {
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const {
    items,
    removeItem,
    updateQuantity,
    clearCart,
    getSubtotal,
    getDiscount,
    getGiftWrapFee,
    getTotal,
    appliedCoupon,
    couponError,
    applyCoupon,
    removeCoupon,
    isGiftWrapped,
    setGiftWrap,
    giftMessage,
    setGiftMessage,
  } = useCartStore();

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const giftWrapFee = getGiftWrapFee();
  const total = getTotal();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20 px-4 space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-blush-100 text-honey-600 flex items-center justify-center mx-auto shadow-inner">
          <Gift className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-heading font-bold text-chocolate-900">Your Shopping Cart is Empty</h1>
        <p className="text-xs sm:text-sm text-chocolate-600 leading-relaxed">
          Looks like you haven't added any teddy bears, chocolates, or gift boxes to your cart yet.
        </p>
        <Button
          variant="gold"
          size="lg"
          onClick={() => navigate('/shop')}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="shadow-gold-glow"
        >
          Explore Gifting Catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="flex items-center justify-between border-b border-blush-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-chocolate-900">
            Shopping Cart
          </h1>
          <p className="text-xs text-chocolate-600 mt-0.5">
            Review your gift items before proceeding to checkout.
          </p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs font-semibold text-rose-600 hover:text-rose-800 underline flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left Column: Cart Items Table / List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="space-y-4">
            {items.map((item) => {
              const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
              const lineTotal = unitPrice * item.quantity;

              return (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-white rounded-3xl border border-blush-200 shadow-soft"
                >
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-2xl bg-cream-100 shrink-0"
                    />
                    <div className="space-y-1 min-w-0">
                      <Link
                        to={`/product/${item.product.slug}`}
                        className="font-heading font-semibold text-sm sm:text-base text-chocolate-900 hover:text-honey-600 truncate block"
                      >
                        {item.product.name}
                      </Link>
                      {item.selectedVariant && (
                        <span className="text-xs font-medium text-honey-600 block">
                          Size/Variant: {item.selectedVariant.name}
                        </span>
                      )}
                      <span className="text-xs font-bold text-chocolate-900 block">
                        {formatPrice(unitPrice)} each
                      </span>
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-blush-100">
                    <div className="flex items-center border border-blush-200 rounded-xl bg-cream-50 overflow-hidden">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 py-1 text-chocolate-800 hover:bg-blush-100 font-bold"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-chocolate-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 py-1 text-chocolate-800 hover:bg-blush-100 font-bold"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-bold text-chocolate-900 block">
                        {formatPrice(lineTotal)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-rose-500 hover:text-rose-700 font-medium underline mt-0.5"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Gift Wrapping & Message Card Box */}
          <div className="p-6 bg-blush-50/80 rounded-3xl border border-blush-200 space-y-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isGiftWrapped}
                onChange={(e) => setGiftWrap(e.target.checked)}
                className="w-5 h-5 text-honey-500 rounded border-blush-300 focus:ring-honey-400 mt-0.5"
              />
              <div>
                <span className="font-heading font-bold text-chocolate-900 text-sm block">
                  Add Boutique Gift Packaging & Wax Ribbon (+{formatPrice(4.99)})
                </span>
                <p className="text-xs text-chocolate-600 mt-0.5">
                  Includes premium satin box, luxury rose tissue paper, and custom wax-sealed message card.
                </p>
              </div>
            </label>

            {isGiftWrapped && (
              <div className="pt-2">
                <label className="block text-xs font-semibold text-chocolate-900 mb-1">
                  Recipient Greeting Message:
                </label>
                <textarea
                  placeholder="Write your custom note here..."
                  rows={3}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  className="w-full text-xs p-3 rounded-2xl border border-blush-200 bg-white text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 focus:ring-honey-400"
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary & Checkout CTA */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-blush-200 shadow-soft space-y-6">
          <h3 className="text-lg font-heading font-bold text-chocolate-900 border-b border-blush-100 pb-3">
            Order Summary
          </h3>

          {/* Promo Code Form */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-chocolate-800 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-honey-600" />
              <span>Promo Code</span>
            </label>

            {/* Prominent GIFT10 Suggestion Card */}
            {!appliedCoupon && (
              <button
                type="button"
                onClick={() => applyCoupon('GIFT10')}
                className="w-full p-2.5 bg-gradient-to-r from-amber-400 to-gold-400 hover:from-amber-500 hover:to-gold-500 rounded-2xl text-chocolate-950 flex items-center justify-between text-xs font-bold shadow-sm transition-all cursor-pointer border border-gold-300"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-chocolate-950" />
                  <span>Use Recommended: <strong className="font-mono underline">GIFT10</strong> (10% OFF)</span>
                </div>
                <span className="bg-chocolate-950 text-gold-300 text-[10px] px-2 py-0.5 rounded-lg">Apply 1-Tap</span>
              </button>
            )}

            {appliedCoupon ? (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-emerald-900 block">{appliedCoupon.code}</span>
                  <span className="text-emerald-700 text-[11px]">{appliedCoupon.description}</span>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs text-emerald-800 font-bold underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Code (e.g. GIFT10)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 uppercase focus:outline-none focus:ring-1 focus:ring-honey-400"
                />
                <Button type="submit" variant="dark" size="sm">
                  Apply
                </Button>
              </form>
            )}
            {couponError && (
              <p className="text-xs text-rose-600 font-medium">{couponError}</p>
            )}
          </div>

          {/* Pricing Breakdown */}
          <div className="space-y-3 text-xs text-chocolate-700 pt-2 border-t border-blush-100">
            <div className="flex justify-between">
              <span>Items Subtotal</span>
              <span className="font-bold text-chocolate-900">{formatPrice(subtotal)}</span>
            </div>

            {discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-medium">
                <span>Coupon Discount</span>
                <span>-{formatPrice(discount)}</span>
              </div>
            )}

            {isGiftWrapped && (
              <div className="flex justify-between">
                <span>Gift Packaging</span>
                <span className="font-bold text-chocolate-900">{formatPrice(giftWrapFee)}</span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Courier Delivery</span>
              <span className="text-chocolate-500 italic">Calculated at Checkout</span>
            </div>

            <div className="flex justify-between text-base font-bold text-chocolate-900 pt-3 border-t border-blush-200">
              <span>Estimated Total</span>
              <span className="text-honey-600 font-heading text-xl">{formatPrice(total)}</span>
            </div>
          </div>

          <Button
            variant="gold"
            size="lg"
            onClick={() => navigate('/checkout')}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full shadow-gold-glow"
          >
            Proceed to Checkout
          </Button>

          <p className="text-[11px] text-center text-chocolate-500 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            <span>Multi-step delivery & courier selection next</span>
          </p>
        </div>

      </div>
    </div>
  );
};
