/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Product, Coupon, Order } from '../types';
import { Sparkles, BarChart3, Package, Users, Ticket, CheckCircle, RefreshCw, Plus, Trash2, Edit2, ShieldAlert } from 'lucide-react';

export default function AdminPanel() {
  const {
    products,
    addProduct,
    updateProduct,
    coupons,
    addCoupon,
    deleteCoupon,
    orders,
    updateOrderStatus
  } = useApp();

  // Active sub-sections inside Admin
  const [activeTab, setActiveTab] = useState<'metrics' | 'products' | 'orders' | 'coupons'>('metrics');

  // New Product form fields
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Chandeliers');
  const [newProdPrice, setNewProdPrice] = useState(499);
  const [newProdStock, setNewProdStock] = useState(10);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImg, setNewProdImg] = useState('https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80');
  const [prodSuccess, setProdSuccess] = useState(false);

  // New Coupon form fields
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percentage' | 'fixed'>('percentage');
  const [newCouponVal, setNewCouponVal] = useState(15);
  const [couponSuccess, setCouponSuccess] = useState(false);

  // Product Stock Editing fields
  const [editStockId, setEditStockId] = useState<string | null>(null);
  const [editStockVal, setEditStockVal] = useState(0);

  // Metric aggregates
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  const totalItemsSold = orders.reduce((sum, o) => sum + o.items.reduce((acc, i) => acc + i.quantity, 0), 0);

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdDesc || !newProdImg) return;

    const prod = {
      name: newProdName,
      category: newProdCategory,
      price: newProdPrice,
      stock: newProdStock,
      description: newProdDesc,
      image: newProdImg,
      images: [newProdImg],
      rating: 5.0,
      reviewsCount: 1,
      specifications: {
        Material: 'Certified Crystal & Cast Iron',
        Voltage: '110-240V Multi-calibrated',
        Dimming: 'Matter smart enabled'
      },
      tags: [newProdCategory, 'Lux', 'Premium']
    };

    addProduct(prod);

    // Reset Form
    setNewProdName('');
    setNewProdDesc('');
    setProdSuccess(true);
    setTimeout(() => setProdSuccess(false), 3000);
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode) return;

    const cop: Coupon = {
      code: newCouponCode.toUpperCase(),
      discountType: newCouponType,
      value: newCouponVal,
      minPurchase: 0
    };

    addCoupon(cop);
    setNewCouponCode('');
    setCouponSuccess(true);
    setTimeout(() => setCouponSuccess(false), 3000);
  };

  const handleStockUpdateSave = (id: string) => {
    const prod = products.find(p => p.id === id);
    if (prod) {
      updateProduct({ ...prod, stock: editStockVal });
    }
    setEditStockId(null);
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Title */}
        <div className="border-b border-gray-150 dark:border-slate-800 pb-6 mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#F4B400] font-bold uppercase">Corporate Logistics System</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5 uppercase">
              LumenPetals Administration
            </h1>
            <p className="text-xs text-slate-400 mt-1">Configure stock ledgers, adjust client promo coupons, and direct order transit lines.</p>
          </div>

          {/* Quick tab controls */}
          <div className="flex gap-2 text-xs font-semibold">
            {[
              { id: 'metrics', label: 'Overview Metrics' },
              { id: 'products', label: 'Design Inventory' },
              { id: 'orders', label: 'Transit Registry' },
              { id: 'coupons', label: 'Active Coupons' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
                  activeTab === tab.id 
                    ? 'bg-[#1E293B] text-white dark:bg-slate-800 font-extrabold shadow-sm' 
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-450 border border-slate-100 dark:border-slate-800 hover:bg-slate-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content sections */}
        
        {/* A. OVERVIEW METRICS TAB */}
        {activeTab === 'metrics' && (
          <div className="flex flex-col gap-10 animate-in fade-in-50 duration-200">
            
            {/* KPI Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: <BarChart3 className="w-5 h-5 text-[#F4B400]" />, title: 'Corporate Receipts', val: `$${totalSales.toLocaleString()}`, desc: 'Total gross sales recorded.' },
                { icon: <Package className="w-5 h-5 text-[#F4B400]" />, title: 'Masterpieces Dispatched', val: totalItemsSold, desc: 'Bespoke items hand-shipped.' },
                { icon: <Users className="w-5 h-5 text-[#F4B400]" />, title: 'Premium Registrations', val: '841', desc: 'Active concierge subscribers.' },
                { icon: <Ticket className="w-5 h-5 text-[#F4B400]" />, title: 'Coupon Campaigns', val: coupons.length, desc: 'Promos active in system.' }
              ].map((card, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 p-6 rounded-3xl flex flex-col gap-3 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">{card.title}</span>
                    <div className="p-2 bg-amber-500/5 rounded-xl border border-amber-400/10">{card.icon}</div>
                  </div>
                  <div>
                    <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white font-mono">{card.val}</span>
                    <p className="text-[11px] text-slate-450 mt-1">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom SVG Gradient Graph Section */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-md">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-6">
                Monthly Spatial Sales Trajectory (USD)
              </h3>

              {/* responsive vector coordinate system */}
              <div className="w-full h-64 bg-slate-50 dark:bg-slate-950/40 rounded-2xl relative border border-gray-100 dark:border-slate-800/40 p-4 flex flex-col justify-end">
                {/* Horizontal grid lines */}
                <div className="absolute inset-x-0 top-1/4 border-t border-gray-100 dark:border-slate-800/40" />
                <div className="absolute inset-x-0 top-2/4 border-t border-gray-100 dark:border-slate-800/40" />
                <div className="absolute inset-x-0 top-3/4 border-t border-gray-100 dark:border-slate-800/40" />

                {/* Vector Drawing */}
                <svg className="absolute inset-0 w-full h-full p-8 z-10" viewBox="0 0 500 150" preserveAspectRatio="none">
                  {/* Linear gradient definitions */}
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F4B400" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#F4B400" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Gradient Area path */}
                  <path d="M 0,130 Q 80,90 160,85 T 320,40 T 480,20 L 500,150 L 0,150 Z" fill="url(#chartGlow)" />
                  
                  {/* Glowing main path line */}
                  <path d="M 0,130 Q 80,90 160,85 T 320,40 T 480,20" fill="none" stroke="#F4B400" strokeWidth="3" className="animate-pulse" />

                  {/* Node Pins */}
                  <circle cx="160" cy="85" r="4" fill="#1E293B" stroke="#F4B400" strokeWidth="2" />
                  <circle cx="320" cy="40" r="4" fill="#1E293B" stroke="#F4B400" strokeWidth="2" />
                  <circle cx="480" cy="20" r="4" fill="#1E293B" stroke="#F4B400" strokeWidth="2" />
                </svg>

                {/* X-Axis Month legends */}
                <div className="flex justify-between text-[10px] text-slate-400 font-mono relative z-20 mt-auto pt-2 border-t border-gray-200 dark:border-slate-800">
                  <span>Q1 (Foundational)</span>
                  <span>Q2 (Aurelia launch)</span>
                  <span>Q3 (Consolidated)</span>
                  <span>Q4 (Projected Peak)</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* B. DESIGN INVENTORY MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in-50 duration-200">
            
            {/* Add New Product Form Column */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm self-start text-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
                Register New Fixture
              </h3>

              {prodSuccess && (
                <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-500" />
                  <span>The custom lighting model was safely registered.</span>
                </div>
              )}

              <form onSubmit={handleProductSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Fixture Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Celestial Wall Sconce"
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Category</label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      <option value="Chandeliers">Chandeliers</option>
                      <option value="Smart Lights">Smart Lights</option>
                      <option value="Wall Lights">Wall Lights</option>
                      <option value="Pendant Lights">Pendant Lights</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Price ($)</label>
                    <input
                      type="number"
                      required
                      min={10}
                      value={newProdPrice}
                      onChange={(e) => setNewProdPrice(parseInt(e.target.value))}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Image URL</label>
                  <input
                    type="text"
                    required
                    value={newProdImg}
                    onChange={(e) => setNewProdImg(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none font-mono"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Initial stock count</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(parseInt(e.target.value))}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Description</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Bespoke architectural lighting description..."
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3 rounded-xl cursor-pointer"
                >
                  Create Masterpiece SKU
                </button>
              </form>
            </div>

            {/* Existing Stock Management list table */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-xs overflow-x-auto">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
                Live Inventory Ledger
              </h3>

              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="border-b border-gray-150 dark:border-slate-800 text-[10px] uppercase font-mono text-slate-400">
                    <th className="py-3">Model Details</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock Count</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-slate-850">
                  {products.slice(0, 10).map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20">
                      <td className="py-3 pr-2">
                        <div className="flex items-center gap-2.5">
                          <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg border" referrerPolicy="no-referrer" />
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-slate-800 dark:text-slate-150 truncate max-w-[150px]">{p.name}</span>
                            <span className="text-[10px] font-mono text-slate-400">{p.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 font-mono font-bold">${p.discountPrice ?? p.price}</td>
                      <td className="p-3">
                        {editStockId === p.id ? (
                          <div className="flex items-center gap-1">
                            <input
                              type="number"
                              value={editStockVal}
                              onChange={(e) => setEditStockVal(parseInt(e.target.value))}
                              className="w-14 bg-slate-50 px-2 py-1 rounded text-center border font-mono font-semibold"
                            />
                            <button onClick={() => handleStockUpdateSave(p.id)} className="bg-emerald-500 text-white px-2 py-1 rounded font-bold hover:bg-emerald-600">Save</button>
                          </div>
                        ) : (
                          <span className="font-mono font-bold">{p.stock} units</span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => { setEditStockId(p.id); setEditStockVal(p.stock); }}
                          className="text-amber-500 hover:underline inline-flex items-center gap-1 font-bold cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" /> Adjust Stock
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* C. TRANSIT ORDER REGISTRY */}
        {activeTab === 'orders' && (
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm text-xs animate-in fade-in-50 duration-200 overflow-x-auto">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-6 pb-2 border-b border-gray-150 dark:border-slate-800">
              Corporate Shipments Dispatch board
            </h3>

            {orders.length === 0 ? (
              <p className="text-slate-450 italic py-8 text-center">No transactions registered in system.</p>
            ) : (
              <table className="w-full text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-gray-150 dark:border-slate-850 text-[10px] uppercase font-mono text-slate-400">
                    <th className="py-3">Order Details</th>
                    <th className="p-3">Consignee Address</th>
                    <th className="p-3">Amount Due</th>
                    <th className="p-3">Current Status</th>
                    <th className="p-3 text-right">Quick Dispatch Stage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-slate-850 text-[11px]">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20">
                      <td className="py-3 pr-2 font-mono">
                        <span className="block font-bold text-amber-500">#{o.id}</span>
                        <span className="text-slate-400 text-[10px]">{o.date}</span>
                      </td>
                      <td className="p-3">
                        <span className="block font-bold text-slate-750 dark:text-slate-200">{o.shippingAddress.fullName}</span>
                        <span className="text-slate-450 truncate block max-w-[200px]">{o.shippingAddress.addressLine1}</span>
                      </td>
                      <td className="p-3 font-mono font-bold">${o.totalAmount}</td>
                      <td className="p-3 font-mono font-bold text-amber-500 uppercase">{o.status}</td>
                      <td className="p-3 text-right">
                        <div className="flex gap-2 justify-end">
                          <button
                            onClick={() => updateOrderStatus(o.id, 'Shipped')}
                            className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-2.5 py-1 rounded-lg text-[10px] uppercase cursor-pointer"
                          >
                            Mark Shipped
                          </button>
                          <button
                            onClick={() => updateOrderStatus(o.id, 'Delivered')}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-2.5 py-1 rounded-lg text-[10px] uppercase cursor-pointer"
                          >
                            Mark Delivered
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* D. COUPON CODES MANAGER */}
        {activeTab === 'coupons' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in-50 duration-200">
            
            {/* Create form */}
            <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm self-start text-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
                Establish Promo Campaign
              </h3>

              {couponSuccess && (
                <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-500" />
                  <span>The custom promo code was secure registered.</span>
                </div>
              )}

              <form onSubmit={handleCouponSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Promo Code Credentials</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LIFELIGHT"
                    value={newCouponCode}
                    onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Reduction Type</label>
                    <select
                      value={newCouponType}
                      onChange={(e) => setNewCouponType(e.target.value as any)}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                    >
                      <option value="percentage">Percentage (%)</option>
                      <option value="fixed">Fixed Flat ($)</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Reduction Value</label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={newCouponVal}
                      onChange={(e) => setNewCouponVal(parseInt(e.target.value))}
                      className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-3.5 py-2.5 rounded-xl border border-transparent focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3 rounded-xl cursor-pointer"
                >
                  Confirm Promo Registration
                </button>
              </form>
            </div>

            {/* List */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-sm text-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
                Registered Promo ledger
              </h3>

              <div className="flex flex-col gap-3">
                {coupons.map((c) => (
                  <div 
                    key={c.code}
                    className="border border-slate-100 dark:border-slate-800 p-4 rounded-xl flex justify-between items-center"
                  >
                    <div className="flex flex-col gap-0.5">
                      <span className="font-mono font-bold text-amber-500 tracking-wider">#{c.code}</span>
                      <span className="text-slate-400 text-[10px] uppercase font-mono">
                        {c.discountType === 'percentage' ? `${c.value}% off retail order` : `$${c.value} flat deduction`}
                      </span>
                    </div>

                    <button
                      onClick={() => deleteCoupon(c.code)}
                      className="text-slate-300 hover:text-red-500 p-1 rounded hover:bg-red-50 transition-colors"
                      title="Revoke Campaign"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
