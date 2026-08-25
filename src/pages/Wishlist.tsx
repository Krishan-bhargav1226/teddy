import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWishlistStore } from '../store/wishlistStore';
import { ProductGrid } from '../features/product/ProductGrid';
import { Button } from '../components/Button';
import { Heart, ArrowRight, Trash2 } from 'lucide-react';

export const Wishlist: React.FC = () => {
  const navigate = useNavigate();
  const { items, clearWishlist } = useWishlistStore();

  if (items.length === 0) {
    return (
      <div className="text-center py-20 px-4 space-y-6 max-w-md mx-auto">
        <div className="w-20 h-20 rounded-full bg-blush-100 text-blush-500 flex items-center justify-center mx-auto shadow-inner">
          <Heart className="w-10 h-10 fill-blush-500" />
        </div>
        <h1 className="text-2xl font-heading font-bold text-chocolate-900">Your Wishlist is Empty</h1>
        <p className="text-xs sm:text-sm text-chocolate-600 leading-relaxed">
          Save your favorite teddy bears, chocolates, and flowers here to purchase later or share with friends.
        </p>
        <Button
          variant="gold"
          size="lg"
          onClick={() => navigate('/shop')}
          rightIcon={<ArrowRight className="w-4 h-4" />}
          className="shadow-gold-glow"
        >
          Explore Catalog
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b border-blush-200 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-chocolate-900 flex items-center gap-2">
            <Heart className="w-6 h-6 text-blush-500 fill-blush-500" />
            <span>Your Saved Wishlist</span>
          </h1>
          <p className="text-xs text-chocolate-600 mt-0.5">
            You have {items.length} saved {items.length === 1 ? 'gift item' : 'gift items'}
          </p>
        </div>

        <button
          onClick={clearWishlist}
          className="text-xs font-semibold text-rose-600 hover:text-rose-800 underline flex items-center gap-1"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Wishlist</span>
        </button>
      </div>

      <ProductGrid products={items} />
    </div>
  );
};
