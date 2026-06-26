/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Compass, Shield, Award } from 'lucide-react';

export default function About() {
  const { setCurrentPage } = useApp();

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Hero banner */}
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-4 mb-16">
          <span className="text-[10px] font-mono tracking-widest text-[#F4B400] font-bold uppercase">THE LEGACY OF LUMENPETALS</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
            Light of Life
          </h1>
          <div className="w-12 h-0.5 bg-amber-400" />
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed mt-2">
            Established with a solitary vision to synthesize high-end architectural geometries with natural light refractions. Our fixtures do not merely illuminate spaces; they construct atmosphere, comfort, and state.
          </p>
        </div>

        {/* Dynamic Column layout: Story & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-10 rounded-3xl shadow-sm">
          <div className="lg:col-span-6 aspect-square sm:aspect-[4/3] bg-slate-900 border border-white/5 rounded-2xl overflow-hidden shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80" 
              alt="Artisanal glassblowing" 
              className="w-full h-full object-cover opacity-90"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5 text-xs sm:text-sm leading-relaxed text-slate-650 dark:text-slate-350">
            <span className="text-[10px] font-mono tracking-wider text-amber-500 uppercase font-bold">FOUNDERS' BIOGRAPHY</span>
            <h2 className="text-xl font-extrabold text-slate-850 dark:text-white tracking-tight leading-snug uppercase">
              Merging Hand-Finished Crystals with Matter Automation
            </h2>
            <p>
              In 2012, our founders set out to replace the industrial, cold fluorescent lamps dominating offices and hotels with organic refractions. Traveling to Murano, Italy, they partnered with master glass artisans to secure structural recipes that distribute warm auroras evenly across massive spaces.
            </p>
            <p>
              Today, LumenPetals represents the pinnacle of premium architectural lighting. By integrating the newest smart-home standards, we allow custom scheduling of brightness, warmth, and color refractions directly synced with biological circadian rhythms.
            </p>
            
            <div className="mt-2 border-l-2 border-amber-400 pl-4 py-1 italic font-medium text-slate-800 dark:text-slate-200">
              “Light is the primary architectural material. It determines how we perceive scale, warmth, and the passing of time.”
            </div>
          </div>
        </div>

        {/* Brand Pillars Grid */}
        <div className="text-center mb-10"><h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#F4B400]">Our Core Pillars</h3></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: <Compass className="w-6 h-6 text-amber-500" />, title: 'Circadian Integration', desc: 'Fixtures calibrated to slowly shift spectrums, aiding sleep patterns and focus throughout daylight cycles.' },
            { icon: <Shield className="w-6 h-6 text-amber-500" />, title: 'Structural Integrity', desc: 'Solid brass, K9 lead-free crystals, and powder-coated aerospace aluminum built to endure generations.' },
            { icon: <Sparkles className="w-6 h-6 text-amber-500" />, title: 'Master Glass Blowing', desc: 'Ethereal refractions made possible by hand-finishing each glass petal component over custom copper kilns.' }
          ].map((pillar, i) => (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-8 rounded-2xl flex flex-col items-center text-center gap-4 hover:shadow-md transition-shadow">
              <div className="p-3 bg-amber-500/5 rounded-full border border-amber-400/10">
                {pillar.icon}
              </div>
              <h4 className="text-sm font-bold text-slate-850 dark:text-white uppercase tracking-wider">{pillar.title}</h4>
              <p className="text-xs text-slate-450 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden">
          <div className="absolute right-10 bottom-0 w-80 h-80 bg-amber-500/5 rounded-full filter blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-lg mx-auto flex flex-col items-center gap-4">
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide">Ready to design your Atmosphere?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Explore our full collection or coordinate directly with our architectural consulting division to pre-commission custom lengths.
            </p>
            <button
              onClick={() => {
                setCurrentPage('shop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#F4B400] hover:bg-amber-500 text-slate-950 text-xs font-bold px-8 py-3.5 rounded-xl mt-4 cursor-pointer"
            >
              Shop Ethereal Collection
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
