import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import type { Product } from '../../types';
import { Badge } from '../../components/Badge';
import { Rating } from '../../components/Rating';
import { PriceTag } from '../../components/PriceTag';
import { Button } from '../../components/Button';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';
import { useToast } from '../../components/Toast';
import { triggerAddToCartConfetti } from '../../utils/confetti';


export interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [isHovered, setIsHovered] = useState(false);
  const isSaved = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    triggerAddToCartConfetti(x, y);

    const defaultVariant = product.variants ? product.variants[0] : undefined;
    addItem(product, defaultVariant, 1);
    showToast('cart', 'Added to Cart!', `${product.name} has been added.`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant = product.variants ? product.variants[0] : undefined;
    addItem(product, defaultVariant, 1);
    navigate('/checkout');
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (isSaved) {
      showToast('wishlist', 'Removed from Wishlist', `${product.name} removed.`);
    } else {
      showToast('wishlist', 'Saved to Wishlist!', `${product.name} saved for later.`);
    }
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group flex flex-col justify-between h-full bg-white border border-blush-200/80 shadow-soft hover:shadow-hover hover:-translate-y-1 rounded-3xl overflow-hidden transition-all duration-300 hover:border-blush-300"
    >
      <div>
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-cream-100/80 cursor-pointer rounded-t-3xl">
          <Link to={`/product/${product.slug}`}>
            <img
              src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('/images/classic_brown_bear.png')) {
                  target.src = '/images/classic_brown_bear.png';
                }
              }}
            />
          </Link>

          {/* Badges on Top Left */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {product.isCoupleOffer && (
              <span className="bg-rose-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm flex items-center gap-1 animate-pulse">
                💖 Free Heart Pillow
              </span>
            )}
            {product.isBestseller && <Badge variant="bestseller">Bestseller</Badge>}
            {product.isNew && <Badge variant="new">New</Badge>}
          </div>

          {/* Wishlist Button on Top Right */}
          <button
            onClick={handleWishlistToggle}
            className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
              isSaved
                ? 'bg-blush-100 text-blush-500 shadow-md scale-110'
                : 'bg-white/85 text-chocolate-600 hover:bg-white hover:text-blush-500 shadow-sm'
            }`}
            title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-blush-500' : ''}`} />
          </button>

          {/* Quick View Button on Hover Center */}
          {onQuickView && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(product);
              }}
              className="absolute inset-x-6 bottom-4 py-2 px-4 rounded-2xl bg-white/90 backdrop-blur-md text-chocolate-900 font-medium text-xs shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex items-center justify-center gap-1.5 hover:bg-white"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Quick View</span>
            </button>
          )}
        </div>

        {/* Card Details */}
        <div className="p-3 sm:p-4 space-y-1.5 sm:space-y-2">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[10px] sm:text-[11px] font-semibold text-honey-600 uppercase tracking-wider truncate">
              {product.sizeText} ({product.color})
            </span>
            <Rating rating={product.rating} showCount={false} size="sm" />
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-heading font-semibold text-xs sm:text-base text-chocolate-900 line-clamp-1 group-hover:text-honey-600 transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-[11px] sm:text-xs text-chocolate-600 line-clamp-2 leading-relaxed hidden xs:block">
            {product.shortDescription}
          </p>

          <div className="pt-1 flex items-center justify-between gap-1 flex-wrap">
            <PriceTag price={product.price} originalPrice={product.originalPrice} size="sm" />
            <span className="text-[9px] sm:text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 shrink-0">
              Delhi Stock
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons: Add to Cart & Buy Now */}
      <div className="p-3 sm:p-4 pt-0 space-y-1.5 sm:space-y-2 mt-1 sm:mt-2">
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-1">
          <Button
            variant="gold"
            size="sm"
            onClick={handleBuyNow}
            leftIcon={<ShoppingBag className="w-3.5 h-3.5 text-chocolate-900 shrink-0" />}
            className="w-full text-[11px] sm:text-xs font-bold shadow-gold-glow py-1.5 sm:py-2 px-1"
          >
            Buy Now
          </Button>

          <Button
            variant="blush"
            size="sm"
            onClick={handleAddToCart}
            leftIcon={<ShoppingBag className="w-3.5 h-3.5 text-chocolate-900 shrink-0" />}
            className="w-full text-[11px] sm:text-xs font-bold py-1.5 sm:py-2 px-1"
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
};
