import React from 'react';
import type { Courier } from '../types';
import { MOCK_COURIERS } from '../data/serviceability';
import { Truck, Check, Star } from 'lucide-react';
import { formatPrice } from '../utils/formatters';

interface CourierSelectorProps {
  selectedCourierId: string;
  onSelectCourier: (courier: Courier) => void;
}

export const CourierSelector: React.FC<CourierSelectorProps> = ({
  selectedCourierId,
  onSelectCourier,
}) => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-chocolate-800">
          Select Logistics / Courier Partner <span className="text-rose-500">*</span>
        </label>
        <span className="text-[11px] text-honey-600 font-medium flex items-center gap-1">
          <Truck className="w-3.5 h-3.5" />
          <span>Tracked Air & Surface Network</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MOCK_COURIERS.map((courier) => {
          const isSelected = courier.id === selectedCourierId;
          return (
            <div
              key={courier.id}
              onClick={() => onSelectCourier(courier)}
              className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 relative ${
                isSelected
                  ? 'bg-cream-100/90 border-honey-500 ring-2 ring-honey-400/50 shadow-sm'
                  : 'bg-white border-blush-200 hover:border-blush-300 hover:bg-cream-50/50'
              }`}
            >
              <div className="text-2xl shrink-0 p-1 bg-white rounded-xl shadow-xs border border-blush-100">
                {courier.logo}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-chocolate-900 truncate">
                    {courier.name}
                  </h4>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-honey-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </div>

                <p className="text-[11px] text-chocolate-600 mt-0.5">
                  Est. Delivery: <span className="font-semibold text-chocolate-900">{courier.estimatedDays}</span>
                </p>

                <div className="flex items-center justify-between mt-2 pt-1 border-t border-blush-100/60 text-[11px]">
                  <div className="flex items-center gap-1 text-amber-600 font-medium">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                    <span>{courier.rating}</span>
                  </div>
                  <span className="font-bold text-chocolate-900">
                    {courier.price === 0 ? 'FREE Delivery' : formatPrice(courier.price)}
                  </span>
                </div>

                {courier.badge && (
                  <span className="inline-block mt-1.5 text-[9px] font-bold uppercase tracking-wider text-honey-700 bg-honey-100/80 px-2 py-0.5 rounded-full border border-honey-300/40">
                    {courier.badge}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
