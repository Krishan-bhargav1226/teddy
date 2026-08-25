import React from 'react';
import { Star } from 'lucide-react';

export interface RatingProps {
  rating: number;
  reviewCount?: number;
  showCount?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  rating,
  reviewCount,
  showCount = true,
  size = 'md',
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base font-medium',
  };

  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center text-gold-500">
        {[...Array(5)].map((_, i) => {
          const isFilled = i < fullStars;
          const isHalf = i === fullStars && hasHalf;
          return (
            <Star
              key={i}
              className={`${iconSizes[size]} ${
                isFilled
                  ? 'fill-gold-500 text-gold-500'
                  : isHalf
                  ? 'fill-gold-300 text-gold-400'
                  : 'text-cream-300'
              }`}
            />
          );
        })}
      </div>
      {showCount && (
        <span className={`text-chocolate-500 ${textSizes[size]}`}>
          <span className="font-semibold text-chocolate-900">{rating.toFixed(1)}</span>
          {reviewCount !== undefined && ` (${reviewCount})`}
        </span>
      )}
    </div>
  );
};
