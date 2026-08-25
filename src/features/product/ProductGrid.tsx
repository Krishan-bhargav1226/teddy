import React from 'react';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';
import { Gift } from 'lucide-react';

export interface ProductGridProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
  emptyTitle?: string;
  emptyDescription?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  onQuickView,
  emptyTitle = "No gifts found",
  emptyDescription = "Try adjusting your filters or search terms to find what you're looking for.",
}) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white/60 rounded-3xl border border-blush-200/60 max-w-md mx-auto my-8">
        <div className="w-16 h-16 rounded-full bg-blush-100 text-honey-600 flex items-center justify-center mx-auto mb-4">
          <Gift className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-heading font-semibold text-chocolate-900 mb-2">{emptyTitle}</h3>
        <p className="text-xs text-chocolate-600 leading-relaxed">{emptyDescription}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
      ))}
    </div>
  );
};
