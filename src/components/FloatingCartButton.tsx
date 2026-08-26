import React from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatters';

export const FloatingCartButton: React.FC = () => {
  const { getItemCount, getTotal, setDrawerOpen, isDrawerOpen } = useCartStore();

  const count = getItemCount();
  const total = getTotal();

  // Hide when cart drawer is open
  if (isDrawerOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 animate-slide-up">
      <button
        onClick={() => setDrawerOpen(true)}
        className="px-3.5 sm:px-4 py-2.5 sm:py-3 bg-gradient-to-r from-chocolate-950 via-honey-900 to-chocolate-950 hover:from-chocolate-900 hover:to-honey-900 text-cream-50 rounded-full shadow-2xl border-2 border-gold-400 flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95 group cursor-pointer"
        aria-label="Open Floating Cart"
      >
        <div className="relative flex items-center justify-center shrink-0">
          <div className="w-8 h-8 rounded-full bg-honey-500/30 text-gold-300 flex items-center justify-center">
            <ShoppingBag className="w-4 h-4 text-gold-300" />
          </div>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-rose-600 text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center shadow-md animate-pulse border border-white">
              {count}
            </span>
          )}
        </div>

        <div className="flex flex-col text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gold-300 leading-none">
            {count > 0 ? `${count} ${count === 1 ? 'Item' : 'Items'}` : 'Cart'}
          </span>
          <span className="text-xs font-heading font-extrabold text-cream-50 mt-0.5 leading-none">
            {count > 0 ? formatPrice(total) : 'View Cart'}
          </span>
        </div>

        <ArrowRight className="w-3.5 h-3.5 text-gold-400 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  );
};
