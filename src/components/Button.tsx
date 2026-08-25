import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'blush' | 'gold' | 'outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]";

  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs gap-1.5",
    md: "px-5 py-2.5 text-sm gap-2",
    lg: "px-7 py-3.5 text-base gap-2.5 font-semibold",
  };

  const variantStyles = {
    primary: "bg-honey-500 hover:bg-honey-600 text-white shadow-md hover:shadow-lg focus:ring-honey-400",
    blush: "bg-blush-200 hover:bg-blush-300 text-chocolate-900 shadow-sm hover:shadow focus:ring-blush-300 font-semibold",
    gold: "bg-gradient-to-r from-gold-500 via-gold-400 to-honey-400 text-chocolate-900 hover:opacity-95 shadow-gold-glow focus:ring-gold-400 font-semibold",
    outline: "border-2 border-honey-500 text-honey-600 hover:bg-honey-50 focus:ring-honey-400",
    ghost: "text-chocolate-800 hover:bg-blush-100/60 focus:ring-blush-200",
    dark: "bg-chocolate-900 hover:bg-chocolate-800 text-cream-50 shadow-md focus:ring-chocolate-700",
  };

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
        </>
      )}
    </button>
  );
};
