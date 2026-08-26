import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCartStore } from '../store/cartStore';
import { useCheckoutStore } from '../store/checkoutStore';
import { CourierSelector } from '../components/CourierSelector';
import { openWhatsAppCart } from '../utils/whatsappCart';
import { formatPrice } from '../utils/formatters';
import { Button } from '../components/Button';
import { MOCK_COURIERS } from '../data/serviceability';
import type { Order, Courier } from '../types';

import {
  ShoppingBag,
  MapPin,
  Phone,
  User,
  Gift,
  ArrowLeft,
  MessageCircle,
  ShieldCheck
} from 'lucide-react';

const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  phone: z
    .string()
    .min(10, 'Valid 10-digit phone number is required')
    .regex(/^[0-9+\s-]{10,15}$/, 'Invalid phone number'),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  street: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().min(6, '6-digit PIN code required').max(6, '6-digit PIN code required'),
  giftMessage: z.string().optional(),
  isGiftWrapped: z.boolean().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export const Checkout: React.FC = () => {
  const navigate = useNavigate();
  const { items, getSubtotal, getDiscount, getItemCount, clearCart, appliedCoupon } = useCartStore();
  const { selectedCourier, setSelectedCourier, setLastPlacedOrder } = useCheckoutStore();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      street: '',
      city: 'Delhi',
      state: 'Delhi',
      pincode: '110006',
      giftMessage: '',
      isGiftWrapped: false,
    },
  });

  const isWrapped = Boolean(watch('isGiftWrapped'));

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-blush-100 flex items-center justify-center text-3xl shadow-inner">
          🧸
        </div>
        <h2 className="text-2xl font-heading font-bold text-chocolate-900">Your Cart is Empty</h2>
        <p className="text-xs text-chocolate-600">
          Browse our teddy bear collection and add items to your cart to proceed with checkout.
        </p>
        <Link to="/shop">
          <Button variant="gold" size="md" leftIcon={<ShoppingBag className="w-4 h-4 text-chocolate-900" />}>
            Browse Shop Catalog
          </Button>
        </Link>
      </div>
    );
  }

  const subtotal = getSubtotal();
  const discount = getDiscount();
  const giftWrapFee = isWrapped ? 99 : 0;
  const activeCourier = selectedCourier || MOCK_COURIERS[0];
  const courierFee = activeCourier.price;
  const grandTotal = Math.max(0, subtotal - discount + giftWrapFee + courierFee);

  const handleFormSubmit = (data: CheckoutFormData) => {
    setIsSubmitting(true);

    const address = {
      fullName: data.fullName,
      phone: data.phone,
      email: data.email || '',
      street: data.street,
      city: data.city,
      state: data.state,
      pincode: data.pincode,
      addressType: 'home' as const,
    };

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderId = `ORD-2026-${randomNum}`;

    const payload = {
      items,
      customerName: data.fullName,
      customerPhone: data.phone,
      address: {
        street: data.street,
        city: data.city,
        state: data.state,
        pincode: data.pincode,
      },
      deliveryPreference: `${activeCourier.name} (${formatPrice(activeCourier.price)})`,
      giftMessage: data.giftMessage,
      isGiftWrapped: data.isGiftWrapped,
      appliedCouponCode: appliedCoupon ? appliedCoupon.code : undefined,
      discountAmount: discount,
      orderId,
    };

    const mockOrder: Order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      items: [...items],
      shippingAddress: address,
      selectedCourier: activeCourier,
      paymentMethod: 'whatsapp',
      paymentStatus: 'Pending',
      subtotal,
      discount,
      giftWrapFee,
      courierFee,
      total: grandTotal,
      isGiftWrapped: Boolean(data.isGiftWrapped),
      giftMessage: data.giftMessage,
      trackingNumber: `AWB${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      estimatedDelivery: activeCourier.estimatedDays,
      status: 'Order Placed',
    };

    setLastPlacedOrder(mockOrder);

    setTimeout(() => {
      openWhatsAppCart(payload);
      clearCart();
      setIsSubmitting(false);
      navigate('/order-confirmation');
    }, 400);
  };

  return (
    <div className="max-w-5xl mx-auto py-6 px-4 space-y-6">
      
      {/* Top Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-blush-200">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-chocolate-700 hover:text-honey-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Catalog</span>
        </Link>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
          <MessageCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-600" />
          <span>Direct WhatsApp Order (9368219005)</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Clean & Uncluttered Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-blush-200/80 shadow-soft space-y-6">
            
            <div className="border-b border-blush-100 pb-3">
              <h2 className="text-xl font-heading font-bold text-chocolate-900">
                Delivery Details
              </h2>
              <p className="text-xs text-chocolate-600">
                Fill in your address. Clicking place order will open your order receipt on WhatsApp.
              </p>
            </div>

            <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
              
              {/* Contact Information */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-chocolate-900 font-bold text-sm">
                  <User className="w-4 h-4 text-honey-600" />
                  <span>Contact Information</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-chocolate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      {...register('fullName')}
                      className={`w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50/60 border text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.fullName ? 'border-rose-400 focus:ring-rose-300' : 'border-blush-200 focus:ring-honey-400'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-500 font-medium mt-1">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-chocolate-700 mb-1">
                      WhatsApp / Mobile Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-chocolate-400 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        {...register('phone')}
                        className={`w-full pl-8 pr-3 py-2.5 text-xs rounded-xl bg-cream-50/60 border text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 transition-all ${
                          errors.phone ? 'border-rose-400 focus:ring-rose-300' : 'border-blush-200 focus:ring-honey-400'
                        }`}
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[11px] text-rose-500 font-medium mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping Address */}
              <div className="space-y-3 pt-1 border-t border-blush-100">
                <div className="flex items-center gap-2 text-chocolate-900 font-bold text-sm">
                  <MapPin className="w-4 h-4 text-honey-600" />
                  <span>Shipping Address</span>
                </div>

                <div>
                  <label className="block text-xs font-medium text-chocolate-700 mb-1">
                    Flat / House No. / Street / Landmark *
                  </label>
                  <input
                    type="text"
                    placeholder="Flat 204, Rosewood Heights, Main Market Road"
                    {...register('street')}
                    className={`w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50/60 border text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.street ? 'border-rose-400 focus:ring-rose-300' : 'border-blush-200 focus:ring-honey-400'
                    }`}
                  />
                  {errors.street && (
                    <p className="text-[11px] text-rose-500 font-medium mt-1">
                      {errors.street.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 xs:grid-cols-3 gap-2.5">
                  <div>
                    <label className="block text-xs font-medium text-chocolate-700 mb-1">
                      City *
                    </label>
                    <input
                      type="text"
                      placeholder="Delhi"
                      {...register('city')}
                      className="w-full px-3 py-2.5 text-xs rounded-xl bg-cream-50/60 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-chocolate-700 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      placeholder="Delhi"
                      {...register('state')}
                      className="w-full px-3 py-2.5 text-xs rounded-xl bg-cream-50/60 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-chocolate-700 mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      placeholder="110006"
                      maxLength={6}
                      {...register('pincode')}
                      className={`w-full px-3 py-2.5 text-xs rounded-xl bg-cream-50/60 border text-chocolate-900 focus:outline-none focus:ring-2 transition-all ${
                        errors.pincode ? 'border-rose-400 focus:ring-rose-300' : 'border-blush-200 focus:ring-honey-400'
                      }`}
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Carrier Selection */}
              <div className="pt-2 border-t border-blush-100">
                <CourierSelector
                  selectedCourierId={activeCourier.id}
                  onSelectCourier={(courier: Courier) => setSelectedCourier(courier)}
                />
              </div>

              {/* Gifting Customization */}
              <div className="space-y-3 pt-2 border-t border-blush-100">
                <div className="flex items-center gap-2 text-chocolate-900 font-bold text-sm">
                  <Gift className="w-4 h-4 text-honey-600" />
                  <span>Gifting Options</span>
                </div>

                <div
                  onClick={() => setValue('isGiftWrapped', !isWrapped)}
                  className={`flex items-center justify-between p-3 rounded-2xl border cursor-pointer transition-all ${
                    isWrapped
                      ? 'bg-blush-100/70 border-blush-400 shadow-sm'
                      : 'bg-cream-50/60 border-blush-200 hover:border-blush-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">🎁</span>
                    <div>
                      <h4 className="text-xs font-bold text-chocolate-900">
                        Satin Ribbon Gift Packaging (+₹99)
                      </h4>
                      <p className="text-[11px] text-chocolate-600">
                        Includes luxury box wrap, satin ribbon & fragrance spray
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={isWrapped}
                    onChange={(e) => setValue('isGiftWrapped', e.target.checked)}
                    className="w-4 h-4 accent-honey-600 rounded cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-chocolate-700 mb-1">
                    Free Printed Greeting Card Note <span className="text-chocolate-400 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Happy Birthday Priya! Lots of love, Rohan."
                    {...register('giftMessage')}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-cream-50/60 border border-blush-200 text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 focus:ring-honey-400 transition-all resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2.5 transition-all transform active:scale-98 cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5 fill-white" />
                  <span>Place Order via WhatsApp ({formatPrice(grandTotal)})</span>
                </button>
              </div>

            </form>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-blush-200/80 shadow-soft space-y-4 sticky top-24">
            <div className="flex items-center justify-between border-b border-blush-100 pb-2.5">
              <div className="flex items-center gap-2 font-bold text-base text-chocolate-900">
                <ShoppingBag className="w-4 h-4 text-honey-600" />
                <span>Order Summary ({getItemCount()})</span>
              </div>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                WhatsApp Order
              </span>
            </div>

            {/* Cart Items list */}
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {items.map((item) => {
                const variant = item.selectedVariant;
                const price = variant ? variant.price : item.product.price;
                const sizeName = variant ? variant.name : item.product.sizeText;
                const itemTotal = price * item.quantity;

                return (
                  <div
                    key={item.id}
                    className="flex gap-2.5 items-center p-2 rounded-xl bg-cream-50/60 border border-blush-100/70"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-lg object-cover border border-blush-200 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold text-chocolate-900 truncate">
                        {item.product.name}
                      </h4>
                      <p className="text-[11px] text-chocolate-600">
                        {sizeName} • Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-chocolate-900 shrink-0">
                      {formatPrice(itemTotal)}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Price Calculations */}
            <div className="space-y-1.5 border-t border-blush-100 pt-2.5 text-xs">
              <div className="flex justify-between text-chocolate-700">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}

              <div className="flex justify-between text-chocolate-700">
                <span>Gift Packaging</span>
                <span>{giftWrapFee > 0 ? formatPrice(giftWrapFee) : 'FREE'}</span>
              </div>

              <div className="flex justify-between text-chocolate-700">
                <span>Delivery ({activeCourier.name.split(' ')[0]})</span>
                <span className="font-semibold">{formatPrice(courierFee)}</span>
              </div>

              <div className="flex justify-between text-sm font-bold text-chocolate-900 border-t border-blush-200 pt-2.5">
                <span>Total Amount</span>
                <span className="text-honey-600 text-base font-extrabold">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            {/* Guarantee Box */}
            <div className="bg-cream-100/80 rounded-xl p-3 border border-honey-200/60 space-y-1 text-xs">
              <div className="flex items-center gap-1.5 text-chocolate-900 font-bold text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-honey-600" />
                <span>Gifts & Greetings Guarantee</span>
              </div>
              <p className="text-[11px] text-chocolate-600 leading-normal">
                Direct dispatch from Sadar Bazar, Delhi store. Instant WhatsApp chat confirmation.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
