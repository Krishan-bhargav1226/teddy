import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { CartDrawer } from '../features/cart/CartDrawer';
import { ToastProvider } from '../components/Toast';
import { ChatbotWidget } from '../components/ChatbotWidget';

export const MainLayout: React.FC = () => {
  return (
    <ToastProvider>
      <div className="flex flex-col min-h-screen bg-cream-100 font-sans selection:bg-blush-200">
        <Header />
        <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </main>
        <Footer />
        <CartDrawer />
        <ChatbotWidget />
      </div>
    </ToastProvider>
  );
};
