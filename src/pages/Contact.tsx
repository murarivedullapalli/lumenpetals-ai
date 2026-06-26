/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FAQS } from '../data';
import { Mail, Phone, Clock, MapPin, Send, CheckCircle2, ChevronDown } from 'lucide-react';

export default function Contact() {
  // Contact Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // FAQ Accordion State
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Map Interactive Pin State
  const [activePin, setActivePin] = useState<'ny' | 'la' | 'milan'>('ny');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  const showroomDetails = {
    ny: { name: 'Manhattan Atelier Showroom', addr: '450 Fifth Avenue, Suite 1200, NY, NY 10018', phone: '+1 (212) 555-7890' },
    la: { name: 'Beverly Hills Design Lounge', addr: '9400 Wilshire Boulevard, Suite 300, Beverly Hills, CA 90212', phone: '+1 (310) 555-3412' },
    milan: { name: 'Milano Glassworks Studio', addr: 'Via della Spiga, 8, 20121 Milano, MI, Italy', phone: '+39 02 555 4321' }
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="text-[10px] font-mono tracking-widest text-[#F4B400] font-bold uppercase">CONNECT WITH US</span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
            Architectural Concierge
          </h1>
          <div className="w-12 h-0.5 bg-amber-400" />
          <p className="text-xs text-slate-500 dark:text-slate-450 leading-relaxed mt-1">
            Have a spatial layout plan ready for evaluation? Arrange details with our advisors or inquire about bespoke glassblowing lengths.
          </p>
        </div>

        {/* Contact form & Info column matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Column A: Form */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-10 rounded-3xl shadow-xl">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-850 dark:text-white mb-6 pb-2 border-b border-gray-150 dark:border-slate-800">
              Submit Direct Commission Inquiry
            </h3>

            {submitted && (
              <div className="mb-6 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-4 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium animate-in slide-in-from-top-3 duration-250">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                <span>Your commission inquiry was secure-dispatched. An architectural advisor will connect shortly.</span>
              </div>
            )}

            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sterling Thorne"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3.5 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Email Coordinates</label>
                  <input
                    type="email"
                    required
                    placeholder="sterling@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3.5 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-400 font-semibold font-mono uppercase text-[9px]">Project Outline / Inquiry details</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Outline ceiling heights, spatial themes, or selected LumenPetals SKU numbers..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 text-slate-900 dark:text-white px-4 py-3.5 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer text-xs uppercase tracking-wider mt-2 shadow-md"
              >
                Dispatch Inquiry <Send className="w-3.5 h-3.5" />
              </button>

            </form>
          </div>

          {/* Column B: Contact info metadata */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Showroom Map preview */}
            <div className="bg-slate-950 border border-white/5 p-6 rounded-3xl relative overflow-hidden flex flex-col text-white text-xs">
              
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-4 z-10">Showroom Locations</h4>

              {/* Vector SVG World map */}
              <div className="aspect-[16/10] bg-slate-900 rounded-2xl relative mb-4 flex items-center justify-center border border-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-900 to-slate-950 opacity-90" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:10px_10px]" />

                <svg className="absolute inset-0 w-full h-full p-6 z-10" viewBox="0 0 200 120">
                  {/* North America dots */}
                  <circle cx="45" cy="45" r="1.5" fill="#475569" />
                  <circle cx="35" cy="50" r="1.5" fill="#475569" />
                  
                  {/* Europe dots */}
                  <circle cx="105" cy="40" r="1.5" fill="#475569" />
                  <circle cx="110" cy="45" r="1.5" fill="#475569" />

                  {/* Active Pins */}
                  {/* LA Pin */}
                  <circle cx="35" cy="50" r={activePin === 'la' ? '5' : '3'} fill={activePin === 'la' ? '#F4B400' : '#475569'} className="cursor-pointer transition-all" onClick={() => setActivePin('la')} />
                  {/* NY Pin */}
                  <circle cx="45" cy="45" r={activePin === 'ny' ? '5' : '3'} fill={activePin === 'ny' ? '#F4B400' : '#475569'} className="cursor-pointer transition-all" onClick={() => setActivePin('ny')} />
                  {/* Milan Pin */}
                  <circle cx="105" cy="40" r={activePin === 'milan' ? '5' : '3'} fill={activePin === 'milan' ? '#F4B400' : '#475569'} className="cursor-pointer transition-all" onClick={() => setActivePin('milan')} />
                </svg>

                <div className="absolute bottom-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-full text-[9px] font-mono border border-white/5 uppercase font-bold text-[#F4B400] z-20">
                  Click pins to reveal studio
                </div>
              </div>

              {/* Selected location coordinates details */}
              <div className="flex flex-col gap-1 z-10 animate-in fade-in-50 duration-200 bg-slate-900/50 p-4 rounded-xl border border-white/5">
                <span className="font-bold text-[#F4B400] text-xs uppercase tracking-wider">{showroomDetails[activePin].name}</span>
                <span className="text-slate-400 text-[11px] leading-normal mt-0.5">{showroomDetails[activePin].addr}</span>
                <span className="text-slate-500 font-mono text-[10px] mt-1">{showroomDetails[activePin].phone}</span>
              </div>

            </div>

            {/* General contact support data */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl flex flex-col gap-4 text-xs shadow-sm">
              <div className="flex gap-3 items-start">
                <Phone className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-white uppercase tracking-wider">Direct Hotline</span>
                  <p className="text-slate-400 mt-0.5">+1 (800) LUMEN-PL (586-3675)</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-white uppercase tracking-wider">Concierge Dispatch</span>
                  <p className="text-slate-400 mt-0.5">concierge@lumenpetals.com</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Clock className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold text-slate-800 dark:text-white uppercase tracking-wider">Showroom Hours</span>
                  <p className="text-slate-400 mt-0.5">Monday – Friday: 09:00 – 18:00 EST</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic FAQ Accordion */}
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <h3 className="text-center text-sm font-bold uppercase tracking-[0.15em] text-[#F4B400] mb-6">
            Frequently Asked Inquiries
          </h3>

          <div className="flex flex-col gap-3.5 text-xs sm:text-sm">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex justify-between items-center font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide cursor-pointer text-xs"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-350 ${isOpen ? 'rotate-180 text-[#F4B400]' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-450 animate-in slide-in-from-top-2 duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
