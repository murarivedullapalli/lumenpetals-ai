/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Address } from '../types';
import { ShieldCheck, ArrowRight, CreditCard, CheckCircle2, Ticket, Smartphone } from 'lucide-react';

export default function Checkout() {
  const {
    cart,
    addresses,
    addAddress,
    appliedCoupon,
    placeOrder,
    currentUser,
    setCurrentPage
  } = useApp();

  // Redirect if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      setCurrentPage('cart');
    }
  }, [cart]);

  // Form State
  const [selectedAddressId, setSelectedAddressId] = useState<string>(addresses[0]?.id || 'manual');
  
  // Manual Address State (Fallback)
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'netbanking' | 'cod'>('card');
  
  // Credit Card Form State
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  // UPI Form State
  const [upiId, setUpiId] = useState('');

  // Invoice calculations
  const subtotal = cart.reduce((sum, item) => {
    const p = item.product.discountPrice ?? item.product.price;
    return sum + p * item.quantity;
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

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    let finalAddress: Address;

    if (selectedAddressId === 'manual') {
      // Validate and create a new address
      if (!fullName || !addressLine1 || !city || !state || !postalCode || !phone) return;
      const newAddr = {
        fullName,
        addressLine1,
        addressLine2,
        city,
        state,
        postalCode,
        phone,
        isDefault: addresses.length === 0
      };
      // Save address to profile context for future use
      addAddress(newAddr);
      finalAddress = { ...newAddr, id: `addr-${Date.now()}` };
    } else {
      finalAddress = addresses.find(a => a.id === selectedAddressId) || addresses[0];
    }

    let payMethodLabel = 'Cash On Delivery';
    if (paymentMethod === 'card') {
      const maskedCard = cardNumber ? `**** ${cardNumber.slice(-4)}` : '**** 4242';
      payMethodLabel = `Credit Card (${maskedCard})`;
    } else if (paymentMethod === 'upi') {
      payMethodLabel = `UPI (${upiId || 'client@upi'})`;
    } else if (paymentMethod === 'netbanking') {
      payMethodLabel = 'Net Banking (HSBC Premium)';
    }

    const order = placeOrder(finalAddress, payMethodLabel);
    setCurrentPage('tracking'); // Navigate to tracking order page immediately!
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-10 tracking-tight uppercase">
          Billing & Shipping Checkout
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Address and Payment */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* 1. SHIPPING ADDRESS */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs flex items-center justify-center font-bold">1</span>
                White-Glove Shipping Address
              </h3>

              {/* Saved Address Selection Cards */}
              {addresses.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  {addresses.map((a) => (
                    <div 
                      key={a.id}
                      onClick={() => setSelectedAddressId(a.id)}
                      className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedAddressId === a.id 
                          ? 'border-[#F4B400] bg-amber-500/5 shadow-md' 
                          : 'border-gray-150 dark:border-slate-800 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-bold text-slate-800 dark:text-white">{a.fullName}</span>
                        {a.isDefault && <span className="bg-amber-500/10 text-amber-500 text-[9px] px-2 py-0.5 rounded-full font-bold">Default</span>}
                      </div>
                      <p className="text-slate-550 dark:text-slate-400 leading-relaxed truncate">{a.addressLine1}</p>
                      {a.addressLine2 && <p className="text-slate-550 dark:text-slate-400 leading-relaxed truncate">{a.addressLine2}</p>}
                      <p className="text-slate-550 dark:text-slate-400 font-mono mt-1 font-semibold">{a.city}, {a.state} {a.postalCode}</p>
                      <p className="text-slate-400 text-[10px] mt-1">{a.phone}</p>
                    </div>
                  ))}
                  
                  <div 
                    onClick={() => setSelectedAddressId('manual')}
                    className={`p-4 rounded-2xl border-2 border-dashed cursor-pointer transition-all flex items-center justify-center text-center ${
                      selectedAddressId === 'manual' 
                        ? 'border-[#F4B400] bg-amber-500/5' 
                        : 'border-gray-250 dark:border-slate-800 hover:border-gray-400'
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400">+ Add New Address</span>
                  </div>
                </div>
              )}

              {/* Manual Entry Form */}
              {(selectedAddressId === 'manual' || addresses.length === 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 text-xs animate-in slide-in-from-top-4 duration-300">
                  <div className="sm:col-span-3 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alistair Thorne"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-3 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Mobile Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 123-4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-4 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Street Address</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 742 Amber Aura Court"
                      value={addressLine1}
                      onChange={(e) => setAddressLine1(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Suite / Floor</label>
                    <input
                      type="text"
                      placeholder="Suite 100"
                      value={addressLine2}
                      onChange={(e) => setAddressLine2(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">City</label>
                    <input
                      type="text"
                      required
                      placeholder="San Francisco"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">State</label>
                    <input
                      type="text"
                      required
                      placeholder="CA"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Postal Code</label>
                    <input
                      type="text"
                      required
                      placeholder="94107"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>
              )}

              {/* Billing address checkbox constraint */}
              <div className="flex items-center gap-2 mt-2 text-xs">
                <input
                  type="checkbox"
                  id="billing-same"
                  checked={billingSameAsShipping}
                  onChange={() => setBillingSameAsShipping(!billingSameAsShipping)}
                  className="w-3.5 h-3.5 rounded border-gray-350 accent-amber-500 cursor-pointer"
                />
                <label htmlFor="billing-same" className="text-slate-500 select-none cursor-pointer">
                  Billing address is identical to shipping coordinates
                </label>
              </div>

              {!billingSameAsShipping && (
                <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl text-[11px] text-slate-400 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>White-Glove Billing protocols are secured. Billing location will match original account cards.</span>
                </div>
              )}
            </div>

            {/* 2. PAYMENT METHODS */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col gap-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white pb-3 border-b border-gray-100 dark:border-slate-800 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-900 dark:bg-amber-500 text-white dark:text-slate-950 text-xs flex items-center justify-center font-bold">2</span>
                Secure Payment Protocol
              </h3>

              {/* Vertical Selection lists */}
              <div className="flex flex-col gap-3.5 text-xs text-slate-800 dark:text-slate-350">
                
                {/* A. Credit/Debit Card option */}
                <div 
                  onClick={() => setPaymentMethod('card')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-4 ${
                    paymentMethod === 'card' ? 'border-[#F4B400] bg-amber-500/5' : 'border-gray-150 dark:border-slate-800 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'card'} 
                        onChange={() => {}}
                        className="w-3.5 h-3.5 accent-amber-500"
                      />
                      <span className="font-bold">Credit or Debit Card (Stripe Integrated)</span>
                    </div>
                    <CreditCard className="w-5 h-5 text-slate-400" />
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 sm:grid-cols-6 gap-3 pt-3 border-t border-gray-100 dark:border-slate-800 animate-in slide-in-from-top-2 duration-200 text-[11px]">
                      <div className="sm:col-span-4 flex flex-col gap-1">
                        <label className="text-slate-400 font-mono text-[9px] uppercase font-bold">Card Number</label>
                        <input
                          type="text"
                          required
                          maxLength={19}
                          placeholder="4242 4242 4242 4242"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim())}
                          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 font-mono text-xs focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-1 flex flex-col gap-1">
                        <label className="text-slate-400 font-mono text-[9px] uppercase font-bold">Expiry</label>
                        <input
                          type="text"
                          required
                          maxLength={5}
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value.replace(/[^\d/]/g, ''))}
                          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 font-mono text-xs text-center focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-1 flex flex-col gap-1">
                        <label className="text-slate-400 font-mono text-[9px] uppercase font-bold">CVV</label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          placeholder="***"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                          className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 font-mono text-xs text-center focus:outline-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* B. UPI Option */}
                <div 
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all flex flex-col gap-4 ${
                    paymentMethod === 'upi' ? 'border-[#F4B400] bg-amber-500/5' : 'border-gray-150 dark:border-slate-800 hover:border-gray-300'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <input 
                        type="radio" 
                        name="payment" 
                        checked={paymentMethod === 'upi'} 
                        onChange={() => {}}
                        className="w-3.5 h-3.5 accent-amber-500"
                      />
                      <span className="font-bold">Instant UPI (GPay, PhonePe, BHIM)</span>
                    </div>
                    <Smartphone className="w-5 h-5 text-slate-400" />
                  </div>

                  {paymentMethod === 'upi' && (
                    <div className="flex flex-col gap-1 pt-3 border-t border-gray-100 dark:border-slate-800 animate-in slide-in-from-top-2 duration-200">
                      <label className="text-slate-400 font-mono text-[9px] uppercase font-bold">UPI ID / Virtual Handle</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. client@okhdfc"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 text-xs focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* C. Net Banking */}
                <div 
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'netbanking' ? 'border-[#F4B400] bg-amber-500/5' : 'border-gray-150 dark:border-slate-800 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === 'netbanking'} 
                      onChange={() => {}}
                      className="w-3.5 h-3.5 accent-amber-500"
                    />
                    <span className="font-bold">Institutional Net Banking</span>
                  </div>
                </div>

                {/* D. Cash On Delivery (COD) */}
                <div 
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'cod' ? 'border-[#F4B400] bg-amber-500/5' : 'border-gray-150 dark:border-slate-800 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input 
                      type="radio" 
                      name="payment" 
                      checked={paymentMethod === 'cod'} 
                      onChange={() => {}}
                      className="w-3.5 h-3.5 accent-amber-500"
                    />
                    <span className="font-bold">Cash On Delivery (COD)</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

          {/* Right Column: Mini Compact Invoice & Confirm button */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Invoice Breakdown */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col gap-5 text-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">Order Review</h3>

              {/* Items listing list */}
              <div className="flex flex-col gap-3.5 max-h-48 overflow-y-auto pr-1 border-b border-gray-100 dark:border-slate-800 pb-4">
                {cart.map((item) => {
                  const price = item.product.discountPrice ?? item.product.price;
                  return (
                    <div key={item.product.id} className="flex justify-between items-center gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <img src={item.product.image} alt={item.product.name} className="w-8 h-8 rounded object-cover" referrerPolicy="no-referrer" />
                        <div className="flex flex-col min-w-0">
                          <span className="font-bold text-slate-800 dark:text-slate-200 truncate">{item.product.name}</span>
                          <span className="text-[10px] text-slate-400 font-mono font-semibold">{item.quantity}x @ ${price}</span>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0">${price * item.quantity}</span>
                    </div>
                  );
                })}
              </div>

              {/* invoice breakdown */}
              <div className="flex flex-col gap-3 text-slate-500 pb-4 border-b border-gray-100 dark:border-slate-800 font-medium">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-900 dark:text-white font-bold">${subtotal}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-emerald-500 font-bold">
                    <span>Coupon Discount</span>
                    <span className="font-mono">-${discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>White-Glove Shipping</span>
                  <span className="font-mono text-slate-900 dark:text-white font-bold">
                    {shipping === 0 ? <span className="text-emerald-500 font-bold">FREE</span> : `$${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Calculated Tax (8%)</span>
                  <span className="font-mono text-slate-900 dark:text-white font-bold">${tax}</span>
                </div>
              </div>

              {/* grand total */}
              <div className="flex justify-between items-baseline py-1">
                <span className="text-sm font-bold uppercase text-slate-800 dark:text-white">Amount Due</span>
                <span className="text-xl font-extrabold text-[#1E293B] dark:text-amber-400 font-mono">${total}</span>
              </div>

              {/* Place Order Trigger */}
              <button
                type="submit"
                className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-xs uppercase tracking-wider mt-2 shadow-lg shadow-amber-500/5 h-14"
              >
                Place Order Securely <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 justify-center text-[10px] text-slate-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Stripe SSL Encrypted 256-bit Connection</span>
              </div>
            </div>

          </div>

        </form>

      </div>
    </div>
  );
}
