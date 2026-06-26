/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, ShoppingCart, Star, RefreshCw } from 'lucide-react';

interface CompareModalProps {
  onClose: () => void;
}

export default function CompareModal({ onClose }: CompareModalProps) {
  const { compareList, toggleCompare, products, addToCart, setCurrentPage } = useApp();

  const comparedProducts = products.filter(p => compareList.includes(p.id));

  // Extract all unique specification keys across all compared products
  const specKeys = Array.from(
    new Set(
      comparedProducts.flatMap(p => Object.keys(p.specifications))
    )
  ) as string[];

  const handleAddToCart = (p: any) => {
    addToCart(p, 1);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
      
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" 
        onClick={onClose} 
      />

      {/* Center Layout */}
      <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
        
        <div className="relative transform overflow-hidden rounded-3xl bg-white dark:bg-slate-900 shadow-2xl transition-all w-full max-w-5xl border border-gray-100 dark:border-slate-800 animate-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950/20">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Compare Masterpieces
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Review side-by-side architectural specifications for up to 3 selected fixtures.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* comparison Grid */}
          <div className="p-6 overflow-x-auto">
            {comparedProducts.length === 0 ? (
              <div className="text-center py-16 flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400">
                  <RefreshCw className="w-8 h-8" />
                </div>
                <div className="max-w-xs">
                  <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                    Compare Board Empty
                  </h3>
                  <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed mt-1">
                    Select the comparison checkbox on any product card or detail page to compare their properties.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setCurrentPage('shop');
                    onClose();
                  }}
                  className="bg-[#1E293B] hover:bg-slate-800 text-white text-xs font-bold px-5 py-2.5 rounded-xl cursor-pointer"
                >
                  Browse Collection
                </button>
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-slate-800">
                    <th className="w-1/4 py-4 text-xs uppercase font-mono tracking-wider text-slate-400">Specification</th>
                    {comparedProducts.map((p) => (
                      <th key={p.id} className="p-4 w-1/4 align-top">
                        <div className="flex flex-col gap-3 relative group/compare">
                          {/* Remove button */}
                          <button
                            onClick={() => toggleCompare(p.id)}
                            className="absolute -top-1 -right-1 text-slate-400 hover:text-red-500 transition-colors p-1"
                            title="Remove from comparison"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          
                          <img 
                            src={p.image} 
                            alt={p.name} 
                            className="w-24 h-24 object-cover rounded-xl border border-gray-100 dark:border-slate-800" 
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="text-[9px] uppercase font-mono text-amber-500 font-semibold">{p.category}</span>
                            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2 mt-0.5">{p.name}</h4>
                            <div className="flex items-center gap-1 mt-1">
                              <Star className="w-3 h-3 text-amber-400 fill-current" />
                              <span className="text-[10px] font-semibold text-slate-500 font-mono">{p.rating}</span>
                            </div>
                            <span className="text-sm font-extrabold text-[#1E293B] dark:text-slate-100 font-mono mt-1 block">
                              ${p.discountPrice ?? p.price}
                            </span>
                          </div>
                          
                          <button
                            onClick={() => handleAddToCart(p)}
                            disabled={p.stock === 0}
                            className="w-full bg-[#1E293B] hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-[11px] font-bold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <ShoppingCart className="w-3.5 h-3.5 text-[#F4B400]" /> {p.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/35">
                    <td className="py-4 text-xs font-mono text-slate-500 uppercase tracking-wider">SKU / Model</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 text-xs font-bold text-slate-800 dark:text-slate-200 font-mono">{p.id}</td>
                    ))}
                  </tr>
                  <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-800/35">
                    <td className="py-4 text-xs font-mono text-slate-500 uppercase tracking-wider">Inventory Status</td>
                    {comparedProducts.map((p) => (
                      <td key={p.id} className="p-4 text-xs font-bold font-mono">
                        {p.stock > 0 ? (
                          <span className="text-emerald-500">In Stock ({p.stock})</span>
                        ) : (
                          <span className="text-red-500">Backorder</span>
                        )}
                      </td>
                    ))}
                  </tr>
                  
                  {/* Dynamic Technical Specs Rows */}
                  {specKeys.map((key) => (
                    <tr key={key} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/35">
                      <td className="py-4 text-xs font-semibold text-slate-500 capitalize">{key}</td>
                      {comparedProducts.map((p) => (
                        <td key={p.id} className="p-4 text-xs text-slate-850 dark:text-slate-300 leading-relaxed font-medium">
                          {(p.specifications as Record<string, string>)[key] || <span className="text-slate-350">—</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer controls */}
          <div className="p-6 border-t border-gray-100 dark:border-slate-800 flex justify-end gap-3 bg-slate-50 dark:bg-slate-950/20">
            <button
              onClick={onClose}
              className="border border-gray-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold px-6 py-2.5 rounded-xl cursor-pointer"
            >
              Close Board
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
