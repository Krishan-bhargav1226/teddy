import React from 'react';
import type { Courier } from '../../types';
import { MOCK_COURIERS } from '../../data/serviceability';
import { formatPrice } from '../../utils/formatters';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { ArrowRight, CheckCircle2, Truck, Star } from 'lucide-react';

export interface CourierSelectorProps {
  selectedCourier: Courier | null;
  onSelectCourier: (courier: Courier) => void;
  onContinueToPayment: () => void;
  onBackToAddress: () => void;
}

export const CourierSelector: React.FC<CourierSelectorProps> = ({
  selectedCourier,
  onSelectCourier,
  onContinueToPayment,
  onBackToAddress,
}) => {
  const currentCourier = selectedCourier || MOCK_COURIERS[0];

  return (
    <div className="space-y-6 animate-slide-up">
      
      <div className="border-b border-blush-200 pb-4">
        <h2 className="text-xl font-heading font-bold text-chocolate-900 flex items-center gap-2">
          <Truck className="w-5 h-5 text-honey-600" />
          <span>Step 2: Choose Courier Delivery Partner</span>
        </h2>
        <p className="text-xs text-chocolate-600 mt-1">
          Select an available logistics partner to service your delivery location.
        </p>
      </div>

      {/* Courier Cards List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {MOCK_COURIERS.map((courier) => {
          const isSelected = currentCourier.id === courier.id;

          return (
            <div
              key={courier.id}
              onClick={() => onSelectCourier(courier)}
              className={`relative p-5 rounded-3xl border-2 transition-all duration-200 cursor-pointer flex flex-col justify-between space-y-4 ${
                isSelected
                  ? 'border-honey-500 bg-honey-50/40 shadow-soft ring-2 ring-honey-400/40 scale-[1.01]'
                  : 'border-blush-200 bg-white hover:border-blush-300 hover:shadow-sm'
              }`}
            >
              {/* Top Row: Logo, Name, Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl p-2 rounded-2xl bg-cream-100">{courier.logo}</span>
                  <div>
                    <h4 className="font-heading font-bold text-chocolate-900 text-sm">
                      {courier.name}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                      <span className="text-xs font-semibold text-chocolate-800">{courier.rating}</span>
                      <span className="text-xs text-chocolate-500">• {courier.estimatedDays}</span>
                    </div>
                  </div>
                </div>

                {isSelected ? (
                  <CheckCircle2 className="w-6 h-6 text-honey-600 shrink-0" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-blush-300 shrink-0" />
                )}
              </div>

              {/* Bottom Row: Price & Badge */}
              <div className="flex items-center justify-between pt-2 border-t border-blush-100">
                {courier.badge ? (
                  <Badge variant="gold" size="sm">{courier.badge}</Badge>
                ) : <div />}

                <span className="text-sm font-bold text-chocolate-900">
                  {formatPrice(courier.price)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions: Back & Continue */}
      <div className="flex items-center justify-between pt-4 gap-4">
        <button
          type="button"
          onClick={onBackToAddress}
          className="text-xs font-semibold text-chocolate-700 hover:text-chocolate-900 underline"
        >
          ← Edit Address
        </button>

        <Button
          variant="gold"
          size="lg"
          onClick={onContinueToPayment}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="shadow-gold-glow"
        >
          Proceed to Payment ({formatPrice(currentCourier.price)})
        </Button>
      </div>

    </div>
  );
};
