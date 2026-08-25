import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  glass?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  glass = false,
  className = '',
  ...props
}) => {
  const baseStyles = "rounded-3xl border border-blush-200/50 transition-all duration-300 overflow-hidden";
  const bgStyles = glass ? "glass-panel" : "bg-white shadow-soft";
  const hoverStyles = hoverable ? "hover:shadow-hover hover:-translate-y-1 hover:border-blush-300/80" : "";

  return (
    <div className={`${baseStyles} ${bgStyles} ${hoverStyles} ${className}`} {...props}>
      {children}
    </div>
  );
};
