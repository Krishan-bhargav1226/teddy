import React from 'react';
import type { ProductVariant } from '../../types';
import { formatPrice } from '../../utils/formatters';

export interface SizeSelectorProps {
  variants: ProductVariant[];
  selectedVariant?: ProductVariant;
  onSelectVariant: (variant: ProductVariant) => void;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  variants,
  selectedVariant,
  onSelectVariant,
}) => {
  if (!variants || variants.length === 0) return null;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs">
        <span className="font-semibold text-chocolate-900">Select Size / Option:</span>
        <span className="text-honey-600 font-medium">{selectedVariant?.name}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {variants.map((v) => {
          const isSelected = selectedVariant?.id === v.id;
          return (
            <button
              key={v.id}
              type="button"
              onClick={() => onSelectVariant(v)}
              className={`p-3 rounded-2xl border text-left transition-all duration-200 ${
                isSelected
                  ? 'border-honey-500 bg-honey-50/50 shadow-sm ring-1 ring-honey-400'
                  : 'border-blush-200 bg-white hover:border-blush-300'
              }`}
            >
              <div className="text-xs font-semibold text-chocolate-900">{v.name}</div>
              <div className="text-xs font-bold text-honey-600 mt-1">{formatPrice(v.price)}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
