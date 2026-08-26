import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, MessageCircle, Tag, Check } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [couponCopied, setCouponCopied] = useState(false);

  const { getItemCount, setDrawerOpen, applyCoupon } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();

  const cartCount = getItemCount();
  const wishlistCount = wishlistItems.length;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const handleApplyGift10 = () => {
    applyCoupon('GIFT10');
    navigator.clipboard?.writeText('GIFT10');
    setCouponCopied(true);
    setTimeout(() => setCouponCopied(false), 3000);
  };

  // Nav links matching active product categories
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'All Bears 🧸', path: '/shop' },
    { name: '1ft Bears', path: '/shop?category=1-feet-bears' },
    { name: '2ft Bears', path: '/shop?category=2-feet-bears' },
    { name: '3ft Bears', path: '/shop?category=3-feet-bears' },
    { name: '4ft Bears', path: '/shop?category=4-feet-bears' },
    { name: '5ft-8ft Bears 👑', path: '/shop?category=feet-bears' },
    { name: 'Couple Offers 💖', path: '/shop?category=couple-offers' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-cream-100/95 backdrop-blur-md border-b border-blush-200/60 transition-all">
      {/* Top Announcement Ribbon - Ultra Sleek & Compact on Mobile */}
      <div className="bg-gradient-to-r from-chocolate-950 via-honey-900 to-chocolate-950 text-cream-50 py-1 px-3 text-[11px] sm:text-xs font-medium flex items-center justify-between sm:justify-center gap-2 sm:gap-4 overflow-hidden border-b border-gold-500/20">
        
        {/* Left: Location & Delivery */}
        <div className="flex items-center gap-1.5 truncate">
          <Sparkles className="w-3 h-3 text-gold-400 shrink-0 animate-pulse" />
          <span className="truncate">
            <strong className="text-gold-300 font-bold">Delhi Hub</strong> • Sadar Bazar | Pan India Delivery
          </span>
        </div>

        {/* Center: Prominent GIFT10 Coupon Badge with 1-Click Apply */}
        <button
          onClick={handleApplyGift10}
          title="Click to apply GIFT10 coupon code"
          className="shrink-0 bg-gradient-to-r from-gold-400 to-amber-300 text-chocolate-950 px-2 py-0.5 rounded-full font-bold text-[10px] sm:text-[11px] shadow-sm hover:scale-105 transition-transform flex items-center gap-1 cursor-pointer border border-gold-200"
        >
          <Tag className="w-3 h-3 fill-chocolate-950 text-gold-400" />
          <span>{couponCopied ? 'Applied!' : 'Code: GIFT10 (10% OFF)'}</span>
          {couponCopied ? <Check className="w-3 h-3 text-emerald-900 font-extrabold" /> : <Sparkles className="w-2.5 h-2.5" />}
        </button>

        {/* Right: WhatsApp Contact */}
        <a
          href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=Hi!%20I%20want%20to%20order%20a%20teddy%20bear.`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-300 font-bold hover:underline flex items-center gap-1 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30 shrink-0"
        >
          <MessageCircle className="w-3 h-3 fill-emerald-300 shrink-0" />
          <span className="hidden xs:inline">WhatsApp:</span>
          <span>9368219005</span>
        </a>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-blush-200 flex items-center justify-center text-lg sm:text-xl shadow-sm group-hover:scale-105 transition-transform shrink-0">
              🧸
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-base sm:text-2xl font-bold text-chocolate-900 tracking-tight leading-none group-hover:text-honey-600 transition-colors">
                Gifts & Greetings
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-honey-600 font-semibold mt-0.5">
                Delhi Teddy Bear Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = location.pathname + location.search === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-xs font-semibold transition-colors hover:text-honey-600 py-1 ${
                    isActive
                      ? 'text-honey-600 border-b-2 border-honey-500'
                      : 'text-chocolate-800'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities: Search, Wishlist, Cart Drawer */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Desktop Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Search size, color, offer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-44 xl:w-52 pl-9 pr-4 py-2 text-xs rounded-full bg-white/80 border border-blush-200 text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-2 focus:ring-honey-400 transition-all shadow-inner"
              />
              <Search className="w-4 h-4 text-chocolate-400 absolute left-3 pointer-events-none" />
            </form>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="p-1.5 sm:p-2 rounded-2xl text-chocolate-800 hover:bg-blush-100 hover:text-blush-500 transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blush-500 text-white text-[9px] sm:text-[10px] font-bold flex items-center justify-center shadow-sm animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-2xl bg-honey-500 hover:bg-honey-600 text-white shadow-md hover:shadow-lg transition-all transform active:scale-95"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline text-xs font-semibold">Cart</span>
              {cartCount > 0 && (
                <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white text-chocolate-900 text-[10px] sm:text-xs font-extrabold flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-1.5 sm:p-2 rounded-2xl text-chocolate-800 hover:bg-blush-100 transition-colors"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-cream-50 border-b border-blush-200 px-4 py-4 space-y-4 animate-slide-up shadow-xl">
          
          {/* Prominent GIFT10 Banner in Mobile Drawer */}
          <div
            onClick={handleApplyGift10}
            className="p-3 bg-gradient-to-r from-gold-400 via-amber-300 to-gold-400 rounded-2xl text-chocolate-950 flex items-center justify-between shadow-sm cursor-pointer border border-gold-300"
          >
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-chocolate-950 fill-chocolate-950" />
              <div>
                <strong className="text-xs font-heading font-extrabold block">SPECIAL COUPON: GIFT10</strong>
                <span className="text-[10px] font-semibold text-chocolate-900">Get 10% OFF on all teddy orders!</span>
              </div>
            </div>
            <span className="text-xs font-bold bg-chocolate-900 text-gold-300 px-2.5 py-1 rounded-xl shrink-0">
              {couponCopied ? 'Applied!' : 'Apply Code'}
            </span>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search by size or color..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl bg-white border border-blush-200 text-chocolate-900"
            />
            <Search className="w-4 h-4 text-chocolate-400 absolute left-3 top-3" />
          </form>

          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-semibold text-chocolate-900 hover:bg-blush-100 transition-colors flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="text-chocolate-400 text-xs">→</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

