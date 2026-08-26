import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import type { ProductVariant } from '../types';
import { Rating } from '../components/Rating';
import { PriceTag } from '../components/PriceTag';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { SizeSelector } from '../features/product/SizeSelector';
import { ProductGrid } from '../features/product/ProductGrid';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { useToast } from '../components/Toast';
import { triggerAddToCartConfetti } from '../utils/confetti';
import { Heart, ShoppingBag, Zap, MapPin, Tag, MessageCircle } from 'lucide-react';
import { openWhatsAppOrder } from '../utils/whatsapp';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants ? product.variants[0] : undefined
  );
  const [quantity, setQuantity] = useState(1);
  const [pincodeInput, setPincodeInput] = useState('');
  const [pincodeStatus, setPincodeStatus] = useState<string | null>(null);

  const { addItem } = useCartStore();
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const { showToast } = useToast();

  const isSaved = isInWishlist(product.id);
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const currentOriginalPrice = selectedVariant ? selectedVariant.originalPrice : product.originalPrice;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    triggerAddToCartConfetti(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );

    addItem(product, selectedVariant, quantity, undefined);
    showToast('cart', 'Added to Cart!', `${product.name} has been added.`);
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product, selectedVariant, quantity, undefined);
    navigate('/checkout');
  };

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pincodeInput.trim()) return;
    setPincodeStatus(`Fast & safe delivery available for pincode ${pincodeInput} across India from Sadar Bazar, Delhi.`);
  };

  return (
    <div className="space-y-16 max-w-6xl mx-auto">
      
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-chocolate-600 flex items-center gap-2">
        <Link to="/" className="hover:text-honey-600">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-honey-600">Teddy Bears</Link>
        <span>/</span>
        <span className="font-semibold text-chocolate-900 truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-blush-200 shadow-soft relative">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                if (!target.src.includes('/images/classic_brown_bear.png')) {
                  target.src = '/images/classic_brown_bear.png';
                }
              }}
            />
            <button
              onClick={() => {
                toggleWishlist(product);
                showToast('wishlist', isSaved ? 'Removed from Wishlist' : 'Saved to Wishlist');
              }}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow-md transition-all ${
                isSaved ? 'bg-blush-100 text-blush-500 scale-110' : 'bg-white/80 text-chocolate-700 hover:bg-white'
              }`}
            >
              <Heart className={`w-5 h-5 ${isSaved ? 'fill-blush-500' : ''}`} />
            </button>

            {/* Special Couple Offer Heart Pillow Badge */}
            {product.isCoupleOffer && (
              <div className="absolute top-4 left-4">
                <span className="bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-xl shadow-md flex items-center gap-1.5 animate-pulse">
                  💖 Includes FREE Premium Heart Pillow
                </span>
              </div>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                    activeImageIndex === idx ? 'border-honey-500 scale-105 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Details, Price, Size Selector & WhatsApp CTA */}
        <div className="space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-blush-200 shadow-soft">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {product.isBestseller && <Badge variant="bestseller">Bestseller</Badge>}
              <span className="text-xs font-semibold text-honey-600 uppercase tracking-wider">
                {product.sizeText} • {product.color}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-heading font-bold text-chocolate-900 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mt-2">
              <Rating rating={product.rating} reviewCount={product.reviewCount} />
              <span className="text-xs text-chocolate-500">•</span>
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                Sadar Bazar Delhi Stock
              </span>
            </div>
          </div>

          {/* Price Tag Display */}
          <div className="p-4 bg-cream-50 rounded-2xl border border-blush-100 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-chocolate-600 block mb-0.5">Special Price</span>
              <PriceTag price={currentPrice} originalPrice={currentOriginalPrice} size="xl" />
            </div>
            <div className="text-right text-xs text-chocolate-600">
              <span className="font-semibold text-emerald-700 block">✓ In Stock & Ready to Dispatch</span>
              <span>All India Delivery</span>
            </div>
          </div>

          {/* Prominent GIFT10 Coupon Card */}
          <div className="p-3 bg-gradient-to-r from-amber-400 via-gold-400 to-amber-400 rounded-2xl text-chocolate-950 flex items-center justify-between shadow-sm border border-gold-300">
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-chocolate-950 fill-chocolate-950 shrink-0" />
              <div>
                <span className="text-xs font-heading font-extrabold block">Extra 10% OFF with Coupon: GIFT10</span>
                <span className="text-[10px] font-semibold text-chocolate-900">Valid on all sizes & combo offers</span>
              </div>
            </div>
            <span className="text-[11px] font-bold bg-chocolate-950 text-gold-300 px-2.5 py-1 rounded-xl shrink-0">
              Code: GIFT10
            </span>
          </div>

          {/* Short Description */}
          <p className="text-xs sm:text-sm text-chocolate-700 leading-relaxed">
            {product.description}
          </p>

          {/* Size / Variant Selector */}
          {product.variants && (
            <SizeSelector
              variants={product.variants}
              selectedVariant={selectedVariant}
              onSelectVariant={setSelectedVariant}
            />
          )}

          {/* Quantity & Optional Delivery Note */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-chocolate-900">Quantity:</span>
              <div className="flex items-center border border-blush-200 rounded-xl overflow-hidden bg-cream-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1.5 text-chocolate-800 hover:bg-blush-100 font-bold"
                >
                  -
                </button>
                <span className="px-4 text-xs font-bold text-chocolate-900">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1.5 text-chocolate-800 hover:bg-blush-100 font-bold"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs: Add to Cart, Buy Now, & Direct WhatsApp Order */}
          <div className="space-y-2.5 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="blush"
                size="lg"
                onClick={handleAddToCart}
                leftIcon={<ShoppingBag className="w-5 h-5 text-chocolate-900" />}
                className="w-full text-xs font-bold"
              >
                Add to Cart
              </Button>

              <Button
                variant="gold"
                size="lg"
                onClick={handleBuyNow}
                leftIcon={<Zap className="w-5 h-5 text-chocolate-900" />}
                className="w-full text-xs font-bold shadow-gold-glow"
              >
                Buy Now (Cart Checkout)
              </Button>
            </div>

            {/* Direct WhatsApp Instant Buy Button */}
            <button
              type="button"
              onClick={() => {
                const discount = Math.round(currentPrice * 0.10);
                openWhatsAppOrder(product, selectedVariant, quantity, undefined, 'GIFT10', discount);
              }}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all transform active:scale-98 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 fill-white" />
              <span>Instant Order via WhatsApp (Code GIFT10 Applied)</span>
            </button>
          </div>

          {/* Delivery Pincode Checker */}
          <div className="pt-4 border-t border-blush-100 space-y-2">
            <span className="text-xs font-semibold text-chocolate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-honey-600" />
              <span>Check Delivery Pincode (All India Delivery):</span>
            </span>
            <form onSubmit={handleCheckPincode} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter 6-digit Indian pincode..."
                value={pincodeInput}
                onChange={(e) => setPincodeInput(e.target.value)}
                className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-1 focus:ring-honey-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-chocolate-900 text-cream-50 text-xs font-semibold rounded-xl hover:bg-chocolate-800 transition-colors"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p className="text-xs text-honey-600 font-medium bg-honey-50 p-2.5 rounded-xl border border-honey-200">
                {pincodeStatus}
              </p>
            )}
          </div>

        </div>

      </div>

      {/* Tabs / Specifications */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-blush-200 shadow-soft space-y-6">
        <h3 className="text-xl font-heading font-bold text-chocolate-900">Teddy Bear Specifications & Store Info</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-chocolate-700">
          {product.details.map((detail, i) => (
            <li key={i} className="flex items-center gap-2 p-3 bg-cream-50 rounded-xl border border-blush-100">
              <span className="w-2 h-2 rounded-full bg-honey-500 shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Related Teddy Bears */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <h3 className="text-2xl font-heading font-bold text-chocolate-900">More Teddy Bears You May Like</h3>
          <ProductGrid products={relatedProducts} />
        </div>
      )}

    </div>
  );
};
