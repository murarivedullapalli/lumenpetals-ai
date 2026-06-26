/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Sparkles, ArrowRight, ShieldCheck, Heart, RotateCcw, Truck } from 'lucide-react';

interface HomeProps {
  onQuickView: (product: any) => void;
}

export default function Home({ onQuickView }: HomeProps) {
  const {
    setCurrentPage,
    setSelectedCategory,
    products,
    setSelectedProductId
  } = useApp();

  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 4);
  const newArrivals = products.filter(p => p.isNewArrival).slice(0, 4);

  const handleShopNow = () => {
    setSelectedCategory(null);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFeaturedProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="font-sans bg-[#FFF8E7]/40 dark:bg-slate-950/20 transition-colors duration-300">
      
      {/* 1. PREMIUM HERO SECTION */}
      <section id="lp-hero" className="relative bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950 text-white min-h-[640px] flex items-center overflow-hidden py-16">
        
        {/* Soft Gold Radial Glow Background Elements */}
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-amber-500/10 rounded-full filter blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-indigo-500/15 rounded-full filter blur-[100px] pointer-events-none" />

        {/* Diagonal geometric light beams */}
        <div className="absolute -top-1/2 left-1/4 w-[1px] h-[200%] bg-gradient-to-b from-transparent via-amber-400/20 to-transparent rotate-45 transform pointer-events-none" />
        <div className="absolute -top-1/2 right-1/4 w-[1px] h-[200%] bg-gradient-to-b from-transparent via-amber-400/15 to-transparent -rotate-45 transform pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-1.5 rounded-full">
              <Sparkles className="w-4 h-4 text-[#F4B400] animate-spin" />
              <span className="text-[10px] font-mono tracking-widest uppercase font-semibold text-amber-300">
                LUMENPETALS DESIGN STUDIOS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1] max-w-xl">
              Architectural <span className="text-[#F4B400] drop-shadow-[0_0_12px_rgba(244,180,0,0.3)]">Light</span> of Life.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              Introduce ethereal warmth, bespoke glass refractions, and smart, energy-efficient automation into your grand residence or office. Hand-crafted by master glassblowers and lighting specialists.
            </p>

            <div className="flex flex-wrap gap-4 mt-4 w-full sm:w-auto">
              <button
                onClick={handleShopNow}
                className="w-full sm:w-auto bg-[#F4B400] hover:bg-amber-500 text-slate-950 font-bold text-sm px-8 py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] cursor-pointer"
              >
                Shop Now <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleCategoryClick('Chandeliers')}
                className="w-full sm:w-auto border border-white/20 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm px-8 py-4 rounded-xl transition-all cursor-pointer"
              >
                Explore Collection
              </button>
            </div>

            {/* Micro details */}
            <div className="flex gap-8 mt-6 pt-6 border-t border-white/10 w-full text-xs font-mono text-slate-400">
              <div>
                <span className="block text-xl font-bold text-[#F4B400] font-sans">100%</span>
                <span>K9 Crystal Grade</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-sans">Matter</span>
                <span>Smart Home Standard</span>
              </div>
              <div>
                <span className="block text-xl font-bold text-white font-sans">5-Year</span>
                <span>Structural Warranty</span>
              </div>
            </div>

          </div>

          {/* Right Hero: Feature Product Card Showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            
            {/* Glowing background ring */}
            <div className="absolute w-[440px] h-[440px] border border-amber-400/10 rounded-full animate-spin [animation-duration:40s]" />
            <div className="absolute w-[340px] h-[340px] border border-white/5 rounded-full" />

            <div 
              onClick={() => handleFeaturedProductClick('LP-101')}
              className="relative w-full max-w-sm bg-slate-950/40 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-md hover:border-amber-400/30 transition-all duration-500 group/hero-card cursor-pointer"
            >
              <div className="aspect-square w-full rounded-2xl overflow-hidden mb-4 relative bg-slate-900 border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=600&q=80" 
                  alt="Aurelia" 
                  className="w-full h-full object-cover group-hover/hero-card:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 left-3 bg-amber-500 text-slate-950 text-[9px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-full">
                  Featured Masterpiece
                </span>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] uppercase font-mono tracking-wider text-amber-400 font-semibold">Grand Chandeliers</span>
                <h3 className="text-sm font-bold text-white group-hover/hero-card:text-amber-400 transition-colors">
                  Aurelia Cascading Crystal Chandelier
                </h3>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-white/5">
                  <span className="text-xs text-slate-400 font-mono">Premium Refraction</span>
                  <span className="text-sm font-bold text-amber-400 font-mono">$1,999 <span className="text-[10px] text-slate-500 line-through">$2,499</span></span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </section>

      {/* 2. REASSURANCE TRUST ROW */}
      <section className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800/50 py-10 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Truck className="w-6 h-6 text-[#F4B400]" />, title: 'White-Glove Shipping', desc: 'Complimentary transit insurance on all orders over $500.' },
              { icon: <ShieldCheck className="w-6 h-6 text-[#F4B400]" />, title: '5-Year Warranty', desc: 'Guaranteed certified long-term engineering reliability.' },
              { icon: <RotateCcw className="w-6 h-6 text-[#F4B400]" />, title: 'Damage Protection', desc: 'Complimentary crystal replacement within 48 hours.' },
              { icon: <Sparkles className="w-6 h-6 text-[#F4B400]" />, title: 'Bespoke Advisory', desc: 'Free consultation with our architectural designers.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="p-3 bg-amber-500/5 rounded-xl border border-amber-400/10">
                  {item.icon}
                </div>
                <div className="flex flex-col gap-0.5">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wide">{item.title}</h4>
                  <p className="text-xs text-slate-400 dark:text-slate-450 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED CATEGORIES SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4B400] font-bold">
                Bespoke Selections
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                Architectural Settings
              </h2>
            </div>
            <button 
              onClick={handleShopNow}
              className="text-xs font-semibold text-[#F4B400] hover:underline font-mono uppercase tracking-widest flex items-center gap-1.5 self-start cursor-pointer"
            >
              Browse All Categories <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: 'Chandeliers', 
                desc: 'Grand Dining Halls', 
                img: 'https://images.unsplash.com/photo-1543248939-ff40856f65d4?auto=format&fit=crop&w=500&q=80' 
              },
              { 
                name: 'Pendant Lights', 
                desc: 'Kitchen Islands & Bars', 
                img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80' 
              },
              { 
                name: 'Wall Lights', 
                desc: 'Ambient Bedside Sconces', 
                img: 'https://images.unsplash.com/photo-1606163351913-05ec103b415a?auto=format&fit=crop&w=500&q=80' 
              },
              { 
                name: 'Smart Lights', 
                desc: 'Responsive Atmosphere Control', 
                img: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=500&q=80' 
              }
            ].map((cat, i) => (
              <div 
                key={i}
                onClick={() => handleCategoryClick(cat.name)}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-all duration-300 z-10" />
                <img 
                  src={cat.img} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                
                {/* Text Content */}
                <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-1 text-white">
                  <span className="text-[10px] font-mono tracking-widest text-amber-400 uppercase font-bold">{cat.desc}</span>
                  <h3 className="text-lg font-bold group-hover:text-amber-400 transition-colors uppercase tracking-wide">{cat.name}</h3>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BEST SELLERS SECTION */}
      <section className="py-20 bg-white dark:bg-[#0F172A]/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4B400] font-bold">
                Masterpiece Vault
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                Our Best Sellers
              </h2>
            </div>
            <button 
              onClick={handleShopNow}
              className="text-xs font-semibold text-[#F4B400] hover:underline font-mono uppercase tracking-widest flex items-center gap-1.5 self-start cursor-pointer"
            >
              Browse Full Catalog <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={onQuickView} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* 5. NEW ARRIVALS SECTION */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4B400] font-bold">
                Ethereal Innovation
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                New Arrivals
              </h2>
            </div>
            <button 
              onClick={handleShopNow}
              className="text-xs font-semibold text-[#F4B400] hover:underline font-mono uppercase tracking-widest flex items-center gap-1.5 self-start cursor-pointer"
            >
              Browse Full Catalog <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onQuickView={onQuickView} 
              />
            ))}
          </div>

        </div>
      </section>

      {/* 6. IMMERSIVE BRANDING PROMO SPLIT BANNER */}
      <section className="py-16 bg-[#1E293B] dark:bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-amber-400 font-bold">
              Architectural Consulting
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Bespoke Commercial Commissions & Plan Consulting
            </h2>
            <p className="text-xs sm:text-sm text-slate-350 leading-relaxed">
              Decorating a luxury hotel, a retail boutique, or residential high-rise? Our design studio provides digital layout consulting and custom glassblowing commissions tailored strictly to structural architectural designs.
            </p>
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold px-6 py-3.5 rounded-xl transition-all hover:scale-[1.02] cursor-pointer"
            >
              Book Architect Consultation
            </button>
          </div>

          <div className="lg:col-span-6 aspect-[16/10] bg-slate-900 border border-white/10 rounded-2xl overflow-hidden relative shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
              alt="Bespoke consultation" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>

        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-20 bg-white dark:bg-[#0F172A]/40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto flex flex-col items-center gap-3 mb-16">
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4B400] font-bold">
              Elite Patronage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight uppercase">
              Refined Testimonials
            </h2>
            <div className="w-12 h-0.5 bg-amber-400" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs sm:text-sm">
            {[
              {
                quote: '“The Aurelia chandelier completely redefined our penthouse dining lounge. Its crystal refractions create an ambient aurora that is mesmerizing. Absolutely pristine service.”',
                user: 'Clarissa Montgomery',
                location: 'Manhattan, NY'
              },
              {
                quote: '“Minimalist engineering at its absolute peak. The brass finish on our Helios pendants matches our kitchen bar seamlessly. Looking forward to fitting our office rooms next.”',
                user: 'Alistair Sterling',
                location: 'Austin, TX'
              },
              {
                quote: '“Matter integration works beautifully with our smart home hub. I scheduled the Lumira chandelier to ease into warm candle light around 8 PM. Incredible technology.”',
                user: 'Julian Thorne',
                location: 'Beverly Hills, CA'
              }
            ].map((t, i) => (
              <div 
                key={i} 
                className="bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/85 p-8 rounded-3xl flex flex-col justify-between gap-6"
              >
                <p className="text-slate-600 dark:text-slate-350 leading-relaxed italic">
                  {t.quote}
                </p>
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{t.user}</span>
                  <span className="text-[10px] text-slate-400 font-mono mt-0.5">{t.location}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
