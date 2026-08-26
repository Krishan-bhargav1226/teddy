import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from '../features/cart/CartDrawer';
import { ToastProvider } from '../components/Toast';
import { ChatbotWidget } from '../components/ChatbotWidget';
import { FloatingCartButton } from '../components/FloatingCartButton';

export const MainLayout: React.FC = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, search]);

  return (
    <ToastProvider>
      <div className="flex flex-col min-h-screen bg-cream-100 font-sans selection:bg-blush-200">
        <Header />
        <main className="flex-grow max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
        <ChatbotWidget />
        <FloatingCartButton />
      </div>
    </ToastProvider>
  );
};
