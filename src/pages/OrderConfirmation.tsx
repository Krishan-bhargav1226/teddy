import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckoutStore } from '../store/checkoutStore';
import { formatPrice } from '../utils/formatters';
import { openWhatsAppCart } from '../utils/whatsappCart';
import { CheckCircle2, MapPin, Printer, ArrowRight, MessageCircle, Sparkles, Truck, Package, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import { triggerOrderCelebration } from '../utils/confetti';

export const OrderConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { lastPlacedOrder } = useCheckoutStore();

  useEffect(() => {
    triggerOrderCelebration();
  }, []);

  if (!lastPlacedOrder) {
    return (
      <div className="text-center py-20 px-4 space-y-4">
        <h2 className="text-2xl font-heading font-bold text-chocolate-900">No recent order record found</h2>
        <p className="text-xs text-chocolate-600">Start browsing our catalog to place your gift & teddy bear order!</p>
        <Button variant="gold" size="md" onClick={() => navigate('/shop')}>
          Browse Catalog
        </Button>
      </div>
    );
  }

  const order = lastPlacedOrder;

  const handleReopenWhatsApp = () => {
    openWhatsAppCart({
      items: order.items,
      customerName: order.shippingAddress.fullName,
      customerPhone: order.shippingAddress.phone,
      address: {
        street: order.shippingAddress.street,
        city: order.shippingAddress.city,
        state: order.shippingAddress.state,
        pincode: order.shippingAddress.pincode,
      },
      deliveryPreference: order.selectedCourier ? order.selectedCourier.name : 'Express Delivery',
      giftMessage: order.giftMessage,
      isGiftWrapped: order.isGiftWrapped,
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-slide-up py-4">
      
      {/* Celebratory Banner Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-chocolate-900 text-cream-50 p-8 sm:p-10 rounded-3xl text-center space-y-4 shadow-hover relative overflow-hidden">
        <div className="w-16 h-16 rounded-full bg-emerald-700/40 text-emerald-300 flex items-center justify-center mx-auto border border-emerald-400/40">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-emerald-300 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Order Successfully Placed <Sparkles className="w-3.5 h-3.5" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-cream-50">
            Thank You For Your Order!
          </h1>
          <p className="text-xs sm:text-sm text-cream-200/90">
            Order Reference ID: <strong className="text-gold-400 font-mono text-base">{order.id}</strong>
          </p>
        </div>
      </div>

      {/* Logistics & Tracking Status Banner */}
      <div className="p-6 bg-white rounded-3xl border border-blush-200 shadow-soft space-y-4">
        <div className="flex items-center justify-between border-b border-blush-100 pb-3">
          <div className="flex items-center gap-2 text-chocolate-900 font-bold text-sm">
            <Truck className="w-5 h-5 text-honey-600" />
            <span>Shipping & Carrier Tracking</span>
          </div>
          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            {order.status}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-cream-50 rounded-2xl border border-blush-100">
            <span className="text-chocolate-500 block text-[11px]">Courier Partner</span>
            <strong className="text-chocolate-900 font-semibold">{order.selectedCourier ? order.selectedCourier.name : 'BlueDart Express'}</strong>
          </div>
          <div className="p-3 bg-cream-50 rounded-2xl border border-blush-100">
            <span className="text-chocolate-500 block text-[11px]">Tracking Number</span>
            <strong className="text-chocolate-900 font-mono font-semibold">{order.trackingNumber}</strong>
          </div>
          <div className="p-3 bg-cream-50 rounded-2xl border border-blush-100">
            <span className="text-chocolate-500 block text-[11px]">Estimated Delivery</span>
            <strong className="text-emerald-700 font-semibold">{order.estimatedDelivery}</strong>
          </div>
        </div>
      </div>

      {/* WhatsApp Support Direct Contact Box */}
      <div className="p-5 bg-emerald-50 rounded-3xl border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="space-y-1">
          <h4 className="font-heading font-bold text-emerald-950 text-sm">Need Instant Support or Delivery Updates?</h4>
          <p className="text-xs text-emerald-800">
            Connect directly with our Sadar Bazar Delhi team on WhatsApp: <strong>9368219005</strong>
          </p>
        </div>
        <button
          onClick={handleReopenWhatsApp}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md inline-flex items-center gap-2 transition-all shrink-0 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>WhatsApp Chat</span>
        </button>
      </div>

      {/* Delivery Destination & Store Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 bg-white rounded-3xl border border-blush-200 shadow-soft space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-honey-600 uppercase tracking-wider">
            <MapPin className="w-4 h-4" />
            <span>Delivery Destination</span>
          </div>
          <h4 className="font-bold text-chocolate-900 text-sm">{order.shippingAddress.fullName}</h4>
          <p className="text-chocolate-600 leading-relaxed">
            {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
          </p>
          <p className="text-chocolate-500 font-medium pt-1">Mobile: {order.shippingAddress.phone}</p>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-blush-200 shadow-soft space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-honey-600 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Gifts & Greetings Delhi Hub</span>
          </div>
          <h4 className="font-bold text-chocolate-900 text-sm">Sadar Bazar, Delhi-6</h4>
          <p className="text-chocolate-600 leading-relaxed">
            Near Teliwara Chowk, Delhi's Premier Gift & Soft Toys Wholesale Hub
          </p>
          <p className="text-emerald-700 font-bold pt-1">Payment Method: {order.paymentMethod.toUpperCase()}</p>
        </div>
      </div>

      {/* Itemized Order Receipt */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blush-200 shadow-soft space-y-6">
        <div className="flex items-center justify-between border-b border-blush-100 pb-3">
          <div className="flex items-center gap-2 text-chocolate-900 font-bold text-base">
            <Package className="w-5 h-5 text-honey-600" />
            <span>Purchased Gift Items</span>
          </div>
          <span className="text-xs text-chocolate-500 font-medium">
            {new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <div className="space-y-4">
          {order.items.map((item) => {
            const unitPrice = item.selectedVariant ? item.selectedVariant.price : item.product.price;
            return (
              <div key={item.id} className="flex items-center justify-between gap-4 p-3 rounded-2xl bg-cream-50/60 border border-blush-100 text-xs">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-14 h-14 object-cover rounded-xl bg-white border border-blush-200"
                  />
                  <div>
                    <h4 className="font-semibold text-chocolate-900 text-sm">{item.product.name}</h4>
                    {item.selectedVariant && (
                      <span className="text-honey-600 font-medium block">{item.selectedVariant.name}</span>
                    )}
                    <span className="text-chocolate-500">Qty: {item.quantity} × {formatPrice(unitPrice)}</span>
                  </div>
                </div>
                <span className="font-bold text-chocolate-900 text-sm">
                  {formatPrice(unitPrice * item.quantity)}
                </span>
              </div>
            );
          })}
        </div>

        {/* Receipt Totals */}
        <div className="pt-4 border-t border-blush-200 max-w-sm ml-auto space-y-2 text-xs text-chocolate-700">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(order.subtotal)}</span>
          </div>

          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-600 font-semibold">
              <span>Coupon Discount</span>
              <span>-{formatPrice(order.discount)}</span>
            </div>
          )}

          {order.isGiftWrapped && (
            <div className="flex justify-between">
              <span>Gift Packaging</span>
              <span>{formatPrice(order.giftWrapFee)}</span>
            </div>
          )}

          <div className="flex justify-between">
            <span>Courier Shipping</span>
            <span>{order.courierFee === 0 ? 'FREE' : formatPrice(order.courierFee)}</span>
          </div>

          <div className="flex justify-between text-base font-bold text-chocolate-900 pt-2 border-t border-blush-200">
            <span>Total Amount Paid</span>
            <span className="text-honey-600 font-heading text-xl">{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      {/* Page Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
        <Button
          variant="outline"
          size="md"
          onClick={() => window.print()}
          leftIcon={<Printer className="w-4 h-4" />}
        >
          Print Order Receipt
        </Button>

        <Button
          variant="gold"
          size="lg"
          onClick={() => navigate('/shop')}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="shadow-gold-glow"
        >
          Continue Shopping
        </Button>
      </div>

    </div>
  );
};
