import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'bestseller' | 'new' | 'personalized' | 'gold' | 'sale' | 'neutral';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: "px-2 py-0.5 text-[10px] tracking-wide font-medium",
    md: "px-2.5 py-1 text-xs tracking-wide font-medium",
  };

  const variantStyles = {
    bestseller: "bg-honey-500 text-white shadow-sm",
    new: "bg-blush-200 text-chocolate-900 font-semibold",
    personalized: "bg-purple-100 text-purple-900 border border-purple-200",
    gold: "bg-gradient-to-r from-gold-400 to-gold-500 text-chocolate-900 font-semibold shadow-gold-glow",
    sale: "bg-rose-500 text-white font-semibold",
    neutral: "bg-cream-200 text-chocolate-800",
  };

  return (
    <span className={`inline-flex items-center justify-center rounded-full uppercase ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}>
      {children}
    </span>
  );
};
