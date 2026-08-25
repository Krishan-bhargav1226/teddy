import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Truck, Send, Check, MessageCircle, MapPin, Phone } from 'lucide-react';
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
    <footer className="bg-chocolate-900 text-cream-100 pt-16 pb-12 mt-20 border-t border-chocolate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Trust Badges Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 mb-12 border-b border-chocolate-800">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-chocolate-800/40">
            <div className="p-3 rounded-xl bg-honey-500/20 text-gold-400">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-cream-50 text-sm">Delivery Available All India</h4>
              <p className="text-xs text-cream-200/70 mt-0.5">Fast & safe delivery Pan India from Delhi market.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-chocolate-800/40">
            <div className="p-3 rounded-xl bg-blush-200/20 text-blush-200">
              <Heart className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-cream-50 text-sm">Super Soft & Huggable</h4>
              <p className="text-xs text-cream-200/70 mt-0.5">Best quality fur, premium filling & free heart pillow offers.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 rounded-2xl bg-chocolate-800/40">
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-400">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-semibold text-cream-50 text-sm">WhatsApp Orders: 9368219005</h4>
              <p className="text-xs text-cream-200/70 mt-0.5">Instant assistance & custom size ordering.</p>
            </div>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-blush-200 flex items-center justify-center text-xl">
                🧸
              </div>
              <span className="font-heading text-2xl font-bold text-cream-50">
                Gifts and Greetings
              </span>
            </div>
            <p className="text-xs text-cream-200/80 leading-relaxed max-w-sm">
              Delhi's Famous Gifting Market store for Teddy Bears & Soft Toys. Specializing in 3 Feet to 8 Feet giant bears and special Rakhi couple teddy offers!
            </p>
            
            {/* Newsletter Form */}
            <div className="pt-2">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-gold-400 mb-2">
                Join our Teddy Bear Offers Club
              </h5>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 text-xs py-2">
                  <Check className="w-4 h-4" />
                  <span>Thank you for subscribing! We will send you exclusive Delhi market offers.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                  <input
                    type="email"
                    placeholder="Enter your email or phone"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-chocolate-800 text-cream-50 border border-chocolate-700 placeholder:text-cream-200/50 focus:outline-none focus:ring-1 focus:ring-gold-400"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gold-400 hover:bg-gold-500 text-chocolate-900 font-semibold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                  >
                    <span>Join</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-cream-50 mb-4">Teddy Sizes</h4>
            <ul className="space-y-2.5 text-xs text-cream-200/80">
              <li><Link to="/shop?search=3" className="hover:text-gold-400 transition-colors">3 Feet Teddy (₹500)</Link></li>
              <li><Link to="/shop?search=4" className="hover:text-gold-400 transition-colors">4 Feet Teddy (₹600)</Link></li>
              <li><Link to="/shop?search=5" className="hover:text-gold-400 transition-colors">5 Feet Teddy (₹800)</Link></li>
              <li><Link to="/shop?search=6" className="hover:text-gold-400 transition-colors">6 Feet Teddy (₹1,000)</Link></li>
              <li><Link to="/shop?search=7" className="hover:text-gold-400 transition-colors">7 Feet Teddy (₹1,450)</Link></li>
              <li><Link to="/shop?search=8" className="hover:text-gold-400 transition-colors">8 Feet Teddy (₹1,900)</Link></li>
            </ul>
          </div>

          {/* Special Offers */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-cream-50 mb-4">Special Combos</h4>
            <ul className="space-y-2.5 text-xs text-cream-200/80">
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 1 (₹899)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 2 (₹1,199)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Couple Offer 3 (₹1,450)</Link></li>
              <li><Link to="/shop?category=couple-offers" className="hover:text-gold-400 transition-colors">Rakhi Special Combo</Link></li>
            </ul>
          </div>

          {/* Store Address from Flyer */}
          <div>
            <h4 className="font-heading font-semibold text-sm text-cream-50 mb-4">Delhi Store Location</h4>
            <p className="text-xs text-cream-200/80 leading-relaxed space-y-2">
              <span className="flex items-start gap-1.5">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Sadar Bazar, Delhi-6<br />(Near Teliwara Chowk)<br />Delhi's Famous Gifting Market</span>
              </span>
              <span className="flex items-center gap-1.5 pt-1">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${WHATSAPP_PHONE_NUMBER}`} className="font-bold text-cream-50 hover:underline">9368219005</a>
              </span>
              <span className="flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${WHATSAPP_PHONE_NUMBER}`} target="_blank" rel="noreferrer" className="text-emerald-400 font-bold hover:underline">WhatsApp: 9368219005</a>
              </span>
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-chocolate-800/80 text-center text-xs text-cream-200/60 flex flex-col sm:flex-row justify-between items-center gap-4">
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
