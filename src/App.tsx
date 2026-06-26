/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import LiveChat from './components/LiveChat';
import QuickViewModal from './components/QuickViewModal';
import CompareModal from './components/CompareModal';

// Pages
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import ProductDetails from './pages/ProductDetails';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import OrderTracking from './pages/OrderTracking';
import About from './pages/About';
import Contact from './pages/Contact';
import AdminPanel from './pages/AdminPanel';

function AppContent() {
  const { currentPage, currentTheme } = useApp();

  // Modal active states
  const [quickViewProduct, setQuickViewProduct] = useState<any | null>(null);
  const [compareBoardOpen, setCompareBoardOpen] = useState<boolean>(false);

  // Quick View helper triggered from cards or lists
  const handleQuickView = (product: any) => {
    setQuickViewProduct(product);
  };

  // Render active page based on routing state
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onQuickView={handleQuickView} />;
      case 'shop':
        return <ProductListing onQuickView={handleQuickView} />;
      case 'product-details':
        return <ProductDetails onQuickView={handleQuickView} />;
      case 'auth':
        return <Auth />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'dashboard':
        return <Dashboard onQuickView={handleQuickView} />;
      case 'tracking':
        return <OrderTracking />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <Home onQuickView={handleQuickView} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      currentTheme === 'dark' ? 'bg-slate-950 text-slate-150' : 'bg-[#FFF8E7]/10 text-slate-900'
    }`}>
      
      {/* 1. HEADER BRAND BAR */}
      <Header onOpenCompare={() => setCompareBoardOpen(true)} />

      {/* 2. DYNAMIC PAGE VIEWPORT */}
      <main className="flex-grow animate-fade-in">
        {renderPage()}
      </main>

      {/* 3. CORE BRAND FOOTER */}
      <Footer />

      {/* 4. CONCIERGE FLOATING LIVECHAT */}
      <LiveChat />

      {/* 5. SPEC COMPARE GRID MODAL */}
      {compareBoardOpen && (
        <CompareModal onClose={() => setCompareBoardOpen(false)} />
      )}

      {/* 6. CATALOG QUICKVIEW MODAL */}
      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct} 
          onClose={() => setQuickViewProduct(null)} 
        />
      )}

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
