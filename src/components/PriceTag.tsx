import React from 'react';
import { formatPrice, calculateDiscount } from '../utils/formatters';

export interface PriceTagProps {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showDiscountBadge?: boolean;
  className?: string;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  price,
  originalPrice,
  size = 'md',
  showDiscountBadge = true,
  className = '',
}) => {
  const discountPercent = calculateDiscount(originalPrice, price);

  const priceSizes = {
    sm: 'text-sm font-semibold',
    md: 'text-base font-bold',
    lg: 'text-xl font-bold',
    xl: 'text-2xl font-bold font-heading',
  };

  const originalSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg',
  };

  return (
    <div className={`inline-flex items-baseline gap-2 flex-wrap ${className}`}>
      <span className={`text-chocolate-900 ${priceSizes[size]}`}>
        {formatPrice(price)}
      </span>

      {originalPrice && originalPrice > price && (
        <span className={`text-chocolate-400 line-through ${originalSizes[size]}`}>
          {formatPrice(originalPrice)}
        </span>
      )}

      {showDiscountBadge && discountPercent > 0 && (
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100 px-1.5 py-0.5 rounded-md">
          {discountPercent}% OFF
        </span>
      )}
    </div>
  );
};
