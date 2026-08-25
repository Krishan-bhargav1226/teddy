import React, { useState } from 'react';
import type { PaymentMethodType } from '../../types';
import { Button } from '../../components/Button';
import { CreditCard, QrCode, Building2, Banknote, ShieldCheck, Lock, Info } from 'lucide-react';
import { formatPrice } from '../../utils/formatters';

export interface PaymentOptionsProps {
  selectedPayment: PaymentMethodType;
  onSelectPayment: (method: PaymentMethodType) => void;
  onPlaceOrder: () => void;
  onBackToCourier: () => void;
  grandTotal: number;
}

export const PaymentOptions: React.FC<PaymentOptionsProps> = ({
  selectedPayment,
  onSelectPayment,
  onPlaceOrder,
  onBackToCourier,
  grandTotal,
}) => {
  const [cardNumber, setCardNumber] = useState('4532 •••• •••• 8921');
  const [expiry, setExpiry] = useState('08/28');
  const [cvv, setCvv] = useState('123');
  const [upiId, setUpiId] = useState('giftuser@upi');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCompletePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPlaceOrder();
    }, 1200);
  };

  return (
    <form onSubmit={handleCompletePayment} className="space-y-6 animate-slide-up">
      
      <div className="border-b border-blush-200 pb-4">
        <h2 className="text-xl font-heading font-bold text-chocolate-900 flex items-center gap-2">
          <Lock className="w-5 h-5 text-honey-600" />
          <span>Step 3: Secure Payment Options</span>
        </h2>
        <p className="text-xs text-chocolate-600 mt-1">
          All transactions are encrypted with 256-bit SSL technology.
        </p>
      </div>

      {/* TODO Developer Notice for Payment Gateway integration */}
      {/*
        TODO: Plug in payment gateway SDK here (e.g. Stripe Elements, Razorpay Checkout, PayPal Buttons).
        Currently structured as a mock UI selector supporting Card, UPI, NetBanking, and COD.
      */}
      <div className="text-[11px] text-chocolate-600 bg-cream-50 p-2.5 rounded-xl border border-blush-200 flex items-center gap-2">
        <Info className="w-4 h-4 text-honey-600 shrink-0" />
        <span>
          <strong>Developer Note:</strong> Payment gateway UI ready. Submitting will simulate successful payment & order placement.
        </span>
      </div>

      {/* Payment Method Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={() => onSelectPayment('card')}
          className={`p-3.5 rounded-2xl border text-center transition-all ${
            selectedPayment === 'card'
              ? 'border-honey-500 bg-honey-50/50 shadow-sm font-bold text-chocolate-900 ring-1 ring-honey-400'
              : 'border-blush-200 bg-white text-chocolate-700 hover:border-blush-300'
          }`}
        >
          <CreditCard className="w-5 h-5 mx-auto mb-1.5 text-honey-600" />
          <span className="text-xs">Card</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPayment('upi')}
          className={`p-3.5 rounded-2xl border text-center transition-all ${
            selectedPayment === 'upi'
              ? 'border-honey-500 bg-honey-50/50 shadow-sm font-bold text-chocolate-900 ring-1 ring-honey-400'
              : 'border-blush-200 bg-white text-chocolate-700 hover:border-blush-300'
          }`}
        >
          <QrCode className="w-5 h-5 mx-auto mb-1.5 text-honey-600" />
          <span className="text-xs">UPI / Instant QR</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPayment('netbanking')}
          className={`p-3.5 rounded-2xl border text-center transition-all ${
            selectedPayment === 'netbanking'
              ? 'border-honey-500 bg-honey-50/50 shadow-sm font-bold text-chocolate-900 ring-1 ring-honey-400'
              : 'border-blush-200 bg-white text-chocolate-700 hover:border-blush-300'
          }`}
        >
          <Building2 className="w-5 h-5 mx-auto mb-1.5 text-honey-600" />
          <span className="text-xs">Net Banking</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPayment('cod')}
          className={`p-3.5 rounded-2xl border text-center transition-all ${
            selectedPayment === 'cod'
              ? 'border-honey-500 bg-honey-50/50 shadow-sm font-bold text-chocolate-900 ring-1 ring-honey-400'
              : 'border-blush-200 bg-white text-chocolate-700 hover:border-blush-300'
          }`}
        >
          <Banknote className="w-5 h-5 mx-auto mb-1.5 text-honey-600" />
          <span className="text-xs">Cash on Delivery</span>
        </button>
      </div>

      {/* Selected Payment Option Form Fields */}
      <div className="p-6 bg-white rounded-3xl border border-blush-200 space-y-4">
        {selectedPayment === 'card' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-chocolate-900 mb-1">
                Card Number
              </label>
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4532 0000 0000 0000"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 font-mono focus:outline-none focus:ring-1 focus:ring-honey-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-chocolate-900 mb-1">
                  Expiry Date
                </label>
                <input
                  type="text"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  placeholder="MM/YY"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 font-mono focus:outline-none focus:ring-1 focus:ring-honey-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-chocolate-900 mb-1">
                  CVV / CVC
                </label>
                <input
                  type="password"
                  value={cvv}
                  maxLength={4}
                  onChange={(e) => setCvv(e.target.value)}
                  placeholder="•••"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 font-mono focus:outline-none focus:ring-1 focus:ring-honey-400"
                />
              </div>
            </div>
          </div>
        )}

        {selectedPayment === 'upi' && (
          <div className="space-y-4 text-center py-2">
            <div className="w-32 h-32 mx-auto bg-cream-100 p-2 rounded-2xl border border-blush-200 flex items-center justify-center">
              <QrCode className="w-24 h-24 text-chocolate-800" />
            </div>
            <p className="text-xs text-chocolate-600">Scan QR code using Google Pay, PhonePe, Paytm, or BHIM</p>
            <div className="max-w-xs mx-auto">
              <label className="block text-xs font-semibold text-chocolate-900 mb-1 text-left">
                Or enter VPA / UPI ID:
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="username@upi"
                className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-1 focus:ring-honey-400"
              />
            </div>
          </div>
        )}

        {selectedPayment === 'netbanking' && (
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-chocolate-900">
              Select Your Bank
            </label>
            <select className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-1 focus:ring-honey-400">
              <option value="chase">JPMorgan Chase Bank</option>
              <option value="bofa">Bank of America</option>
              <option value="wells">Wells Fargo Bank</option>
              <option value="citi">Citibank N.A.</option>
              <option value="hdfc">HDFC / ICICI Global</option>
            </select>
          </div>
        )}

        {selectedPayment === 'cod' && (
          <div className="p-4 bg-blush-50/80 rounded-2xl border border-blush-200 text-xs text-chocolate-800 space-y-1">
            <h4 className="font-bold text-chocolate-900">Cash on Delivery Info</h4>
            <p>Pay cash when your courier partner delivers the package to your doorstep. Exact change appreciated.</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-4 gap-4">
        <button
          type="button"
          onClick={onBackToCourier}
          className="text-xs font-semibold text-chocolate-700 hover:text-chocolate-900 underline"
        >
          ← Back to Couriers
        </button>

        <Button
          type="submit"
          variant="gold"
          size="lg"
          isLoading={isProcessing}
          leftIcon={<ShieldCheck className="w-5 h-5 text-chocolate-900" />}
          className="shadow-gold-glow"
        >
          Pay & Place Order ({formatPrice(grandTotal)})
        </Button>
      </div>

    </form>
  );
};
