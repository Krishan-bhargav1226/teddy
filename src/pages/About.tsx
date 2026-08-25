import React from 'react';
import { Gift, Heart, Truck, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { useNavigate } from 'react-router-dom';

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto space-y-16">
      
      {/* Story Banner */}
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blush-100 text-xs font-semibold text-honey-600">
          <Sparkles className="w-3.5 h-3.5 text-gold-500" />
          <span>Our Boutique Story</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-heading font-bold text-chocolate-900 leading-tight">
          Crafting Unforgettable Moments <br />
          <span className="gold-gradient-text">One Hug at a Time</span>
        </h1>
        <p className="text-sm sm:text-base text-chocolate-700 max-w-2xl mx-auto leading-relaxed">
          Founded with a passion for celebratory gift-giving, Gift & Greetings brings together ultra-soft plush teddy bears, artisanal chocolates, preserved botanical blooms, and personalized keepsakes.
        </p>
      </div>

      {/* Values Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-3xl border border-blush-200 shadow-soft text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-blush-100 text-blush-500 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 fill-blush-500" />
          </div>
          <h3 className="font-heading font-bold text-chocolate-900 text-base">Handcrafted Quality</h3>
          <p className="text-xs text-chocolate-600 leading-relaxed">
            Every teddy bear features hypoallergenic eco-fill fur, hand-stitched details, and a woven satin bow.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-blush-200 shadow-soft text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-honey-100 text-honey-600 flex items-center justify-center mx-auto">
            <Gift className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-chocolate-900 text-base">Boutique Packaging</h3>
          <p className="text-xs text-chocolate-600 leading-relaxed">
            Wrapped in blush rose silk tissue, sealed with gold wax, and accompanied by a custom handwritten message card.
          </p>
        </div>

        <div className="p-6 bg-white rounded-3xl border border-blush-200 shadow-soft text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-gold-300/20 text-gold-600 flex items-center justify-center mx-auto">
            <Truck className="w-6 h-6" />
          </div>
          <h3 className="font-heading font-bold text-chocolate-900 text-base">Nationwide Courier Partners</h3>
          <p className="text-xs text-chocolate-600 leading-relaxed">
            Partnered with BlueDart, Delhivery, DTDC, and India Post for reliable door-to-door delivery.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-chocolate-900 via-honey-900 to-chocolate-900 text-cream-50 p-8 sm:p-12 rounded-3xl text-center space-y-4 shadow-hover">
        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-cream-50">
          Ready to Send Warmth & Smiles?
        </h2>
        <p className="text-xs sm:text-sm text-cream-200/80 max-w-md mx-auto">
          Explore our collection today and use promo code GIFT10 for 10% off your order.
        </p>
        <Button
          variant="gold"
          size="lg"
          onClick={() => navigate('/shop')}
          className="shadow-gold-glow"
        >
          Explore Catalog Now
        </Button>
      </div>

    </div>
  );
};
