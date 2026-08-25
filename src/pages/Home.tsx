import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Gift, Sparkles, ArrowRight, Star, MessageCircle, Zap } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { ProductGrid } from '../features/product/ProductGrid';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';

import { formatPrice } from '../utils/formatters';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller);
  const [selectedSize, setSelectedSize] = useState('all');

  const handleSizeFilter = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedSize !== 'all') {
      navigate(`/shop?search=${selectedSize}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <div className="space-y-16 sm:space-y-24">
      
      {/* 1. HERO BANNER SECTION WITH 3D PERSPECTIVE */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blush-100 via-cream-100 to-blush-50 p-6 sm:p-12 lg:p-16 border border-blush-200/80 shadow-3d-lg perspective-1000">
        {/* Floating 3D background blur elements */}
        <div className="absolute top-10 left-10 w-40 h-40 bg-gold-400/20 rounded-full blur-3xl pointer-events-none animate-float-3d" />
        <div className="absolute bottom-10 right-10 w-60 h-60 bg-blush-300/30 rounded-full blur-3xl pointer-events-none animate-float-3d" style={{ animationDelay: '2s' }} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center relative z-10">
          
          <div className="space-y-6 max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-blush-200 text-xs font-semibold text-honey-600 shadow-sm animate-glow-3d">
              <Sparkles className="w-4 h-4 text-gold-500 animate-pulse" />
              <span>Boutique Teddy Bear Specialists • Sadar Bazar Delhi</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-chocolate-900 leading-[1.15] tracking-tight">
              Warm Cuddles, <br />
              <span className="gold-gradient-text">Unique 3D Teddy Bears</span>
            </h1>

            <p className="text-sm sm:text-base text-chocolate-700 leading-relaxed">
              Explore our boutique collection of handcrafted teddy bears in giant life-sizes (3ft to 8ft), romantic heart offers, and costume scholars. Every bear includes a unique WhatsApp product ID for instant delivery inquiry!
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="gold"
                size="lg"
                onClick={() => navigate('/shop')}
                leftIcon={<Gift className="w-5 h-5 text-chocolate-900" />}
                className="shadow-gold-glow shine-effect"
              >
                Browse All Teddy Bears
              </Button>

              <a
                href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=Hi!%20I%20want%20to%20order%20a%20custom%20teddy%20bear.`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold text-sm shadow-3d hover:shadow-glow flex items-center gap-2 transition-all transform active:scale-95 shine-effect"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            {/* Quick Trust Highlights */}
            <div className="pt-6 border-t border-blush-200/80 grid grid-cols-3 gap-4 text-chocolate-800 text-xs font-medium">
              <div className="flex items-center gap-2">
                <span className="text-lg">🧸</span>
                <span>Hypoallergenic Fur</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">🆔</span>
                <span>Unique Product IDs</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg">⚡</span>
                <span>Express Delhi Shipping</span>
              </div>
            </div>
          </div>

          {/* Hero Featured 3D Interactive Card Visual */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-md">
              <div className="relative aspect-square rounded-3xl overflow-hidden shadow-3d-lg border-4 border-white/90 group bg-cream-100">
                <img
                  src="/images/hero_featured_teddy.png"
                  alt="Honey Cuddle Giant Teddy Bear"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Floating 3D Badge */}
                <div className="absolute top-4 left-4 z-20 translate-z-30 bg-chocolate-900/90 text-gold-400 text-xs font-mono font-bold px-3 py-1.5 rounded-xl shadow-lg border border-gold-500/50 backdrop-blur-md flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-gold-400 animate-bounce" />
                  <span>3D Interactive Model</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 glass-panel p-4 rounded-2xl flex items-center justify-between translate-z-40 shadow-3d">
                  <div>
                    <h4 className="text-xs font-heading font-bold text-chocolate-900">Honey Cuddle Giant Bear</h4>
                    <p className="text-[11px] text-chocolate-600">Available in 3ft, 4ft, 5ft, 6ft & 8ft sizes</p>
                  </div>
                  <span className="text-sm font-bold text-honey-600 bg-white/90 px-3 py-1 rounded-xl shadow-sm">
                    {formatPrice(500)}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. CATEGORY TILES SECTION WITH 3D CARDS */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-honey-600">Teddy Bear Styles</span>
          <h2 className="text-3xl font-heading font-bold text-chocolate-900">Choose Your Favorite Bear Design</h2>
          <p className="text-xs sm:text-sm text-chocolate-600">From giant 8ft life-size bears to romantic heart pillows and costume scholars.</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORIES.map((cat) => (
            <div key={cat.id} className="h-full">
              <Link
                to={`/shop?category=${cat.id}`}
                className="group relative rounded-3xl overflow-hidden shadow-3d hover:shadow-3d-lg transition-all duration-300 bg-white border border-blush-200 flex flex-col h-full"
              >
                <div className="aspect-[4/3] overflow-hidden bg-cream-100 relative">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-base shadow-sm translate-z-20">
                    {cat.icon}
                  </div>
                </div>
                <div className="p-4 text-center flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-chocolate-900 group-hover:text-honey-600 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-chocolate-500 mt-1 line-clamp-2">
                      {cat.description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SIZE FINDER ASSISTANT WITH 3D CARD */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-blush-200 shadow-3d">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-honey-600">Teddy Bear Size Guide</span>
            <h3 className="text-2xl font-heading font-bold text-chocolate-900">Find By Size (3ft to 8ft)</h3>
            <p className="text-xs text-chocolate-600">Filter models instantly by height requirement.</p>
          </div>

          <form onSubmit={handleSizeFilter} className="lg:col-span-2 flex flex-col sm:flex-row gap-3">
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="flex-1 px-4 py-3 text-xs sm:text-sm rounded-2xl bg-cream-50 border border-blush-200 text-chocolate-900 focus:outline-none focus:ring-2 focus:ring-honey-400 font-medium cursor-pointer"
            >
              <option value="all">Filter by Teddy Bear Size...</option>
              <option value="1ft">1 Feet Bear (₹450)</option>
              <option value="2ft">2 Feet Bear (₹550)</option>
              <option value="3ft">3 Feet Bear (₹649)</option>
              <option value="4ft">4 Feet Bear (₹999)</option>
              <option value="5ft">5 Feet Bear (₹800)</option>
              <option value="6ft">6 Feet Bear (₹1,000)</option>
              <option value="7ft">7 Feet Bear (₹1,450)</option>
              <option value="8ft">8 Feet Mammoth Bear (₹1,900)</option>
            </select>

            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              Filter Bears Now
            </Button>
          </form>
        </div>
      </section>

      {/* 4. BESTSELLERS GRID */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-honey-600">Most Hugged</span>
            <h2 className="text-3xl font-heading font-bold text-chocolate-900">Bestselling Teddy Bears</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs font-semibold text-honey-600 hover:text-honey-700 underline flex items-center gap-1"
          >
            <span>View All Teddy Bears</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ProductGrid products={bestsellers} />
      </section>

      {/* 5. WHATSAPP DIRECT ORDER CALLOUT BANNER WITH 3D GLASS CARD */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-emerald-900 via-emerald-800 to-chocolate-900 text-cream-50 p-8 sm:p-12 shadow-3d-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <Badge variant="gold">Unique Product ID WhatsApp Integration</Badge>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-cream-50">
              Need a Custom Teddy Bear Recommendation?
            </h3>
            <p className="text-xs sm:text-sm text-cream-200/90 leading-relaxed">
              Every teddy bear model in our catalog is assigned a unique product ID (e.g. <code>TEDDY-101</code>, <code>TEDDY-102</code>). Click the WhatsApp button on any item to send an instant pre-filled order inquiry!
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=Hi!%20I%20want%20to%20order%20a%20teddy%20bear.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-400 hover:bg-gold-500 text-chocolate-900 font-bold text-sm rounded-2xl shadow-gold-glow transition-all shine-effect"
            >
              <MessageCircle className="w-5 h-5 fill-chocolate-900 text-gold-400" />
              <span>Chat with Sales Agent on WhatsApp</span>
            </a>
          </div>

          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <div className="p-6 rounded-3xl glass-panel text-chocolate-900 space-y-3 w-full shadow-3d">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                  <span>Customer WhatsApp Feedback</span>
                </div>
                <p className="text-xs italic text-chocolate-800 leading-relaxed">
                  "I sent the unique product ID `TEDDY-101-36` on WhatsApp and placed the order in under 2 minutes! Arrived beautifully gift wrapped."
                </p>
                <div className="text-[11px] font-semibold text-chocolate-900 pt-2 border-t border-blush-200">
                  — Sneha & Rohan Patel, Ahmedabad
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
