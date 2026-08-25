import React from 'react';
import type { PaymentMethodType } from '../types';
import { CreditCard, QrCode, Banknote, MessageCircle, Check } from 'lucide-react';

interface PaymentSelectorProps {
  selectedPayment: PaymentMethodType;
  onSelectPayment: (method: PaymentMethodType) => void;
}

export const PAYMENT_OPTIONS: {
  id: PaymentMethodType;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  badge?: string;
  colorClass: string;
}[] = [
  {
    id: 'upi',
    title: 'UPI / QR Code (Instant)',
    subtitle: 'Google Pay, PhonePe, Paytm, BHIM UPI',
    icon: <QrCode className="w-5 h-5 text-emerald-600" />,
    badge: 'Zero Convenience Fee',
    colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200'
  },
  {
    id: 'card',
    title: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay, Maestro',
    icon: <CreditCard className="w-5 h-5 text-honey-600" />,
    badge: '100% Encrypted',
    colorClass: 'text-honey-700 bg-honey-50 border-honey-200'
  },
  {
    id: 'cod',
    title: 'Cash on Delivery (COD)',
    subtitle: 'Pay cash or UPI upon home delivery',
    icon: <Banknote className="w-5 h-5 text-amber-600" />,
    colorClass: 'text-amber-700 bg-amber-50 border-amber-200'
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Instant Order',
    subtitle: 'Send order details to agent on WhatsApp',
    icon: <MessageCircle className="w-5 h-5 text-emerald-500 fill-emerald-500" />,
    badge: 'Agent Order Support',
    colorClass: 'text-emerald-800 bg-emerald-100 border-emerald-300'
  }
];

export const PaymentSelector: React.FC<PaymentSelectorProps> = ({
  selectedPayment,
  onSelectPayment,
}) => {
  return (
    <div className="space-y-3">
      <label className="block text-xs font-semibold text-chocolate-800">
        Select Payment Method <span className="text-rose-500">*</span>
      </label>

      <div className="space-y-2.5">
        {PAYMENT_OPTIONS.map((opt) => {
          const isSelected = opt.id === selectedPayment;
          return (
            <div
              key={opt.id}
              onClick={() => onSelectPayment(opt.id)}
              className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                isSelected
                  ? 'bg-cream-100/90 border-honey-500 ring-2 ring-honey-400/50 shadow-sm'
                  : 'bg-white border-blush-200 hover:border-blush-300 hover:bg-cream-50/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border shadow-xs ${opt.colorClass}`}>
                  {opt.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-bold text-chocolate-900">
                      {opt.title}
                    </h4>
                    {opt.badge && (
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                        {opt.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-chocolate-600">
                    {opt.subtitle}
                  </p>
                </div>
              </div>

              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                isSelected ? 'bg-honey-600 border-honey-600 text-white' : 'border-blush-300 bg-white'
              }`}>
                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
