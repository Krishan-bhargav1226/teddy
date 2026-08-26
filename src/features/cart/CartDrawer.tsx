import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, Gift, ArrowRight, Tag, Check, Sparkles } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { formatPrice } from '../../utils/formatters';
import { Button } from '../../components/Button';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const {
    items,
    isDrawerOpen,
    setDrawerOpen,
    removeItem,
    updateQuantity,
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
    setGiftMessage
  } = useCartStore();

  if (!isDrawerOpen) return null;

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

  const handleCheckout = () => {
    setDrawerOpen(false);
    navigate('/checkout');
  };

  const handleViewFullCart = () => {
    setDrawerOpen(false);
    navigate('/cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-chocolate-950/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={() => setDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-cream-50 shadow-2xl border-l border-blush-200 flex flex-col justify-between animate-slide-up">

          {/* Header */}
          <div className="p-6 border-b border-blush-200 flex items-center justify-between bg-white/60">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-blush-100 text-honey-600">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-heading font-bold text-chocolate-900">Your Cart</h2>
              <span className="text-xs font-semibold text-chocolate-500 bg-cream-200 px-2 py-0.5 rounded-full">
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <button
              onClick={() => setDrawerOpen(false)}
              className="p-2 rounded-xl text-chocolate-500 hover:text-chocolate-900 hover:bg-blush-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-blush-100 text-blush-500 flex items-center justify-center mx-auto">
                  <Gift className="w-8 h-8" />
                </div>
                <h3 className="text-base font-heading font-semibold text-chocolate-900">Your cart is currently empty</h3>
                <p className="text-xs text-chocolate-600 max-w-xs mx-auto">
                  Discover our cuddly teddy bears, artisanal chocolates, and personalized gifts to fill your basket.
                </p>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    setDrawerOpen(false);
                    navigate('/shop');
                  }}
                  className="mt-2"
                >
                  Explore Catalog
                </Button>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {items.map((item) => {
                    const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
                    return (
                      <div key={item.id} className="flex gap-4 p-3 bg-white rounded-2xl border border-blush-100 shadow-sm relative">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-20 h-20 object-cover rounded-xl shrink-0 bg-cream-100"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start pr-6">
                              <h4 className="text-xs font-semibold text-chocolate-900 truncate">
                                {item.product.name}
                              </h4>
                            </div>
                            {item.selectedVariant && (
                              <span className="text-[11px] font-medium text-honey-600 block mt-0.5">
                                Variant: {item.selectedVariant.name}
                              </span>
                            )}
                            <div className="text-xs font-bold text-chocolate-900 mt-1">
                              {formatPrice(unitPrice)}
                            </div>
                          </div>

                          {/* Quantity Controls & Remove */}
                          <div className="flex items-center justify-between mt-2 pt-1">
                            <div className="flex items-center border border-blush-200 rounded-xl bg-cream-50 overflow-hidden">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="p-1 hover:bg-blush-100 text-chocolate-700 transition-colors"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-chocolate-900">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="p-1 hover:bg-blush-100 text-chocolate-700 transition-colors"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 transition-colors"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Gift Wrap & Note Section */}
                <div className="p-4 bg-blush-50 rounded-2xl border border-blush-200/60 space-y-3">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isGiftWrapped}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="w-4 h-4 text-honey-500 rounded border-blush-300 focus:ring-honey-400"
                    />
                    <div className="flex-1 text-xs">
                      <span className="font-semibold text-chocolate-900">Add Premium Gift Packaging (+{formatPrice(99)})</span>
                      <p className="text-[11px] text-chocolate-600">Velvet ribbon wrapping + wax seal gift card</p>
                    </div>
                  </label>

                  {isGiftWrapped && (
                    <textarea
                      placeholder="Write your gift message for the recipient..."
                      rows={2}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      className="w-full text-xs p-2.5 rounded-xl border border-blush-200 bg-white text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-1 focus:ring-honey-400"
                    />
                  )}
                </div>

                {/* Promo Code Input */}
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-chocolate-800 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-honey-600" />
                    <span>Have a Promo Code?</span>
                  </span>

                  {!appliedCoupon && (
                    <button
                      type="button"
                      onClick={() => applyCoupon('GIFT10')}
                      className="w-full p-2 bg-gradient-to-r from-amber-400 to-gold-400 hover:from-amber-500 hover:to-gold-500 rounded-xl text-chocolate-950 flex items-center justify-between text-xs font-bold shadow-sm transition-all cursor-pointer border border-gold-300"
                    >
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-chocolate-950" />
                        <span>Tap to Apply <strong className="font-mono underline">GIFT10</strong> (10% OFF)</span>
                      </div>
                      <span className="bg-chocolate-950 text-gold-300 text-[10px] px-2 py-0.5 rounded-md">Apply</span>
                    </button>
                  )}

                  {appliedCoupon ? (
                    <div className="flex items-center justify-between p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs">
                      <div className="flex items-center gap-2 text-emerald-800">
                        <Check className="w-4 h-4" />
                        <span className="font-semibold">{appliedCoupon.code}</span>
                        <span>({appliedCoupon.description})</span>
                      </div>
                      <button
                        onClick={removeCoupon}
                        className="text-emerald-700 hover:text-emerald-900 font-bold underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-0.5">
                      <input
                        type="text"
                        placeholder="e.g. GIFT10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-xs rounded-xl bg-white border border-blush-200 text-chocolate-900 uppercase placeholder:normal-case focus:outline-none focus:ring-1 focus:ring-honey-400"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 text-xs font-semibold bg-chocolate-900 text-cream-50 rounded-xl hover:bg-chocolate-800 transition-colors"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                  {couponError && (
                    <p className="text-[11px] text-rose-600 mt-1 font-medium">{couponError}</p>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Footer Summary & Actions */}
          {items.length > 0 && (
            <div className="p-6 border-t border-blush-200 bg-white space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-chocolate-700">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount</span>
                    <span>-{formatPrice(discount)}</span>
                  </div>
                )}
                {isGiftWrapped && (
                  <div className="flex justify-between text-chocolate-700">
                    <span>Gift Packaging</span>
                    <span>{formatPrice(giftWrapFee)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base font-bold text-chocolate-900 pt-2 border-t border-blush-100">
                  <span>Estimated Total</span>
                  <span className="text-honey-600 font-heading">{formatPrice(total)}</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <Button
                  variant="gold"
                  size="lg"
                  className="w-full shadow-gold-glow"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-chocolate-700 text-xs"
                  onClick={handleViewFullCart}
                >
                  View Full Cart Details
                </Button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
