import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import type { Product, Category } from '../types';
import { ProductGrid } from '../features/product/ProductGrid';
import { CategoryTabs } from '../features/product/CategoryTabs';
import type { SortOption } from '../features/product/FilterBar';
import { FilterBar } from '../features/product/FilterBar';
import { Modal } from '../components/Modal';
import { PriceTag } from '../components/PriceTag';
import { Rating } from '../components/Rating';
import { Button } from '../components/Button';
import { SizeSelector } from '../features/product/SizeSelector';
import { useCartStore } from '../store/cartStore';
import { useToast } from '../components/Toast';
import { ShoppingBag, Heart } from 'lucide-react';
import { triggerAddToCartConfetti } from '../utils/confetti';
import { useWishlistStore } from '../store/wishlistStore';


export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCategory = (searchParams.get('category') as Category) || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(3000);

  // Quick View Modal state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);

  const { addItem } = useCartStore();
  const { showToast } = useToast();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    const cat = searchParams.get('category') as Category;
    const search = searchParams.get('search');
    if (cat) setSelectedCategory(cat);
    if (search !== null) setSearchQuery(search);
  }, [searchParams]);

  const handleCategoryChange = (cat: Category | 'all') => {
    setSelectedCategory(cat);
    if (cat === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (p.category !== selectedCategory) return false;
      }

      // Price filter
      if (p.price > maxPrice) return false;

      // Search filter (name, tag, unique ID, SKU, color, sizeText, details)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const qClean = q.replace(/[^a-z0-9]/g, '');
        const qFtToFeet = q.replace(/(\d+)ft/g, '$1 feet');
        const qFeetToFt = q.replace(/(\d+)\s*feet/g, '$1ft');

        const checkText = (text?: string) => {
          if (!text) return false;
          const lower = text.toLowerCase();
          const clean = lower.replace(/[^a-z0-9]/g, '');
          return (
            lower.includes(q) ||
            lower.includes(qFtToFeet) ||
            lower.includes(qFeetToFt) ||
            clean.includes(qClean)
          );
        };

        const matchName = checkText(p.name);
        const matchId = checkText(p.id);
        const matchSku = checkText(p.sku);
        const matchDesc = checkText(p.description);
        const matchSize = checkText(p.sizeText);
        const matchColor = checkText(p.color);
        const matchCategory = checkText(p.category);
        const matchTags = p.tags.some((t) => checkText(t));
        const matchDetails = p.details.some((d) => checkText(d));
        const matchVariants = p.variants?.some((v) => checkText(v.id) || checkText(v.name));

        if (!matchName && !matchId && !matchSku && !matchDesc && !matchSize && !matchColor && !matchCategory && !matchTags && !matchDetails && !matchVariants) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortOption === 'price-low') return a.price - b.price;
      if (sortOption === 'price-high') return b.price - a.price;
      if (sortOption === 'rating') return b.rating - a.rating;
      if (sortOption === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isBestseller ? 1 : 0) - (a.isBestseller ? 1 : 0);
    });
  }, [selectedCategory, maxPrice, searchQuery, sortOption]);

  const handleOpenQuickView = (product: Product) => {
    setQuickViewProduct(product);
    setSelectedVariant(product.variants ? product.variants[0] : null);
  };

  const handleAddToCartQuick = (e: React.MouseEvent) => {
    if (!quickViewProduct) return;
    const rect = e.currentTarget.getBoundingClientRect();
    triggerAddToCartConfetti(
      (rect.left + rect.width / 2) / window.innerWidth,
      (rect.top + rect.height / 2) / window.innerHeight
    );
    addItem(quickViewProduct, selectedVariant || undefined, 1);
    showToast('cart', 'Added to Cart!', `${quickViewProduct.name} added.`);
    setQuickViewProduct(null);
  };

  const handleBuyNowQuick = () => {
    if (!quickViewProduct) return;
    addItem(quickViewProduct, selectedVariant || undefined, 1);
    setQuickViewProduct(null);
    navigate('/checkout');
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Page Title Header */}
      <div className="text-center max-w-xl mx-auto space-y-2 py-4">
        <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate-900">
          Teddy Bear Collection
        </h1>
        <p className="text-xs sm:text-sm text-chocolate-600">
          Browse unique teddy bear models from 1ft mini huggers to 8ft mammoth giant bears. Every model includes a unique WhatsApp product ID!
        </p>

        {/* Prominent GIFT10 Offer Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-400 via-gold-400 to-amber-400 text-chocolate-950 text-xs font-bold shadow-md border border-gold-300 mt-2">
          <span>🎉 Special Offer: Use Coupon <strong className="font-mono bg-chocolate-950 text-gold-300 px-2 py-0.5 rounded-lg text-xs">GIFT10</strong> for 10% OFF!</span>
        </div>
      </div>

      {/* Category Pill Tabs */}
      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
      />

      {/* Search, Filter, Sort Controls */}
      <FilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortOption={sortOption}
        onSortChange={setSortOption}
        maxPrice={maxPrice}
        onMaxPriceChange={setMaxPrice}
        onResetFilters={() => {
          setSearchQuery('');
          setSelectedCategory('all');
          setMaxPrice(3000);
          setSortOption('featured');
          setSearchParams({});
        }}
        totalResults={filteredProducts.length}
      />

      {/* Product Grid */}
      <ProductGrid products={filteredProducts} onQuickView={handleOpenQuickView} />

      {/* Quick View Modal */}
      {quickViewProduct && (
        <Modal
          isOpen={Boolean(quickViewProduct)}
          onClose={() => setQuickViewProduct(null)}
          maxWidth="lg"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="aspect-square rounded-2xl overflow-hidden bg-cream-100 relative">
              <img
                src={quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-chocolate-900 text-gold-400 text-xs font-mono font-bold px-2.5 py-1 rounded-xl shadow-md border border-gold-500/40">
                ID: {selectedVariant ? selectedVariant.id : quickViewProduct.id}
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[11px] font-semibold uppercase text-honey-600 tracking-wider">
                  {quickViewProduct.color} Bear
                </span>
                <h3 className="font-heading text-xl font-bold text-chocolate-900 mt-1">
                  {quickViewProduct.name}
                </h3>
                <Rating rating={quickViewProduct.rating} reviewCount={quickViewProduct.reviewCount} className="mt-1" />
              </div>

              <PriceTag
                price={selectedVariant ? selectedVariant.price : quickViewProduct.price}
                originalPrice={selectedVariant ? selectedVariant.originalPrice : quickViewProduct.originalPrice}
                size="lg"
              />

              <p className="text-xs text-chocolate-700 leading-relaxed">
                {quickViewProduct.description}
              </p>

              {quickViewProduct.variants && (
                <SizeSelector
                  variants={quickViewProduct.variants}
                  selectedVariant={selectedVariant}
                  onSelectVariant={setSelectedVariant}
                />
              )}

              <div className="pt-3 space-y-2">
                <Button
                  variant="gold"
                  size="md"
                  onClick={handleBuyNowQuick}
                  className="w-full text-xs font-semibold shadow-gold-glow"
                  leftIcon={<ShoppingBag className="w-4 h-4" />}
                >
                  Buy Now
                </Button>

                <div className="flex gap-2">
                  <Button
                    variant="blush"
                    size="md"
                    className="flex-1"
                    leftIcon={<ShoppingBag className="w-4 h-4" />}
                    onClick={handleAddToCartQuick}
                  >
                    Add to Cart
                  </Button>

                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => {
                      toggleWishlist(quickViewProduct);
                      showToast('wishlist', 'Updated Wishlist');
                    }}
                  >
                    <Heart className={`w-4 h-4 ${isInWishlist(quickViewProduct.id) ? 'fill-blush-500 text-blush-500' : ''}`} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
