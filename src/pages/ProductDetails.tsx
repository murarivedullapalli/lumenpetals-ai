/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import { Star, ShoppingCart, ShieldCheck, Heart, RefreshCw, Send, CheckCircle2 } from 'lucide-react';

interface ProductDetailsProps {
  onQuickView: (product: any) => void;
}

export default function ProductDetails({ onQuickView }: ProductDetailsProps) {
  const {
    selectedProductId,
    products,
    addToCart,
    wishlist,
    toggleWishlist,
    compareList,
    toggleCompare,
    reviews,
    addReview,
    setCurrentPage,
    addToRecentlyViewed
  } = useApp();

  const product = products.find(p => p.id === selectedProductId) || products[0];

  const [activeImg, setActiveImg] = useState(product.image);
  const [qty, setQty] = useState(1);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({});
  
  // Review Form state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  // Sync active image when product changes
  useEffect(() => {
    if (product) {
      setActiveImg(product.image);
      setQty(1);
      setReviewSuccess(false);
      addToRecentlyViewed(product.id);
    }
  }, [selectedProductId, product]);

  if (!product) {
    return <div className="p-16 text-center text-slate-500 font-sans">Ethereal product specifications loading...</div>;
  }

  const isWishlisted = wishlist.includes(product.id);
  const isComparing = compareList.includes(product.id);

  // Filter related products (same category, omit current)
  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // Zoom Math
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({
      transform: 'scale(1.8)',
      transformOrigin: `${x}% ${y}%`
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ transform: 'scale(1)', transformOrigin: 'center' });
  };

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    setCurrentPage('cart');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    addReview(product.id, {
      userName: reviewName,
      rating: reviewRating,
      comment: reviewComment
    });

    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 4000);
  };

  const productReviews = reviews[product.id] || [];

  return (
    <div className="font-sans bg-[#FFF8E7]/20 dark:bg-slate-950/10 min-h-screen py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Detail Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-10 rounded-3xl shadow-xl">
          
          {/* Column A: Gallery Zoom */}
          <div className="lg:col-span-6 flex flex-col gap-5">
            {/* Main Stage with Zoom */}
            <div 
              className="aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950/30 border border-gray-150 dark:border-slate-800 relative cursor-zoom-in"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img 
                src={activeImg} 
                alt={product.name} 
                style={zoomStyle}
                className="w-full h-full object-cover transition-transform duration-100 ease-out" 
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 bg-slate-950/60 text-white text-[10px] font-mono tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm pointer-events-none">
                Hover to Magnify Detail
              </span>
            </div>

            {/* Gallery Selector Slider */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                      activeImg === img ? 'border-amber-500 scale-105 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${i}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Column B: Info Specification & Purchases */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              
              {/* Categories & Badges */}
              <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-widest text-slate-400 dark:text-amber-400/80 font-bold mb-3">
                <span>{product.category}</span>
                <span>SKU: {product.id}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-4 uppercase">
                {product.name}
              </h1>

              {/* Star Rating summary */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4.5 h-4.5 ${i < Math.round(product.rating) ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} 
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 font-mono">
                  {product.rating} ({productReviews.length} authenticated reviews)
                </span>
              </div>

              {/* Pricing banner */}
              <div className="flex items-baseline gap-4 mb-6">
                {product.discountPrice ? (
                  <>
                    <span className="text-3xl font-extrabold text-[#1E293B] dark:text-white font-mono">
                      ${product.discountPrice}
                    </span>
                    <span className="text-base text-slate-400 line-through font-mono">
                      ${product.price}
                    </span>
                    <span className="bg-emerald-100 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full font-mono">
                      Save {Math.round(((product.price - product.discountPrice) / product.price) * 100)}%
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-[#1E293B] dark:text-white font-mono">
                    ${product.price}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-550 dark:text-slate-350 text-xs sm:text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Stock availability */}
              <div className="flex items-center gap-2.5 mb-8">
                <div className={`w-3 h-3 rounded-full ${product.stock > 0 ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]' : 'bg-red-400'}`} />
                <span className="text-xs font-bold text-slate-850 dark:text-slate-250">
                  {product.stock > 0 ? `In Stock (Bespoke dispatch in 24 hours)` : 'Temporarily Backordered'}
                </span>
              </div>

            </div>

            {/* Buying box */}
            <div>
              
              {product.stock > 0 ? (
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  {/* Quantity selector */}
                  <div className="flex items-center border border-gray-250 dark:border-slate-700 rounded-xl overflow-hidden h-14 bg-slate-50 dark:bg-slate-800">
                    <button 
                      onClick={() => setQty(prev => Math.max(1, prev - 1))}
                      className="px-4 py-2 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 font-extrabold transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-5 text-xs font-bold text-slate-800 dark:text-white font-mono">
                      {qty}
                    </span>
                    <button 
                      onClick={() => setQty(prev => Math.min(product.stock, prev + 1))}
                      className="px-4 py-2 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 font-extrabold transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Add To Cart */}
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-[#1E293B] hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md h-14"
                  >
                    <ShoppingCart className="w-4.5 h-4.5 text-[#F4B400]" /> Add To Cart
                  </button>

                  {/* Buy Now */}
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 bg-[#F4B400] hover:bg-amber-500 text-slate-950 text-xs font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-500/15 h-14"
                  >
                    Buy Now
                  </button>
                </div>
              ) : (
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 text-red-500 p-4 rounded-xl text-xs font-semibold text-center mb-6">
                  Currently Out of Stock. Contact design studios to pre-order or schedule commissions.
                </div>
              )}

              {/* Utility Row links */}
              <div className="flex items-center gap-6 py-4 border-t border-gray-100 dark:border-slate-800 text-xs text-slate-400 font-mono">
                <button 
                  onClick={() => toggleWishlist(product.id)}
                  className={`flex items-center gap-1.5 hover:text-red-500 transition-colors cursor-pointer ${isWishlisted ? 'text-red-500 font-bold' : ''}`}
                >
                  <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                  <span>{isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}</span>
                </button>
                <button 
                  onClick={() => toggleCompare(product.id)}
                  className={`flex items-center gap-1.5 hover:text-amber-500 transition-colors cursor-pointer ${isComparing ? 'text-amber-500 font-bold' : ''}`}
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>{isComparing ? 'In Comparison Board' : 'Add to Compare'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Technical Specs Tab */}
        <div className="mt-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 sm:p-10 rounded-3xl shadow-lg text-xs sm:text-sm">
          <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[#F4B400] mb-6">
            Technical Architect Specs
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(product.specifications).map(([key, val]) => (
              <div key={key} className="flex justify-between py-3 border-b border-gray-50 dark:border-slate-800/50">
                <span className="text-slate-400 font-medium">{key}</span>
                <span className="text-slate-800 dark:text-slate-200 font-bold text-right pl-4">{val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. RATINGS & CUSTOMER REVIEWS SYSTEM */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Reviews List */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[#F4B400]">
              Customer Reviews ({productReviews.length})
            </h3>
            <div className="flex flex-col gap-6">
              {productReviews.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No reviews yet for this masterpiece. Be the first to express feedback below.</p>
              ) : (
                productReviews.map((rev) => (
                  <div key={rev.id} className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="font-semibold text-xs text-slate-800 dark:text-slate-100">{rev.userName}</span>
                        <div className="flex text-amber-400 mt-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-slate-200 dark:text-slate-700'}`} />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">{rev.date}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-350 leading-relaxed">
                      {rev.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Review Submission Form */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 sm:p-8 rounded-3xl shadow-md self-start">
            <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-slate-800 dark:text-slate-200 mb-4">
              Write Your Review
            </h4>

            {reviewSuccess && (
              <div className="mb-4 bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200 dark:border-emerald-900/35 p-3 rounded-xl flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Your rating and review was registered successfully!</span>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4 text-xs">
              
              <div className="flex flex-col gap-1.5">
                <label className="text-slate-400 font-medium font-mono uppercase text-[10px]">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alistair Thorne"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500"
                />
              </div>

              {/* Interactive Star rating selector */}
              <div className="flex flex-col gap-2">
                <label className="text-slate-400 font-medium font-mono uppercase text-[10px]">Rating Score</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setReviewRating(s)}
                      className="p-1 hover:scale-110 transition-transform cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${s <= reviewRating ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-slate-700'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-slate-400 font-medium font-mono uppercase text-[10px]">Your Testimonial</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share your spatial decoration experience with this premium fixture..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white px-4 py-3 rounded-xl border border-transparent focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                />
              </div>

              <button
                type="submit"
                className="bg-[#1E293B] hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-600 text-white dark:text-slate-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md mt-2"
              >
                Submit Review <Send className="w-3.5 h-3.5" />
              </button>

            </form>
          </div>

        </div>

        {/* 4. BESPOKE RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="mt-20">
            <h3 className="text-sm font-bold uppercase tracking-[0.15em] text-[#F4B400] mb-10 text-center">
              Related Masterpieces
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((prod) => (
                <ProductCard 
                  key={prod.id} 
                  product={prod} 
                  onQuickView={onQuickView} 
                />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
