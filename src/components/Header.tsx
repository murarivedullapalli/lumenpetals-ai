/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sun, Moon, ShoppingBag, Heart, RefreshCw, Bell, 
  User, Search, Menu, X, ArrowRight, Trash2 
} from 'lucide-react';

export default function Header() {
  const {
    currentPage, setCurrentPage,
    cart,
    wishlist,
    compareList,
    notifications, markNotificationsAsRead,
    searchQuery, setSearchQuery,
    products, setSelectedProductId,
    currentUser, logout,
    isDarkMode, toggleTheme
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter(n => !n.read).length;

  // Auto-suggestions filter
  const suggestions = searchQuery.trim()
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSuggestionClick = (prodId: string) => {
    setSelectedProductId(prodId);
    setCurrentPage('product-details');
    setSearchQuery('');
    setSearchFocused(false);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentPage('shop');
    setSearchFocused(false);
  };

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1E293B] text-white border-b border-slate-800 shadow-xl backdrop-blur transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo with Glowing Light Bulb + Flower Petal */}
          <div 
            id="lp-logo-header" 
            className="flex items-center gap-3 cursor-pointer group animate-fade-in"
            onClick={() => handleNav('home')}
          >
            <div className="relative w-11 h-11 flex items-center justify-center bg-gradient-to-tr from-[#F4B400] to-[#FFD700] rounded-full border border-amber-400/30 shadow-[0_0_15px_rgba(244,180,0,0.5)] overflow-visible">
              {/* Petal/Bulb Combined SVG */}
              <svg className="w-6 h-6 text-white z-10 filter drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                {/* Petal Outer Contour */}
                <path d="M12 2C8 6 4 10 4 14C4 18.4 7.6 22 12 22C16.4 22 20 18.4 20 14C20 10 16 6 12 2Z" fill="currentColor" fillOpacity="0.2" />
                {/* Light Filament inside petal */}
                <path d="M12 11V15M9.5 13H14.5" strokeLinecap="round" />
                {/* Rays */}
                <path d="M12 5V3M7.5 7.5L6 6M16.5 7.5L18 6M5 14H3M21 14H19" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-lg font-extrabold tracking-wider text-white uppercase leading-none">
                Lumen<span className="text-[#F4B400]">Petals</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#F4B400] mt-0.5 font-bold">
                Light of Life
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {['home', 'shop', 'about', 'contact', 'admin'].map((page) => (
              <button
                key={page}
                id={`nav-${page}`}
                onClick={() => handleNav(page)}
                className={`text-xs font-bold uppercase tracking-widest cursor-pointer hover:text-[#F4B400] transition-colors pb-1 ${
                  currentPage === page 
                    ? 'text-[#F4B400] border-b-2 border-[#F4B400]' 
                    : 'text-slate-200'
                }`}
              >
                {page === 'shop' ? 'Collection' : page}
              </button>
            ))}
          </nav>

          {/* Intelligent Search Bar */}
          <div className="hidden md:flex flex-1 max-w-sm relative">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search grand lighting..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                  className="w-full bg-[#161F30]/80 text-white pl-10 pr-4 py-2 rounded-full border border-slate-700/80 text-xs focus:outline-none focus:ring-1 focus:ring-[#F4B400] focus:border-transparent transition-all placeholder-slate-400"
                />
                <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-slate-400" />
              </div>
            </form>

            {/* Auto Suggestions Dropdown */}
            {searchFocused && suggestions.length > 0 && (
              <div className="absolute top-12 left-0 right-0 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
                <div className="p-2 border-b border-gray-100 dark:border-slate-700 text-[11px] font-mono uppercase text-slate-400">
                  Luxury Suggestions
                </div>
                {suggestions.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleSuggestionClick(p.id)}
                    className="flex items-center gap-3 p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors"
                  >
                    <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-md" referrerPolicy="no-referrer" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{p.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-amber-400/80 font-mono uppercase">{p.category}</span>
                    </div>
                    <div className="ml-auto text-xs font-bold text-slate-900 dark:text-white font-mono">
                      ${p.discountPrice ?? p.price}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Utilities */}
          <div className="flex items-center gap-4">
            
            {/* Theme switcher */}
            <button 
              onClick={toggleTheme}
              className="p-2 text-slate-200 hover:text-[#F4B400] transition-colors cursor-pointer"
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Compare board counter */}
            <button
              onClick={() => handleNav('shop')}
              className="p-2 text-slate-200 hover:text-[#F4B400] relative cursor-pointer"
              title="Comparison Board"
            >
              <RefreshCw className="w-5 h-5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-bounce">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => handleNav('dashboard')}
              className="p-2 text-slate-200 hover:text-red-400 transition-colors relative cursor-pointer"
              title="My Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Notifications Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  setUserDropdownOpen(false);
                }}
                className="p-2 text-slate-200 hover:text-[#F4B400] transition-colors relative cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">Live Notifications</span>
                    <button 
                      onClick={() => {
                        markNotificationsAsRead();
                        setNotifDropdownOpen(false);
                      }}
                      className="text-[10px] text-[#F4B400] hover:underline font-mono"
                    >
                      Mark all read
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-400">No current system updates.</div>
                    ) : (
                      notifications.map(n => (
                        <div 
                          key={n.id} 
                          className={`p-3 border-b border-gray-50/50 dark:border-slate-700/50 flex flex-col gap-1 transition-colors ${
                            !n.read ? 'bg-amber-50/30 dark:bg-amber-500/5' : ''
                          }`}
                        >
                          <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">{n.title}</span>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">{n.message}</span>
                          <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono mt-1">{n.date}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={() => handleNav('cart')}
              className="p-2 text-slate-700 dark:text-slate-300 hover:text-[#F4B400] transition-colors relative flex items-center cursor-pointer"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-slate-900 dark:bg-amber-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {cart.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              )}
            </button>

            {/* User Session Switcher / Dashboard */}
            <div className="relative">
              <button
                onClick={() => {
                  setUserDropdownOpen(!userDropdownOpen);
                  setNotifDropdownOpen(false);
                }}
                className="p-1 flex items-center gap-1 cursor-pointer border border-transparent hover:border-gray-300 dark:hover:border-slate-700 rounded-full transition-all"
              >
                {currentUser?.photoURL ? (
                  <img 
                    src={currentUser.photoURL} 
                    alt={currentUser.name} 
                    className="w-8 h-8 rounded-full border border-amber-400 object-cover" 
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                  </div>
                )}
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl shadow-2xl py-2 z-50">
                  {currentUser ? (
                    <>
                      <div className="px-4 py-2 border-b border-gray-100 dark:border-slate-700">
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">{currentUser.name}</div>
                        <div className="text-[10px] text-slate-500 truncate">{currentUser.email}</div>
                      </div>
                      <button
                        onClick={() => {
                          handleNav('dashboard');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                      >
                        <User className="w-3.5 h-3.5" /> My Dashboard
                      </button>
                      <button
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-red-600 dark:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 flex items-center gap-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Sign Out
                      </button>
                    </>
                  ) : (
                    <div className="p-3 flex flex-col gap-2">
                      <p className="text-[11px] text-slate-500 text-center">Unauthenticated Session</p>
                      <button
                        onClick={() => {
                          handleNav('auth');
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-center bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-semibold py-2 rounded-lg"
                      >
                        Sign In
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 lg:hidden text-slate-700 dark:text-slate-300 hover:text-[#F4B400] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-20 left-0 right-0 bg-[#1E293B] border-b border-slate-800 p-6 shadow-2xl flex flex-col gap-4 z-40 transition-all duration-300">
          {/* Smart Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="relative w-full mb-2">
            <input
              type="text"
              placeholder="Search lighting..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#161F30]/80 text-white pl-10 pr-4 py-2 rounded-full border border-slate-700/80 text-xs focus:outline-none focus:ring-1 focus:ring-[#F4B400]"
            />
            <Search className="absolute left-3.5 top-2.5 w-4.5 h-4.5 text-slate-400" />
          </form>

          {['home', 'shop', 'about', 'contact', 'admin'].map((page) => (
            <button
              key={page}
              onClick={() => handleNav(page)}
              className={`text-left text-xs font-bold uppercase tracking-widest py-2 border-b border-slate-800/50 ${
                currentPage === page 
                  ? 'text-[#F4B400]' 
                  : 'text-slate-200'
              }`}
            >
              {page === 'shop' ? 'Collection' : page}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
