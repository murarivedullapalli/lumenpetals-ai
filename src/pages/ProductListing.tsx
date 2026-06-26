/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, RefreshCw, Star, X } from 'lucide-react';

interface ProductListingProps {
  onQuickView: (product: any) => void;
}

export default function ProductListing({ onQuickView }: ProductListingProps) {
  const {
    products,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery
  } = useApp();

  // Local Filter States
  const [priceRange, setPriceRange] = useState<number>(3000);
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [sortOption, setSortOption] = useState<string>('popularity');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);

  // Clear filters helper
  const handleClearFilters = () => {
    setSelectedCategory(null);
    setPriceRange(3000);
    setSelectedRating(null);
    setSearchQuery('');
    setSortOption('popularity');
  };

  // Filtered and Sorted products
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Search Query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // 2. Category filter
    if (selectedCategory) {
      result = result.filter(p => p.category === selectedCategory);
    }

    // 3. Price filter
    result = result.filter(p => {
      const actualPrice = p.discountPrice ?? p.price;
      return actualPrice <= priceRange;
    });

    // 4. Rating filter
    if (selectedRating !== null) {
      result = result.filter(p => p.rating >= selectedRating);
    }

    // 5. Sorting
    if (sortOption === 'price-asc') {
      result.sort((a, b) => (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    } else if (sortOption === 'price-desc') {
      result.sort((a, b) => (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    } else if (sortOption === 'newest') {
      result.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else {
      // Popularity (Rating & reviews count)
      result.sort((a, b) => b.rating * b.reviewsCount - a.rating * a.reviewsCount);
    }

    return result;
  }, [products, searchQuery, selectedCategory, priceRange, selectedRating, sortOption]);

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Breadcrumbs / Header */}
        <div className="border-b border-gray-100 dark:border-slate-800 pb-6 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="text-[10px] font-mono tracking-widest text-[#F4B400] uppercase font-bold">LUMENPETALS COLLECTION</span>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1 uppercase">
              {selectedCategory ? `${selectedCategory}` : 'All Masterpieces'}
            </h1>
            <p className="text-xs text-slate-400 dark:text-slate-450 mt-1">
              Showing {processedProducts.length} premium lighting fixtures matching your filters.
            </p>
          </div>

          {/* Quick Clear Filter Bubble */}
          {(selectedCategory || priceRange < 3000 || selectedRating || searchQuery) && (
            <button 
              onClick={handleClearFilters}
              className="text-xs bg-amber-500/10 hover:bg-amber-500/20 text-[#F4B400] font-bold px-3.5 py-1.5 rounded-full border border-amber-500/20 flex items-center gap-1.5 cursor-pointer"
            >
              Clear Active Filters <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* A. LEFT RAIL FILTER PANEL (Desktop) */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800/60 shadow-sm">
            
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-slate-800">
              <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-amber-500" /> Filter Criteria
              </span>
              <button 
                onClick={handleClearFilters}
                className="text-[10px] uppercase font-mono tracking-widest text-slate-400 hover:text-amber-500"
              >
                Reset All
              </button>
            </div>

            {/* 1. Category Selector */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-extrabold">
                By Design Category
              </h4>
              <div className="flex flex-col gap-1 max-h-56 overflow-y-auto pr-1">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`text-left text-xs py-1.5 px-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                    selectedCategory === null 
                      ? 'bg-amber-500/15 text-[#F4B400] font-bold' 
                      : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  All Categories
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left text-xs py-1.5 px-2.5 rounded-lg font-medium transition-colors cursor-pointer ${
                      selectedCategory === cat 
                        ? 'bg-amber-500/15 text-[#F4B400] font-bold' 
                        : 'text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Price Range Filter */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-extrabold">
                  Max Budget
                </h4>
                <span className="text-xs font-bold font-mono text-slate-800 dark:text-white">${priceRange}</span>
              </div>
              <input 
                type="range" 
                min={50} 
                max={3000} 
                step={50}
                value={priceRange} 
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-amber-500 h-1 bg-gray-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>$50</span>
                <span>$3,000+</span>
              </div>
            </div>

            {/* 3. Rating Filters */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs uppercase font-mono tracking-widest text-slate-400 font-extrabold">
                Rating Standard
              </h4>
              <div className="flex flex-col gap-1.5 text-xs text-slate-650 dark:text-slate-300">
                {[4.8, 4.5, 4.0].map((starVal) => (
                  <label key={starVal} className="flex items-center gap-2 cursor-pointer hover:text-amber-500 transition-colors">
                    <input 
                      type="radio" 
                      name="rating" 
                      checked={selectedRating === starVal}
                      onChange={() => setSelectedRating(starVal)}
                      className="w-3.5 h-3.5 accent-amber-500"
                    />
                    <div className="flex text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(starVal) ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} />
                      ))}
                    </div>
                    <span className="font-mono text-[10px] font-bold text-slate-400">{starVal}+</span>
                  </label>
                ))}
                <button
                  onClick={() => setSelectedRating(null)}
                  className="text-left text-[10px] text-slate-400 hover:text-amber-500 font-mono mt-1"
                >
                  Clear Rating Filter
                </button>
              </div>
            </div>

          </aside>

          {/* B. RIGHT AREA: UTILITY HEADER + PRODUCT GRID */}
          <main className="lg:col-span-9 flex flex-col gap-6">
            
            {/* Sort options bar */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-3 shadow-sm">
              <span className="text-xs font-semibold text-slate-500">
                Filtered <span className="text-slate-800 dark:text-slate-250 font-bold font-mono">{processedProducts.length}</span> luxury fixtures
              </span>

              {/* Sort selector dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-mono">Sort by:</span>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="bg-slate-100 dark:bg-slate-800 border-none text-slate-800 dark:text-white rounded-lg text-xs font-semibold px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-amber-500"
                >
                  <option value="popularity">Bespoke Popularity</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="newest">New Arrivals First</option>
                </select>
              </div>
            </div>

            {/* Product cards Grid */}
            {processedProducts.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-16 text-center border border-slate-100 dark:border-slate-800/60 shadow-sm flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
                  <SlidersHorizontal className="w-8 h-8 text-slate-300 dark:text-slate-600" />
                </div>
                <div className="max-w-xs">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white uppercase tracking-wide">No Lighting Matches</h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed mt-1">
                    No items in our luxury catalog match your criteria. Try expanding your search queries or resetting filters.
                  </p>
                </div>
                <button
                  onClick={handleClearFilters}
                  className="bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 dark:text-slate-950 text-white text-xs font-bold px-6 py-3 rounded-xl transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {processedProducts.map((p) => (
                  <ProductCard 
                    key={p.id} 
                    product={p} 
                    onQuickView={onQuickView} 
                  />
                ))}
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
}
