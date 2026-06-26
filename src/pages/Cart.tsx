/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, ShoppingBag, ArrowRight, ShieldCheck, Ticket } from 'lucide-react';

export default function Cart() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    setCurrentPage
  } = useApp();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Invoice calculations
  const subtotal = cart.reduce((sum, item) => {
    const actualPrice = item.product.discountPrice ?? item.product.price;
    return sum + (actualPrice * item.quantity);
  }, 0);

  let discount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.discountType === 'percentage') {
      discount = parseFloat((subtotal * (appliedCoupon.value / 100)).toFixed(2));
    } else {
      discount = appliedCoupon.value;
    }
  }

  const shipping = subtotal > 500 ? 0 : 25;
  const tax = parseFloat(((subtotal - discount) * 0.08).toFixed(2));
  const total = parseFloat((subtotal - discount + tax + shipping).toFixed(2));

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    setCouponSuccess('');
    if (!couponInput.trim()) return;

    const res = applyCoupon(couponInput.trim());
    if (res.success) {
      setCouponSuccess(res.message);
      setCouponInput('');
    } else {
      setCouponError(res.message);
    }
  };

  const handleCheckoutNav = () => {
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-10 tracking-tight uppercase">
          Your Shopping Cart
        </h1>

        {cart.length === 0 ? (
          /* Empty Cart */
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-16 text-center border border-slate-100 dark:border-slate-850 shadow-sm flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
              <ShoppingBag className="w-8 h-8 text-slate-350 dark:text-slate-600" />
            </div>
            <div className="max-w-sm">
              <h3 className="text-base font-bold text-slate-850 dark:text-slate-100 uppercase tracking-wide">Your Cart is Empty</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed mt-1">
                You have not selected any architectural fixtures yet. Browse our collections to select custom glass and steel masterpieces.
              </p>
            </div>
            <button
              onClick={() => setCurrentPage('shop')}
              className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-slate-950 text-white text-xs font-bold px-8 py-3.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
            >
              Browse Ethereal Lighting
            </button>
          </div>
        ) : (
          /* Cart active grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Column 1: Items List */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {cart.map((item) => {
                const price = item.product.discountPrice ?? item.product.price;
                return (
                  <div 
                    key={item.product.id}
                    className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 p-5 rounded-2xl flex gap-5 items-center shadow-sm relative group"
                  >
                    {/* Thumbnail */}
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl border border-gray-100 dark:border-slate-800" 
                      referrerPolicy="no-referrer"
                    />

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <span className="text-[9px] uppercase font-mono tracking-widest text-slate-400 dark:text-amber-400/80 font-bold">{item.product.category}</span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate mt-0.5">{item.product.name}</h4>
                      <p className="text-xs font-mono font-bold text-[#1E293B] dark:text-slate-100 mt-1">${price} <span className="text-[10px] text-slate-400 font-medium">each</span></p>
                    </div>

                    {/* Quantity selectors */}
                    <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-lg overflow-hidden shrink-0 h-10">
                      <button 
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="px-2.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 font-bold"
                      >
                        -
                      </button>
                      <span className="px-3 text-xs font-bold text-slate-800 dark:text-white font-mono">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="px-2.5 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Row Item Total */}
                    <span className="text-xs sm:text-sm font-extrabold font-mono text-slate-800 dark:text-white shrink-0 pl-2">
                      ${(price * item.quantity).toFixed(0)}
                    </span>

                    {/* Absolute Delete Button */}
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-slate-300 hover:text-red-500 transition-colors p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-slate-800 shrink-0 cursor-pointer"
                      title="Remove product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Column 2: Invoice Totals */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Summary panel */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col gap-5 text-xs">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">Order Invoice Summary</h3>
                
                <div className="flex flex-col gap-3.5 border-b border-gray-100 dark:border-slate-800 pb-5 text-slate-600 dark:text-slate-400">
                  <div className="flex justify-between font-medium">
                    <span>Subtotal</span>
                    <span className="font-mono text-slate-900 dark:text-white font-bold">${subtotal}</span>
                  </div>
                  
                  {appliedCoupon && (
                    <div className="flex justify-between items-center text-emerald-500 font-bold">
                      <span className="flex items-center gap-1"><Ticket className="w-3.5 h-3.5 animate-pulse" /> Coupon Discount ({appliedCoupon.code})</span>
                      <span className="font-mono">-${discount}</span>
                    </div>
                  )}

                  <div className="flex justify-between font-medium">
                    <span>White-Glove Shipping</span>
                    <span className="font-mono text-slate-900 dark:text-white font-bold">
                      {shipping === 0 ? <span className="text-emerald-500 font-bold">FREE</span> : `$${shipping}`}
                    </span>
                  </div>

                  <div className="flex justify-between font-medium">
                    <span>Custom Tax (8%)</span>
                    <span className="font-mono text-slate-900 dark:text-white font-bold">${tax}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline text-slate-800 dark:text-white py-1">
                  <span className="text-sm font-bold uppercase">Grand Total</span>
                  <span className="text-xl font-extrabold text-[#1E293B] dark:text-amber-400 font-mono">${total}</span>
                </div>

                {/* Checkout Trigger */}
                <button
                  onClick={handleCheckoutNav}
                  className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-xs shadow-lg uppercase tracking-wider mt-2"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Coupon inputs box */}
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl shadow-md text-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-3">Apply Coupon Credentials</h4>
                
                {appliedCoupon ? (
                  <div className="bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                    <span className="flex items-center gap-1"><Ticket className="w-3.5 h-3.5" /> Code: {appliedCoupon.code}</span>
                    <button onClick={removeCoupon} className="text-red-500 hover:underline">Remove</button>
                  </div>
                ) : (
                  <form onSubmit={handleCouponSubmit} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. LUMEN10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="flex-1 bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white placeholder-slate-400 px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      type="submit"
                      className="bg-[#1E293B] hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold px-4 rounded-xl cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponError && <p className="text-[10px] text-red-500 font-semibold font-mono mt-2">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-emerald-500 font-semibold font-mono mt-2">{couponSuccess}</p>}

                {/* Helpful tips panel */}
                <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl flex flex-col gap-1 text-[10px] text-slate-450">
                  <span className="font-semibold text-slate-600 dark:text-slate-350 uppercase">Active promo codes:</span>
                  <div className="grid grid-cols-2 gap-1 font-mono font-bold mt-1">
                    <span className="text-[#F4B400]">LUMEN10 (10% off)</span>
                    <span className="text-[#F4B400]">LUXESTART ($50 off)</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
