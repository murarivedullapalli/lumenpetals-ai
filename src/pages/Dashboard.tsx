/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Address } from '../types';
import ProductCard from '../components/ProductCard';
import { User, Package, MapPin, Heart, RefreshCw, LogOut, CheckCircle2, Star, Trash2 } from 'lucide-react';

interface DashboardProps {
  onQuickView: (product: any) => void;
}

export default function Dashboard({ onQuickView }: DashboardProps) {
  const {
    currentUser,
    updateProfile,
    logout,
    orders,
    addresses,
    addAddress,
    removeAddress,
    wishlist,
    products,
    compareList,
    setCurrentPage,
    setSelectedOrderId
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'wishlist'>('profile');

  // Profile Edit fields
  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Address fields
  const [newFullName, setNewFullName] = useState('');
  const [newAddrLine1, setNewAddrLine1] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPostalCode, setNewPostalCode] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [addressSuccess, setAddressSuccess] = useState(false);

  // Filtered lists
  const wishlistedProducts = products.filter(p => wishlist.includes(p.id));

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone });
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  const handleAddressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFullName || !newAddrLine1 || !newCity || !newState || !newPostalCode || !newPhone) return;

    addAddress({
      fullName: newFullName,
      addressLine1: newAddrLine1,
      city: newCity,
      state: newState,
      postalCode: newPostalCode,
      phone: newPhone,
      isDefault: addresses.length === 0
    });

    setNewFullName('');
    setNewAddrLine1('');
    setNewCity('');
    setNewState('');
    setNewPostalCode('');
    setNewPhone('');

    setAddressSuccess(true);
    setTimeout(() => setAddressSuccess(false), 3000);
  };

  const handleOrderTrackNav = (orderId: string) => {
    setSelectedOrderId(orderId);
    setCurrentPage('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Sidebar Tabs */}
          <aside className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm flex flex-col gap-6">
            
            <div className="flex items-center gap-3 pb-5 border-b border-gray-100 dark:border-slate-800">
              <div className="w-11 h-11 rounded-full bg-amber-500/10 text-[#F4B400] flex items-center justify-center font-bold text-sm uppercase">
                {currentUser?.name ? currentUser.name.slice(0,2) : 'LP'}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-xs sm:text-sm text-slate-800 dark:text-white truncate">{currentUser?.name || 'Lumen Patron'}</span>
                <span className="text-[10px] text-slate-400 font-mono font-semibold">Gold Member</span>
              </div>
            </div>

            {/* Tab selection links */}
            <nav className="flex flex-col gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <button
                onClick={() => setActiveTab('profile')}
                className={`w-full text-left py-3 px-4 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'profile' ? 'bg-[#1E293B] text-white dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <User className="w-4 h-4 text-amber-500" /> Account Profile
              </button>
              <button
                onClick={() => setActiveTab('orders')}
                className={`w-full text-left py-3 px-4 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'orders' ? 'bg-[#1E293B] text-white dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <span className="flex items-center gap-2.5"><Package className="w-4 h-4 text-amber-500" /> Historic Orders</span>
                <span className="bg-amber-500/15 text-[#F4B400] text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">{orders.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('addresses')}
                className={`w-full text-left py-3 px-4 rounded-xl flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'addresses' ? 'bg-[#1E293B] text-white dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <MapPin className="w-4 h-4 text-amber-500" /> Address Manager
              </button>
              <button
                onClick={() => setActiveTab('wishlist')}
                className={`w-full text-left py-3 px-4 rounded-xl flex items-center justify-between transition-colors cursor-pointer ${
                  activeTab === 'wishlist' ? 'bg-[#1E293B] text-white dark:bg-slate-800' : 'hover:bg-slate-50 dark:hover:bg-slate-850/50'
                }`}
              >
                <span className="flex items-center gap-2.5"><Heart className="w-4 h-4 text-amber-500" /> Saved Wishlist</span>
                <span className="bg-amber-500/15 text-[#F4B400] text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">{wishlistedProducts.length}</span>
              </button>
            </nav>

            <button
              onClick={logout}
              className="w-full mt-4 border border-red-200 dark:border-red-900/30 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 py-3 rounded-xl flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" /> End Session
            </button>

          </aside>

          {/* Right Column: Dynamic Displays */}
          <main className="lg:col-span-9 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-10 rounded-3xl shadow-md min-h-[500px]">
            
            {/* A. ACCOUNT PROFILE FORM */}
            {activeTab === 'profile' && (
              <div className="flex flex-col gap-6 text-xs animate-in fade-in-50 duration-200">
                <div>
                  <h2 className="text-base font-bold text-slate-850 dark:text-white uppercase tracking-wider">Patron Profile</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Manage your structural consulting details and white-glove communication profiles.</p>
                </div>

                {profileSuccess && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Your personal coordinates have been secure-updated.</span>
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-450 font-semibold uppercase font-mono text-[10px]">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-455 font-semibold uppercase font-mono text-[10px]">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-450 font-semibold uppercase font-mono text-[10px]">Mobile Contact</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-450 font-semibold uppercase font-mono text-[10px]">Membership Tier</label>
                    <input
                      type="text"
                      disabled
                      value="Lumen Gold Patron (Concierge Verified)"
                      className="bg-slate-100 dark:bg-slate-800/80 text-slate-500 px-4 py-3 rounded-xl border border-transparent outline-none cursor-not-allowed font-mono text-[10px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="sm:col-span-2 bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl cursor-pointer shadow-md mt-4 uppercase tracking-wide self-start px-6"
                  >
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* B. HISTORIC ORDERS LIST */}
            {activeTab === 'orders' && (
              <div className="flex flex-col gap-6 animate-in fade-in-50 duration-200">
                <div>
                  <h2 className="text-base font-bold text-slate-850 dark:text-white uppercase tracking-wider">Order History</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Track shipping pipelines and review invoice records for your collections.</p>
                </div>

                {orders.length === 0 ? (
                  <p className="text-xs text-slate-450 italic py-8 text-center">You have not placed any orders yet. Select fixtures to begin.</p>
                ) : (
                  <div className="flex flex-col gap-4 text-xs">
                    {orders.map((o) => (
                      <div 
                        key={o.id}
                        className="border border-slate-100 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row justify-between gap-4 items-center hover:shadow-sm transition-all"
                      >
                        <div className="flex flex-col gap-1 min-w-0 w-full sm:w-auto">
                          <span className="font-mono text-[10px] text-amber-500 font-bold uppercase">ORDER {o.id}</span>
                          <span className="text-slate-800 dark:text-slate-100 font-semibold">Placed {o.date}</span>
                          <span className="text-slate-400 text-[10px] mt-1 truncate">Payment via {o.paymentMethod}</span>
                        </div>
                        
                        <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                          <div className="flex flex-col items-end">
                            <span className="font-mono font-bold text-slate-900 dark:text-white text-sm">${o.totalAmount}</span>
                            <span className="text-[10px] uppercase font-mono font-extrabold text-amber-500 mt-0.5">{o.status}</span>
                          </div>
                          
                          <button
                            onClick={() => handleOrderTrackNav(o.id)}
                            className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-750 dark:text-white font-bold px-4 py-2.5 rounded-xl border border-gray-200 dark:border-slate-700 cursor-pointer"
                          >
                            Track Transit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* C. ADDRESS MANAGER */}
            {activeTab === 'addresses' && (
              <div className="flex flex-col gap-8 text-xs animate-in fade-in-50 duration-200">
                <div>
                  <h2 className="text-base font-bold text-slate-850 dark:text-white uppercase tracking-wider">Address Book</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Establish billing targets and dispatch points for streamlined checkouts.</p>
                </div>

                {addressSuccess && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>A new address was successfully archived.</span>
                  </div>
                )}

                {/* Existing Address book List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((a) => (
                    <div 
                      key={a.id}
                      className="border border-slate-150 dark:border-slate-800/80 p-4 rounded-2xl flex justify-between gap-3 relative group"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="font-bold text-slate-800 dark:text-white truncate">{a.fullName}</span>
                          {a.isDefault && <span className="bg-[#F4B400]/10 text-[#F4B400] text-[9px] px-2 py-0.5 rounded-full font-bold font-mono uppercase">Default</span>}
                        </div>
                        <p className="text-slate-500 leading-normal truncate">{a.addressLine1}</p>
                        <p className="text-slate-500 font-mono mt-0.5 font-semibold">{a.city}, {a.state} {a.postalCode}</p>
                        <p className="text-slate-400 text-[10px] mt-1">{a.phone}</p>
                      </div>

                      <button
                        onClick={() => removeAddress(a.id || '')}
                        className="text-slate-300 hover:text-red-500 transition-colors p-1"
                        title="Delete Address"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* New Address Input Form */}
                <div className="border-t border-gray-100 dark:border-slate-800 pt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white mb-4">Add Dispatch Location</h4>
                  
                  <form onSubmit={handleAddressSubmit} className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                    <div className="sm:col-span-3 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Full Name</label>
                      <input
                        type="text"
                        required
                        value={newFullName}
                        onChange={(e) => setNewFullName(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-3 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Contact phone</label>
                      <input
                        type="tel"
                        required
                        value={newPhone}
                        onChange={(e) => setNewPhone(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-6 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Street Address</label>
                      <input
                        type="text"
                        required
                        value={newAddrLine1}
                        onChange={(e) => setNewAddrLine1(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">City</label>
                      <input
                        type="text"
                        required
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">State</label>
                      <input
                        type="text"
                        required
                        value={newState}
                        onChange={(e) => setNewState(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-2 flex flex-col gap-1.5">
                      <label className="text-slate-400 font-semibold uppercase text-[10px] font-mono">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={newPostalCode}
                        onChange={(e) => setNewPostalCode(e.target.value)}
                        className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="sm:col-span-6 bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3 rounded-xl cursor-pointer"
                    >
                      Archive This Address
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* D. WISHLIST DISPLAY GRID */}
            {activeTab === 'wishlist' && (
              <div className="flex flex-col gap-6 animate-in fade-in-50 duration-200">
                <div>
                  <h2 className="text-base font-bold text-slate-850 dark:text-white uppercase tracking-wider">Bespoke Wishlist</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Your curated catalog of saved masterpieces ready for spatial integration.</p>
                </div>

                {wishlistedProducts.length === 0 ? (
                  <div className="text-center py-12 flex flex-col items-center justify-center gap-3">
                    <Heart className="w-10 h-10 text-slate-200 dark:text-slate-700" />
                    <p className="text-xs text-slate-400 italic">No items currently saved to your wishlist.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {wishlistedProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onQuickView={onQuickView} 
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
}
