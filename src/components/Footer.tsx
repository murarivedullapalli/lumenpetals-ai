/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, ShieldCheck, Heart, Send } from 'lucide-react';

export default function Footer() {
  const { setCurrentPage, addNotification } = useApp();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    addNotification(
      'Newsletter Active',
      `Thank you for subscribing! Exquisite private collection catalog updates will be dispatched to ${email}.`
    );
    setEmail('');
  };

  const handleNav = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8 font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Newsletter and Brand pitch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-amber-500/10 rounded-full border border-amber-400/30">
                <svg className="w-6 h-6 text-[#F4B400] filter drop-shadow-[0_0_6px_rgba(244,180,0,0.5)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2C8 6 4 10 4 14C4 18.4 7.6 22 12 22C16.4 22 20 18.4 20 14C20 10 16 6 12 2Z" fill="currentColor" fillOpacity="0.1" />
                  <path d="M12 11V15M9.5 13H14.5" strokeLinecap="round" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-wider text-white uppercase">
                Lumen<span className="text-[#F4B400]">Petals</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              LumenPetals designs premium, energy-efficient, and elegant architectural lighting solutions that bring the Light of Life into premium homes, designer boutiques, and modern executive offices worldwide.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center gap-4">
            <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F4B400]">
              Subscribe to Private Vernissages
            </h3>
            <p className="text-xs text-slate-400">
              Receive notifications for seasonal designer collection drops, technical tutorials, and exclusive VIP events.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
              <input
                type="email"
                required
                placeholder="Enter your professional email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-slate-800/80 text-white placeholder-slate-500 px-4 py-3 rounded-xl text-xs border border-slate-700 focus:outline-none focus:ring-1 focus:ring-[#F4B400] transition-all"
              />
              <button
                type="submit"
                className="bg-[#F4B400] hover:bg-amber-500 text-slate-950 text-xs font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/10"
              >
                Join <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Middle Section: Navigation columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-10 py-16 text-xs">
          
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase tracking-[0.15em] text-sm">Ceiling Masterpieces</h4>
            <div className="flex flex-col gap-2.5 text-slate-400">
              {['Chandeliers', 'Pendant Lights', 'Ceiling Lights', 'Wall Lights'].map((c) => (
                <button 
                  key={c} 
                  onClick={() => handleNav('shop')} 
                  className="text-left hover:text-[#F4B400] transition-colors cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase tracking-[0.15em] text-sm">Smart & Architectural</h4>
            <div className="flex flex-col gap-2.5 text-slate-400">
              {['Smart Lights', 'LED Lights', 'Office Lights', 'Shop Lights'].map((c) => (
                <button 
                  key={c} 
                  onClick={() => handleNav('shop')} 
                  className="text-left hover:text-[#F4B400] transition-colors cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase tracking-[0.15em] text-sm">Outdoor & Exterior</h4>
            <div className="flex flex-col gap-2.5 text-slate-400">
              {['Outdoor Lights', 'Garden Lights', 'Industrial Lights', 'Decorative Lights'].map((c) => (
                <button 
                  key={c} 
                  onClick={() => handleNav('shop')} 
                  className="text-left hover:text-[#F4B400] transition-colors cursor-pointer"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold uppercase tracking-[0.15em] text-sm">Grand Concierge</h4>
            <div className="flex flex-col gap-3 text-slate-400">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span className="leading-relaxed">742 Amber Aura Court, San Francisco, CA 94107</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>+1 (555) LUMEN-PL (586-3675)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F4B400] shrink-0" />
                <span>concierge@lumenpetals.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyrights & Trust badges */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-1.5">
            <span>© 2026 LumenPetals Inc. All Rights Reserved. Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span>for architectural elegance.</span>
          </div>

          {/* Luxury Payment Support Icons */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 bg-slate-800/50 px-2.5 py-1 rounded border border-slate-700/50">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-[10px] text-slate-400">Stripe Secured checkout</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-[9px] font-bold text-slate-400 uppercase">UPI</span>
              <span className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-[9px] font-bold text-slate-400 uppercase">VISA</span>
              <span className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-[9px] font-bold text-slate-400 uppercase">AMEX</span>
              <span className="px-1.5 py-0.5 bg-slate-800 rounded border border-slate-700 text-[9px] font-bold text-slate-400 uppercase">COD</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
