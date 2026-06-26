/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';
import { useApp } from '../context/AppContext';
import { X, Star, ShoppingCart, ShieldCheck, Heart, RefreshCw } from 'lucide-react';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addToCart, toggleWishlist, wishlist, toggleCompare, compareList, setCurrentPage } = useApp();
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [qty, setQty] = useState(1);

  const isWishlisted = wishlist.includes(product.id);
  const isComparing = compareList.includes(product.id);

  const handleAddToCart = () => {
    addToCart(product, qty);
    onClose();
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    onClose();
    setCurrentPage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
      
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose} 
      />

      {/* Modal Positioning */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        
        <div className="relative transform overflow-hidden rounded-3xl bg-white dark:bg-slate-900 text-left align-middle shadow-2xl transition-all w-full max-w-4xl border border-gray-100 dark:border-slate-800 animate-in zoom-in-95 duration-200">
          
          {/* Close trigger */}
          <button
            onClick={onClose}
            className="absolute right-5 top-5 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors z-10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Visual Section */}
            <div className="p-6 md:p-8 bg-slate-50 dark:bg-slate-950/40 flex flex-col gap-4 border-r border-slate-100 dark:border-slate-800/40">
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
                <img 
                  src={selectedImage} 
                  alt={product.name} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnail Gallery */}
              {product.images.length > 1 && (
                <div className="flex gap-2.5 overflow-x-auto scrollbar-none pb-2">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                        selectedImage === img ? 'border-amber-500 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`Thumb ${index}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* details specifications */}
            <div className="p-6 md:p-8 flex flex-col justify-between">
              <div>
                
                {/* Category & IDs */}
                <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-slate-400 dark:text-amber-400/80 font-semibold mb-2">
                  <span>{product.category}</span>
                  <span>SKU: {product.id}</span>
                </div>

                {/* Title */}
                <h2 className="text-xl font-bold text-slate-900 dark:text-white leading-snug mb-3">
                  {product.name}
                </h2>

                {/* Star rating summaries */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} 
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono">
                    {product.rating} ({product.reviewsCount} customer reviews)
                  </span>
                </div>

                {/* Pricing section */}
                <div className="flex items-baseline gap-3 mb-4">
                  {product.discountPrice ? (
                    <>
                      <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white font-mono">
                        ${product.discountPrice}
                      </span>
                      <span className="text-sm text-slate-400 line-through font-mono">
                        ${product.price}
                      </span>
                      <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-mono">
                        Save ${product.price - product.discountPrice}
                      </span>
                    </>
                  ) : (
                    <span className="text-2xl font-extrabold text-[#1E293B] dark:text-white font-mono">
                      ${product.price}
                    </span>
                  )}
                </div>

                {/* Description brief */}
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-5">
                  {product.description}
                </p>

                {/* Stock details */}
                <div className="flex items-center gap-2 mb-5">
                  <div className={`w-2.5 h-2.5 rounded-full ${product.stock > 0 ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {product.stock > 0 ? `In Stock (${product.stock} units available)` : 'Out of Stock'}
                  </span>
                </div>

                {/* Spec short table */}
                <div className="border-t border-b border-gray-100 dark:border-slate-800 py-3 mb-6">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 block mb-2 font-semibold">
                    Technical Specifications
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {Object.entries(product.specifications).slice(0, 3).map(([key, val]) => (
                      <div key={key} className="flex flex-col">
                        <span className="text-slate-400 font-medium">{key}</span>
                        <span className="text-slate-800 dark:text-slate-200 font-semibold truncate">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Cart action handles */}
              <div>
                
                {product.stock > 0 ? (
                  <div className="flex flex-col sm:flex-row gap-3">
                    
                    {/* Quantity selectors */}
                    <div className="flex items-center border border-gray-200 dark:border-slate-700 rounded-xl overflow-hidden self-start sm:self-auto h-12">
                      <button 
                        onClick={() => setQty(prev => Math.max(1, prev - 1))}
                        className="px-3 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 font-bold"
                      >
                        -
                      </button>
                      <span className="px-4 text-xs font-bold text-slate-800 dark:text-white font-mono">
                        {qty}
                      </span>
                      <button 
                        onClick={() => setQty(prev => Math.min(product.stock, prev + 1))}
                        className="px-3 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 font-bold"
                      >
                        +
                      </button>
                    </div>

                    {/* Action buttons */}
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 bg-[#1E293B] hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700/80 text-white text-xs font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer h-12 shadow-md"
                    >
                      <ShoppingCart className="w-4 h-4 text-[#F4B400]" /> Add to Cart
                    </button>

                    <button
                      onClick={handleBuyNow}
                      className="flex-1 bg-[#F4B400] hover:bg-amber-500 text-slate-950 text-xs font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer h-12 shadow-lg shadow-amber-500/10"
                    >
                      Buy Now
                    </button>

                  </div>
                ) : (
                  <div className="bg-red-50 dark:bg-red-950/20 text-red-500 p-3 rounded-xl text-xs font-medium text-center border border-red-100 dark:border-red-900/30">
                    Currently out of stock. Contact concierge to place custom commissions.
                  </div>
                )}

                {/* Quick utility rows */}
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-50 dark:border-slate-800/20 text-xs text-slate-400 font-mono">
                  <button 
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex items-center gap-1 hover:text-red-500 transition-colors cursor-pointer ${isWishlisted ? 'text-red-500 font-semibold' : ''}`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
                    <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
                  </button>
                  <button 
                    onClick={() => toggleCompare(product.id)}
                    className={`flex items-center gap-1 hover:text-amber-500 transition-colors cursor-pointer ${isComparing ? 'text-amber-500 font-semibold' : ''}`}
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>{isComparing ? 'Comparing' : 'Compare Specs'}</span>
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
