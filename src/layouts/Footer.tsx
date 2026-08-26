import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Truck, Send, Check, MessageCircle, MapPin, Phone, Sparkles } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-chocolate-950 text-cream-100 pt-10 sm:pt-16 pb-8 sm:pb-12 mt-10 sm:mt-20 border-t border-chocolate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6 pb-8 sm:pb-12 mb-8 sm:mb-12 border-b border-chocolate-800/80">
          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-chocolate-900/60 border border-chocolate-800/60">
            <div className="p-2.5 rounded-xl bg-honey-500/20 text-gold-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-cream-50 text-xs sm:text-sm">Delivery Available All India</h4>
              <p className="text-[11px] text-cream-200/70 mt-0.5">Fast & safe delivery Pan India from Delhi market.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-chocolate-900/60 border border-chocolate-800/60">
            <div className="p-2.5 rounded-xl bg-blush-200/20 text-blush-200 shrink-0">
              <Heart className="w-5 h-5 fill-blush-200" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-cream-50 text-xs sm:text-sm">Super Soft & Huggable</h4>
              <p className="text-[11px] text-cream-200/70 mt-0.5">Best quality fur, premium filling & free heart pillow offers.</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-chocolate-900/60 border border-chocolate-800/60">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400 shrink-0">
              <MessageCircle className="w-5 h-5 fill-emerald-400 text-chocolate-900" />
            </div>
            <div>
              <h4 className="font-heading font-bold text-cream-50 text-xs sm:text-sm">WhatsApp: 9368219005</h4>
              <p className="text-[11px] text-cream-200/70 mt-0.5">Instant assistance & custom size ordering.</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns - 2 Columns on Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-10 mb-10 sm:mb-16">
          
          {/* Brand Info & Newsletter */}
          <div className="col-span-2 space-y-3 sm:space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-2xl bg-blush-200 flex items-center justify-center text-lg sm:text-xl shrink-0">
                🧸
              </div>
              <span className="font-heading text-xl sm:text-2xl font-bold text-cream-50">
                Gifts and Greetings
              </span>
            </div>
            <p className="text-xs text-cream-200/80 leading-relaxed max-w-sm">
              Delhi's Famous Gifting Market store for Teddy Bears & Soft Toys. Specializing in 3 Feet to 8 Feet giant bears and special Rakhi couple teddy offers!
            </p>
            
            {/* Newsletter Form */}
            <div className="pt-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-gold-400 mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-gold-400" />
                <span>Join our Teddy Bear Offers Club</span>
              </h5>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 text-xs py-1.5">
                  <Check className="w-4 h-4" />
                  <span>Thank you for subscribing! We will send you exclusive Delhi market offers.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col xs:flex-row gap-2 max-w-sm">
                  <input
                    type="email"
                    placeholder="Enter your email or phone"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-3 py-2 text-xs rounded-xl bg-chocolate-900 text-cream-50 border border-chocolate-700 placeholder:text-cream-200/50 focus:outline-none focus:ring-1 focus:ring-gold-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-chocolate-950 font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Join</span>
                    <Send className="w-3 h-3" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links (Col 1 on mobile) */}
          <div className="col-span-1">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-cream-50 mb-3 uppercase tracking-wider text-gold-400">Teddy Sizes</h4>
            <ul className="space-y-2 text-xs text-cream-200/80">
              <li><Link to="/shop?search=3" className="hover:text-gold-400 transition-colors">3 Feet Teddy (₹500)</Link></li>
              <li><Link to="/shop?search=4" className="hover:text-gold-400 transition-colors">4 Feet Teddy (₹600)</Link></li>
              <li><Link to="/shop?search=5" className="hover:text-gold-400 transition-colors">5 Feet Teddy (₹800)</Link></li>
              <li><Link to="/shop?search=6" className="hover:text-gold-400 transition-colors">6 Feet Teddy (₹1,000)</Link></li>
              <li><Link to="/shop?search=7" className="hover:text-gold-400 transition-colors">7 Feet Teddy (₹1,450)</Link></li>
              <li><Link to="/shop?search=8" className="hover:text-gold-400 transition-colors">8 Feet Teddy (₹1,900)</Link></li>
            </ul>
          </div>

          {/* Special Offers (Col 2 on mobile) */}
          <div className="col-span-1">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-cream-50 mb-3 uppercase tracking-wider text-gold-400">Special Combos</h4>
            <ul className="space-y-2 text-xs text-cream-200/80">
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 1 (₹899)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 2 (₹1,199)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 3 (₹1,450)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Rakhi Special Combo</Link></li>
            </ul>
          </div>

          {/* Store Address */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="font-heading font-bold text-xs sm:text-sm text-cream-50 mb-3 uppercase tracking-wider text-gold-400">Delhi Store Hub</h4>
            <div className="text-xs text-cream-200/80 leading-relaxed space-y-2">
              <span className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Sadar Bazar, Delhi-6<br />(Near Teliwara Chowk)<br />Delhi's Famous Gifting Market</span>
              </span>
              <span className="flex items-center gap-1.5 pt-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`tel:${WHATSAPP_PHONE_NUMBER}`} className="font-bold text-cream-50 hover:underline">9368219005</a>
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}`} target="_blank" rel="noreferrer" className="text-emerald-400 font-bold hover:underline">WhatsApp: 9368219005</a>
              </span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-6 sm:pt-8 border-t border-chocolate-800/80 text-center text-[11px] sm:text-xs text-cream-200/60 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {new Date().getFullYear()} Gifts and Greetings, Delhi, India. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>Fast & Safe Delivery Pan India</span>
            <Heart className="w-3.5 h-3.5 text-blush-300 fill-blush-300 inline" />
          </p>
        </div>

      </div>
    </footer>
  );
};

