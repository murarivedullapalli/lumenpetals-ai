/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Truck, Clock, CheckCircle2, Package, MapPin } from 'lucide-react';

export default function OrderTracking() {
  const { orders, selectedOrderId, setSelectedOrderId, setCurrentPage } = useApp();

  const activeOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

  if (!activeOrder) {
    return (
      <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-20 transition-colors">
        <div className="max-w-md mx-auto text-center px-4">
          <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
            <Clock className="w-8 h-8" />
          </div>
          <h2 className="text-base font-bold text-slate-800 dark:text-white uppercase tracking-wide">No Active Pipelines</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed mt-2">
            You currently have no shipping records on file. Place your first order to track white-glove transit details.
          </p>
          <button
            onClick={() => setCurrentPage('shop')}
            className="bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-bold px-6 py-3 rounded-xl mt-5 cursor-pointer"
          >
            Browse Collection
          </button>
        </div>
      </div>
    );
  }

  // Determine stage levels for timeline highlight
  const stages = [
    { title: 'Order Placed & Secured', desc: 'Transaction verified under secure SSL billing.', status: 'completed', time: '10:14 AM' },
    { title: 'Architectural Inspection', desc: 'Fixtures examined by master glassblowing teams.', status: activeOrder.status !== 'Pending' ? 'completed' : 'active', time: '12:30 PM' },
    { title: 'Transit Dispatched', desc: 'Secured inside climate-controlled white-glove containers.', status: activeOrder.status === 'Delivered' ? 'completed' : (activeOrder.status === 'Shipped' ? 'active' : 'upcoming'), time: 'In Transit' },
    { title: 'Delivered', desc: 'Securely installed or handoff confirmed at coordinates.', status: activeOrder.status === 'Delivered' ? 'active' : 'upcoming', time: 'Pending Delivery' }
  ];

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Tracking Header */}
        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-sm mb-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#F4B400] font-bold uppercase">White-Glove Tracking Pipeline</span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase mt-0.5">
              Order {activeOrder.id}
            </h1>
            <p className="text-xs text-slate-400 font-mono mt-1 font-semibold">
              Estimated Delivery: <span className="text-slate-800 dark:text-white font-bold">{activeOrder.status === 'Delivered' ? 'Delivered' : 'June 29, 2026'}</span>
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end font-mono">
            <span className="bg-amber-500/10 border border-amber-500/20 text-[#F4B400] text-xs font-bold px-4 py-1.5 rounded-full uppercase">
              {activeOrder.status}
            </span>
            <span className="text-[10px] text-slate-400 mt-1.5 font-semibold">Carrier: Lumen Logistics Premium</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Column A: Timeline Status Tracker */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-md flex flex-col gap-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white pb-3 border-b border-gray-100 dark:border-slate-800">
              Delivery Steps
            </h3>

            {/* Vertical timeline tree */}
            <div className="flex flex-col gap-8 relative pl-6 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100 dark:before:bg-slate-800">
              {stages.map((stage, idx) => (
                <div key={idx} className="relative flex gap-4 text-xs">
                  
                  {/* Circle Indicator */}
                  <div className={`absolute -left-[23px] w-[16px] h-[16px] rounded-full border-4 bg-white dark:bg-slate-900 transition-all ${
                    stage.status === 'completed' 
                      ? 'border-[#F4B400] shadow-[0_0_8px_rgba(244,180,0,0.5)] bg-[#F4B400]' 
                      : (stage.status === 'active' ? 'border-amber-400' : 'border-gray-200 dark:border-slate-850')
                  }`} />

                  {/* Text Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className={`font-bold uppercase tracking-wide ${stage.status === 'completed' || stage.status === 'active' ? 'text-slate-800 dark:text-white' : 'text-slate-400'}`}>
                        {stage.title}
                      </h4>
                      <span className="text-[10px] font-mono text-slate-400 shrink-0 pl-2">{stage.time}</span>
                    </div>
                    <p className={`leading-relaxed text-[11px] ${stage.status === 'completed' || stage.status === 'active' ? 'text-slate-500' : 'text-slate-400/70'}`}>
                      {stage.desc}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Column B: Simulated Transit Vector Map */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-md flex flex-col gap-5 self-start">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white pb-3 border-b border-gray-100 dark:border-slate-800">
              Bespoke Transit Map
            </h3>

            <div className="aspect-[4/3] w-full rounded-2xl bg-slate-950 border border-white/5 relative overflow-hidden flex flex-col items-center justify-center p-6 text-center text-white text-xs">
              
              {/* Ethereal map vector dots */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950 via-slate-950 to-slate-950 opacity-90" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px] opacity-20" />

              {/* Path SVG */}
              <svg className="absolute inset-0 w-full h-full p-8 z-10" viewBox="0 0 200 150">
                <path d="M 20,130 Q 80,40 180,20" fill="none" stroke="#F4B400" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                
                {/* Glowing vehicle beacon */}
                {activeOrder.status !== 'Delivered' && (
                  <circle cx="100" cy="65" r="5" fill="#F4B400" className="animate-ping" />
                )}
                {activeOrder.status !== 'Delivered' && (
                  <circle cx="100" cy="65" r="3.5" fill="#F4B400" />
                )}

                {/* Nodes */}
                <circle cx="20" cy="130" r="4" fill="#34D399" />
                <circle cx="180" cy="20" r="4" fill="#F4B400" />
              </svg>

              <div className="relative z-20 flex flex-col items-center gap-2 mt-auto">
                <Truck className="w-8 h-8 text-[#F4B400] animate-bounce" />
                <div>
                  <span className="block font-mono text-[10px] font-bold text-amber-400 uppercase">TRANSIT ROUTE SECURED</span>
                  <span className="text-[11px] text-slate-350 block mt-1">Cargo heading through Central Waypoint</span>
                </div>
              </div>

            </div>

            {/* Address coords brief */}
            <div className="flex gap-3 items-start text-xs pt-2">
              <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-slate-800 dark:text-white">Delivery Coordinates:</span>
                <p className="text-slate-500 leading-normal">{activeOrder.shippingAddress.fullName}</p>
                <p className="text-slate-550 dark:text-slate-400 font-mono text-[11px] mt-0.5 font-semibold">
                  {activeOrder.shippingAddress.addressLine1}, {activeOrder.shippingAddress.city}, {activeOrder.shippingAddress.state} {activeOrder.shippingAddress.postalCode}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
