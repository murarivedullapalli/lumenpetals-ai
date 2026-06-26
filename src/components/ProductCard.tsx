/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingCart, Eye, Star, CheckSquare, Square, RefreshCw } from 'lucide-react';

interface ProductCardProps {
  key?: any;
  product: Product;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const {
    setCurrentPage,
    setSelectedProductId,
    addToCart,
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    addToRecentlyViewed
  } = useApp();

  const isWishlisted = wishlist.includes(product.id);
  const isComparing = compareList.includes(product.id);

  const handleCardClick = () => {
    addToRecentlyViewed(product.id);
    setSelectedProductId(product.id);
    setCurrentPage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleCompareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleCompare(product.id);
  };

  const roundedRating = Math.round(product.rating);

  return (
    <div 
      className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1 relative"
      onClick={handleCardClick}
    >
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
        {product.isBestSeller && (
          <span className="bg-[#1E293B] text-white text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full uppercase shadow-sm">
            Best Seller
          </span>
        )}
        {product.isNewArrival && (
          <span className="bg-amber-500 text-slate-950 text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full uppercase shadow-sm">
            New Arrival
          </span>
        )}
        {product.stock <= 5 && (
          <span className="bg-red-500 text-white text-[9px] font-mono font-bold tracking-wider px-2 py-0.5 rounded-full uppercase shadow-sm animate-pulse">
            Only {product.stock} Left
          </span>
        )}
      </div>

      {/* Absolute Utilities (Wishlist & Compare) */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5">
        <button
          onClick={handleWishlistClick}
          className={`p-2.5 rounded-full shadow-md backdrop-blur transition-all duration-300 cursor-pointer ${
            isWishlisted 
              ? 'bg-red-50 text-red-500 hover:scale-110' 
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:scale-110'
          }`}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        <button
          onClick={handleCompareClick}
          className={`p-2.5 rounded-full shadow-md backdrop-blur transition-all duration-300 cursor-pointer ${
            isComparing 
              ? 'bg-amber-500 text-slate-950 hover:scale-110' 
              : 'bg-white/90 dark:bg-slate-800/90 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 hover:scale-110'
          }`}
          title={isComparing ? 'Comparing spec' : 'Add to compare'}
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      {/* Elegant Product Image (With zoom & hover overlay) */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden border-b border-slate-50 dark:border-slate-800/30">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          referrerPolicy="no-referrer"
        />
        
        {/* Hover action overlay sheet */}
        <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2.5">
          <button
            onClick={handleQuickViewClick}
            className="bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Eye className="w-4.5 h-4.5" /> Quick View
          </button>
          
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="bg-amber-500 hover:bg-amber-600 disabled:bg-slate-300 disabled:text-slate-500 text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-4.5 h-4.5" /> {product.stock === 0 ? 'Out of Stock' : 'Add To Cart'}
          </button>
        </div>
      </div>

      {/* Info Body */}
      <div className="p-5 flex-1 flex flex-col gap-2">
        {/* Category breadcrumb */}
        <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-amber-400/80 font-medium">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-sans text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Ratings block */}
        <div className="flex items-center gap-1 mt-auto">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`w-3.5 h-3.5 ${i < roundedRating ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} 
              />
            ))}
          </div>
          <span className="text-[10px] text-slate-400 font-semibold font-mono">
            {product.rating} ({product.reviewsCount})
          </span>
        </div>

        {/* Pricing tag */}
        <div className="flex items-baseline gap-2 mt-1">
          {product.discountPrice ? (
            <>
              <span className="text-base font-extrabold text-[#1E293B] dark:text-slate-100 font-mono">
                ${product.discountPrice}
              </span>
              <span className="text-xs text-slate-400 line-through font-mono">
                ${product.price}
              </span>
              <span className="text-[10px] text-emerald-500 font-bold font-mono">
                Save {Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
              </span>
            </>
          ) : (
            <span className="text-base font-extrabold text-[#1E293B] dark:text-slate-100 font-mono">
              ${product.price}
            </span>
          )}
        </div>

        {/* Compare option status */}
        <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-slate-50 dark:border-slate-800/30 text-[10px] text-slate-400 font-mono hover:text-amber-500 transition-colors">
          <input 
            type="checkbox" 
            checked={isComparing} 
            onChange={handleCompareClick}
            className="w-3.5 h-3.5 rounded border-gray-300 accent-amber-500 cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          />
          <span>Compare Specifications</span>
        </div>

      </div>
    </div>
  );
}
