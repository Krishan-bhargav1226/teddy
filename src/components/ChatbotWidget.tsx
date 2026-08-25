import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../utils/whatsapp';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: { label: string; action: string }[];
}

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Namaste! 🙏 Welcome to Gifts and Greetings Delhi! How can I help you pick the perfect Teddy Bear today?',
      options: [
        { label: '💰 Show 3ft to 8ft Prices', action: 'prices' },
        { label: '💖 Couple Offers & Free Pillow', action: 'couples' },
        { label: '📍 Delhi Store Address', action: 'address' },
        { label: '📲 Order on WhatsApp (9368219005)', action: 'whatsapp' },
      ],
    },
  ]);

  const handleOptionClick = (action: string, label: string) => {
    // Add user message
    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text: label };
    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      let botResponse: ChatMessage;

      if (action === 'prices') {
        botResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: `🧸 *GIFTS & GREETINGS DELHI PRICE LIST*:\n• 3 Feet Teddy Bear — ₹500 Only\n• 4 Feet Teddy Bear — ₹600 Only\n• 5 Feet Teddy Bear — ₹800 Only\n• 6 Feet Teddy Bear — ₹1,000 Only\n• 7 Feet Teddy Bear — ₹1,450 Only\n• 8 Feet Mammoth Bear — ₹1,900 Only\n\nAll sizes available in Pink, Cream, Red & Brown!`,
          options: [
            { label: '📲 Order via WhatsApp', action: 'whatsapp' },
            { label: '💖 Show Couple Offers', action: 'couples' },
          ],
        };
      } else if (action === 'couples') {
        botResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: `💖 *SPECIAL COUPLE TEDDY OFFERS*:\n• Couple Offer 1 (2.5ft Each Pair) — ₹899\n• Couple Offer 2 (3ft Sweater Pair) — ₹1,199\n• Couple Offer 3 (6ft + 4ft Giant Pair) — ₹1,450\n\n✨ *SPECIAL BONUS*: FREE Premium Red "Love" Heart Pillow with EVERY Couple Teddy Purchase!`,
          options: [
            { label: '📲 Order Couple Pair on WhatsApp', action: 'whatsapp' },
            { label: '💰 Show Size Prices', action: 'prices' },
          ],
        };
      } else if (action === 'address') {
        botResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: `📍 *OUR DELHI STORE LOCATION*:\nSadar Bazar, Delhi-6\n(Near Teliwara Chowk)\nDelhi's Famous Gifting Market\n\n📞 Phone / WhatsApp: 9368219005\n🚚 Fast & Safe Delivery Available All India (Pan India)!`,
          options: [
            { label: '📲 Chat on WhatsApp Now', action: 'whatsapp' },
          ],
        };
      } else {
        window.open(`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=Hi!%20I%20want%20to%20inquire%20about%20a%20teddy%20bear.`, '_blank');
        botResponse = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: 'Opening WhatsApp chat with our Delhi sales agent (9368219005)... 📲',
        };
      }

      setMessages((prev) => [...prev, botResponse]);
    }, 400);
  };

  const handleSendCustomText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const text = input.trim();
    setInput('');
    const userMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);

    // Open WhatsApp directly with typed message
    setTimeout(() => {
      window.open(`https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: `Redirecting your question "${text}" to our WhatsApp assistant at 9368219005! 📲`,
        },
      ]);
    }, 400);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-hover flex items-center gap-2.5 transition-all transform hover:scale-105 active:scale-95 group border-2 border-white"
          aria-label="Open Teddy Chat Assistant"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-lg">
            🧸
          </div>
          <span className="text-xs font-extrabold pr-1">Chat Assistant</span>
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-400 rounded-full border-2 border-white animate-pulse" />
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] bg-cream-50 rounded-3xl shadow-2xl border-2 border-blush-200 overflow-hidden flex flex-col h-[500px] animate-slide-up">
          
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-chocolate-900 via-honey-900 to-chocolate-900 text-cream-50 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gold-400/20 text-gold-400 flex items-center justify-center text-lg border border-gold-400/40">
                🧸
              </div>
              <div>
                <h4 className="font-heading font-bold text-sm text-cream-50">Teddy Assistant</h4>
                <p className="text-[10px] text-emerald-300 font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Delhi Store Online (9368219005)</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-chocolate-800 text-cream-200 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] whitespace-pre-line leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-honey-500 text-white rounded-br-none font-medium'
                      : 'bg-white text-chocolate-900 border border-blush-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>

                {/* Option Buttons */}
                {msg.options && msg.options.length > 0 && (
                  <div className="flex flex-col gap-1.5 mt-2 w-full max-w-[85%]">
                    {msg.options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleOptionClick(opt.action, opt.label)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-blush-100 hover:bg-blush-200 text-chocolate-900 font-semibold text-[11px] transition-colors border border-blush-200 flex items-center justify-between group"
                      >
                        <span>{opt.label}</span>
                        <span className="text-honey-600 group-hover:translate-x-0.5 transition-transform">→</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Chat Footer Form */}
          <form onSubmit={handleSendCustomText} className="p-3 bg-white border-t border-blush-200 flex gap-2">
            <input
              type="text"
              placeholder="Ask a question or type your size..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-cream-50 border border-blush-200 text-chocolate-900 placeholder:text-chocolate-400 focus:outline-none focus:ring-1 focus:ring-honey-400"
            />
            <button
              type="submit"
              className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition-colors shrink-0"
              title="Send to WhatsApp"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
