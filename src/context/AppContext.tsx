/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Coupon, UserProfile, Address, Notification, Review } from '../types';
import { PRODUCTS, COUPONS, MOCK_REVIEWS } from '../data';

interface AppContextType {
  // Navigation & Routing
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  trackingOrderId: string | null;
  setTrackingOrderId: (id: string | null) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Products & Inventory
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  // Authentication
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  login: (email: string, method: 'password' | 'otp') => void;
  logout: () => void;
  register: (name: string, email: string, phone?: string) => void;
  updateProfile: (name: string, phone?: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist, Compare & Recently Viewed
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  compareList: string[];
  toggleCompare: (productId: string) => void;
  recentlyViewed: string[];
  addToRecentlyViewed: (productId: string) => void;

  // Addresses
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (address: Address) => void;
  deleteAddress: (id: string) => void;

  // Orders
  orders: Order[];
  placeOrder: (shippingAddress: Address, paymentMethod: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;

  // Coupons
  coupons: Coupon[];
  addCoupon: (coupon: Coupon) => void;
  deleteCoupon: (code: string) => void;

  // Reviews
  reviews: Record<string, Review[]>;
  addReview: (productId: string, review: Omit<Review, 'id' | 'date'>) => void;

  // Notifications
  notifications: Notification[];
  addNotification: (title: string, message: string) => void;
  markNotificationsAsRead: () => void;

  // Chat
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  chatMessages: { sender: 'user' | 'assistant'; text: string; time: string }[];
  sendChatMessage: (text: string) => void;

  // Theme
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_USER: UserProfile = {
  uid: 'LP-USER-999',
  name: 'Murari Vedullapalli',
  email: 'murarivedullapalli@gmail.com',
  phone: '+1 (555) 789-1234',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
  addresses: [
    {
      id: 'addr-1',
      fullName: 'Murari Vedullapalli',
      addressLine1: '742 Amber Aura Court',
      addressLine2: 'Suite 100 - Penthouse Floor',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94107',
      phone: '+1 (555) 789-1234',
      isDefault: true
    },
    {
      id: 'addr-2',
      fullName: 'Lumen Office HQ',
      addressLine1: '500 Golden Glow Parkway',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      phone: '+1 (555) 123-4567',
      isDefault: false
    }
  ],
  wishlist: ['LP-101', 'LP-102'],
  recentlyViewed: ['LP-101'],
  compareList: []
};

const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: 'n-1',
    title: 'Welcome to LumenPetals',
    message: 'Welcome to the Light of Life. Enjoy 10% off your first order with coupon code LUMEN10.',
    date: 'June 25, 2026',
    read: false
  },
  {
    id: 'n-2',
    title: 'Exquisite New Arrivals Added',
    message: 'The Helios Pendant and Cosmos Flexible Profiles have been added to our catalog.',
    date: 'June 24, 2026',
    read: true
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // LocalStorage state syncing
  const [currentPage, setCurrentPage] = useState<string>(() => localStorage.getItem('lp_page') || 'home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(() => localStorage.getItem('lp_selected_prod'));
  const [trackingOrderId, setTrackingOrderId] = useState<string | null>(() => localStorage.getItem('lp_tracking_order'));
  const [selectedCategory, setSelectedCategory] = useState<string | null>(() => localStorage.getItem('lp_selected_cat'));
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('lp_products');
    return saved ? JSON.parse(saved) : PRODUCTS;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('lp_user');
    if (saved) return JSON.parse(saved);
    return DEFAULT_USER; // Bootstrap standard mock user for easy initial checkout out of the box
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('lp_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() => {
    const saved = localStorage.getItem('lp_coupon');
    return saved ? JSON.parse(saved) : null;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('lp_wishlist');
    return saved ? JSON.parse(saved) : (DEFAULT_USER.wishlist || []);
  });

  const [compareList, setCompareList] = useState<string[]>(() => {
    const saved = localStorage.getItem('lp_compare');
    return saved ? JSON.parse(saved) : [];
  });

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem('lp_recently_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [addresses, setAddresses] = useState<Address[]>(() => {
    const saved = localStorage.getItem('lp_addresses');
    return saved ? JSON.parse(saved) : (DEFAULT_USER.addresses || []);
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('lp_orders');
    if (saved) return JSON.parse(saved);
    // Initial order history to make profile dashboard look gorgeous immediately
    return [
      {
        id: 'LP-ORD-88219',
        items: [
          { product: PRODUCTS[2], quantity: 2 } // Selene Flush Mounts
        ],
        subtotal: 640,
        discount: 0,
        tax: 51.2,
        shipping: 0,
        total: 691.2,
        shippingAddress: DEFAULT_USER.addresses[0],
        paymentMethod: 'Credit Card (**** 4242)',
        status: 'Delivered',
        createdAt: 'June 12, 2026',
        estimatedDelivery: 'June 17, 2026',
        trackingNumber: 'LP-TRK-77182'
      },
      {
        id: 'LP-ORD-92812',
        items: [
          { product: PRODUCTS[1], quantity: 1 } // Helios Minimalist Brass Pendant
        ],
        subtotal: 450,
        discount: 45,
        tax: 32.4,
        shipping: 15,
        total: 452.4,
        shippingAddress: DEFAULT_USER.addresses[0],
        paymentMethod: 'UPI (murari@okhdfc)',
        status: 'Shipped',
        createdAt: 'June 23, 2026',
        estimatedDelivery: 'June 28, 2026',
        trackingNumber: 'LP-TRK-99014'
      }
    ];
  });

  const [coupons, setCoupons] = useState<Coupon[]>(() => {
    const saved = localStorage.getItem('lp_coupons');
    return saved ? JSON.parse(saved) : COUPONS;
  });

  const [reviews, setReviews] = useState<Record<string, Review[]>>(() => {
    const saved = localStorage.getItem('lp_reviews');
    if (saved) return JSON.parse(saved);
    // Bind mock reviews to existing product list
    const initialReviews: Record<string, Review[]> = {};
    PRODUCTS.forEach((prod) => {
      initialReviews[prod.id] = [
        ...MOCK_REVIEWS.map((rev, index) => ({
          ...rev,
          id: `rev-${prod.id}-${index}`
        }))
      ];
    });
    return initialReviews;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('lp_notifications');
    return saved ? JSON.parse(saved) : DEFAULT_NOTIFICATIONS;
  });

  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('lp_theme') === 'dark';
  });

  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'assistant'; text: string; time: string }[]>([
    {
      sender: 'assistant',
      text: 'Greetings. I am your LumenPetals bespoke lighting designer. How may I assist you with your luxury illumination requirements today?',
      time: '07:15 AM'
    }
  ]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('lp_page', currentPage);
  }, [currentPage]);

  useEffect(() => {
    if (selectedProductId) localStorage.setItem('lp_selected_prod', selectedProductId);
    else localStorage.removeItem('lp_selected_prod');
  }, [selectedProductId]);

  useEffect(() => {
    if (trackingOrderId) localStorage.setItem('lp_tracking_order', trackingOrderId);
    else localStorage.removeItem('lp_tracking_order');
  }, [trackingOrderId]);

  useEffect(() => {
    if (selectedCategory) localStorage.setItem('lp_selected_cat', selectedCategory);
    else localStorage.removeItem('lp_selected_cat');
  }, [selectedCategory]);

  useEffect(() => {
    localStorage.setItem('lp_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('lp_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('lp_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('lp_coupon', JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem('lp_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('lp_compare', JSON.stringify(compareList));
  }, [compareList]);

  useEffect(() => {
    localStorage.setItem('lp_recently_viewed', JSON.stringify(recentlyViewed));
  }, [recentlyViewed]);

  useEffect(() => {
    localStorage.setItem('lp_addresses', JSON.stringify(addresses));
  }, [addresses]);

  useEffect(() => {
    localStorage.setItem('lp_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('lp_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('lp_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('lp_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('lp_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  // Notifications helper
  const addNotification = (title: string, message: string) => {
    const newNotif: Notification = {
      id: `n-${Date.now()}`,
      title,
      message,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Products helpers
  const addProduct = (p: Omit<Product, 'id'>) => {
    const id = `LP-${100 + products.length + 1}`;
    const newProduct: Product = { ...p, id };
    setProducts(prev => [newProduct, ...prev]);
    addNotification('Catalog Updated', `New masterpiece "${p.name}" has been added to our catalog.`);
  };

  const updateProduct = (p: Product) => {
    setProducts(prev => prev.map(prod => prod.id === p.id ? p : prod));
    addNotification('Product Refined', `Product specification for "${p.name}" was modified.`);
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(prod => prod.id !== id));
    addNotification('Product Removed', `Product item ${id} was taken off the main collection.`);
  };

  // Auth actions
  const login = (email: string, method: 'password' | 'otp') => {
    const name = email.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser: UserProfile = {
      uid: currentUser?.uid || `LP-USER-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: currentUser?.name || capitalizedName,
      email: email,
      phone: currentUser?.phone || '+1 (555) 789-1234',
      photoURL: currentUser?.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      addresses: addresses,
      wishlist: wishlist,
      recentlyViewed: recentlyViewed,
      compareList: compareList
    };
    setCurrentUser(mockUser);
    addNotification('Security Authentication', `Logged in securely as ${capitalizedName} (${email}).`);
  };

  const logout = () => {
    setCurrentUser(null);
    setCart([]);
    setAppliedCoupon(null);
    setWishlist([]);
    setCompareList([]);
    setRecentlyViewed([]);
    // Don't erase user addresses from localStorage, just unbind
    addNotification('Session Closed', 'You have been successfully logged out of LumenPetals.');
  };

  const register = (name: string, email: string, phone?: string) => {
    const mockUser: UserProfile = {
      uid: `LP-USER-${Math.floor(Math.random() * 9000 + 1000)}`,
      name,
      email,
      phone: phone || '+1 (555) 123-4567',
      photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      addresses: [],
      wishlist: [],
      recentlyViewed: [],
      compareList: []
    };
    setCurrentUser(mockUser);
    setAddresses([]);
    setWishlist([]);
    setCompareList([]);
    setRecentlyViewed([]);
    addNotification('New Account Created', `Welcome to LumenPetals, ${name}! Your luxury account is now active.`);
  };

  const updateProfile = (name: string, phone?: string) => {
    if (!currentUser) return;
    const updated = { ...currentUser, name, phone };
    setCurrentUser(updated);
    addNotification('Profile Modified', 'Your user dashboard profile settings have been updated.');
  };

  // Cart actions
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { product, quantity: Math.min(quantity, product.stock) }];
    });
    addNotification('Added to Cart', `Added ${quantity}x "${product.name}" to your shopping cart.`);
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    const prod = products.find(p => p.id === productId);
    const maxStock = prod ? prod.stock : 10;
    const boundedQty = Math.max(1, Math.min(quantity, maxStock));
    setCart(prev => prev.map(item =>
      item.product.id === productId ? { ...item, quantity: boundedQty } : item
    ));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string) => {
    const found = coupons.find(c => c.code.toUpperCase() === code.trim().toUpperCase());
    if (!found) {
      return { success: false, message: 'Invalid coupon credential.' };
    }
    const cartSubtotal = cart.reduce((sum, item) => {
      const p = item.product.discountPrice ?? item.product.price;
      return sum + p * item.quantity;
    }, 0);

    if (cartSubtotal < found.minPurchase) {
      return { success: false, message: `Minimum purchase of $${found.minPurchase} is required to apply ${code}.` };
    }

    setAppliedCoupon(found);
    return { success: true, message: `Coupon applied successfully! $${found.value}${found.discountType === 'percentage' ? '%' : ''} discount added.` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  // Wishlist, Compare & Recently Viewed
  const toggleWishlist = (productId: string) => {
    const p = products.find(prod => prod.id === productId);
    setWishlist(prev => {
      if (prev.includes(productId)) {
        addNotification('Wishlist Update', `Removed "${p?.name || productId}" from your wishlist.`);
        return prev.filter(id => id !== productId);
      } else {
        addNotification('Wishlist Update', `Added "${p?.name || productId}" to your wishlist.`);
        return [...prev, productId];
      }
    });
  };

  const toggleCompare = (productId: string) => {
    const p = products.find(prod => prod.id === productId);
    setCompareList(prev => {
      if (prev.includes(productId)) {
        addNotification('Comparison Board', `Removed "${p?.name || productId}" from comparison.`);
        return prev.filter(id => id !== productId);
      } else {
        if (prev.length >= 3) {
          addNotification('Comparison Limit', 'You can compare a maximum of 3 luxury products at once.');
          return prev;
        }
        addNotification('Comparison Board', `Added "${p?.name || productId}" to comparison board.`);
        return [...prev, productId];
      }
    });
  };

  const addToRecentlyViewed = (productId: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(id => id !== productId);
      return [productId, ...filtered].slice(0, 5); // keep last 5
    });
  };

  // Addresses
  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = {
      ...addr,
      id: `addr-${Date.now()}`
    };
    if (newAddr.isDefault) {
      setAddresses(prev => prev.map(a => ({ ...a, isDefault: false })).concat(newAddr));
    } else {
      setAddresses(prev => [...prev, newAddr]);
    }
  };

  const updateAddress = (addr: Address) => {
    setAddresses(prev => {
      let updated = prev.map(a => a.id === addr.id ? addr : a);
      if (addr.isDefault) {
        updated = updated.map(a => a.id === addr.id ? a : { ...a, isDefault: false });
      }
      return updated;
    });
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(a => a.id !== id));
  };

  // Orders
  const placeOrder = (shippingAddress: Address, paymentMethod: string) => {
    const subtotal = cart.reduce((sum, item) => {
      const p = item.product.discountPrice ?? item.product.price;
      return sum + p * item.quantity;
    }, 0);

    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'percentage') {
        discount = parseFloat((subtotal * (appliedCoupon.value / 100)).toFixed(2));
      } else {
        discount = appliedCoupon.value;
      }
    }

    const tax = parseFloat(((subtotal - discount) * 0.08).toFixed(2));
    const shipping = subtotal > 500 ? 0 : 25;
    const total = parseFloat((subtotal - discount + tax + shipping).toFixed(2));

    const newOrder: Order = {
      id: `LP-ORD-${Math.floor(Math.random() * 90000 + 10000)}`,
      items: [...cart],
      subtotal,
      discount,
      tax,
      shipping,
      total,
      shippingAddress,
      paymentMethod,
      status: 'Confirmed',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      trackingNumber: `LP-TRK-${Math.floor(Math.random() * 90000 + 10000)}`
    };

    // Deduct stock
    setProducts(prev => prev.map(p => {
      const orderItem = cart.find(item => item.product.id === p.id);
      if (orderItem) {
        return { ...p, stock: Math.max(0, p.stock - orderItem.quantity) };
      }
      return p;
    }));

    setOrders(prev => [newOrder, ...prev]);
    addNotification('Order Confirmed', `Order ${newOrder.id} successfully registered with fehér-glove shipping.`);
    clearCart();
    setTrackingOrderId(newOrder.id);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    addNotification('Shipment Update', `Order ${orderId} is now marked as "${status}".`);
  };

  // Coupons
  const addCoupon = (coupon: Coupon) => {
    setCoupons(prev => [coupon, ...prev]);
    addNotification('Marketing Code Enabled', `Admin has registered new coupon "${coupon.code}".`);
  };

  const deleteCoupon = (code: string) => {
    setCoupons(prev => prev.filter(c => c.code !== code));
    addNotification('Marketing Code Disabled', `Coupon code "${code}" has been retired.`);
  };

  // Reviews
  const addReview = (productId: string, rev: Omit<Review, 'id' | 'date'>) => {
    const newRev: Review = {
      ...rev,
      id: `rev-${productId}-${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    };
    setReviews(prev => {
      const list = prev[productId] || [];
      return {
        ...prev,
        [productId]: [newRev, ...list]
      };
    });

    // Re-calculate product rating in list
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const prodReviews = reviews[productId] || [];
        const allReviews = [newRev, ...prodReviews];
        const avg = parseFloat((allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1));
        return {
          ...p,
          rating: avg,
          reviewsCount: allReviews.length
        };
      }
      return p;
    }));

    addNotification('Review Registered', `Thank you for reviewing "${products.find(p => p.id === productId)?.name}".`);
  };

  // Automated chatbot designer responder
  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text, time };

    setChatMessages(prev => [...prev, userMsg]);

    // Simple automated smart e-commerce replies based on keywords
    setTimeout(() => {
      let replyText = "I’ve noted your query regarding our designer illumination options. I can recommend our Aurelia Crystal Chandelier or our Helios Brass Pendant for balanced residential spaces.";
      const lowTxt = text.toLowerCase();

      if (lowTxt.includes('hello') || lowTxt.includes('hi')) {
        replyText = "Hello! Welcome to LumenPetals. I am here to guide your search. Are you decorating a residential dining hall, a minimalist office, or an outdoor garden patio today?";
      } else if (lowTxt.includes('chandelier') || lowTxt.includes('crystal') || lowTxt.includes('dining')) {
        replyText = "For exceptional dining settings, our hand-selected K9 Aurelia Crystal Chandelier (LP-101) is currently a bestseller, cascading warm ambient white rays perfectly.";
      } else if (lowTxt.includes('smart') || lowTxt.includes('alexa') || lowTxt.includes('google')) {
        replyText = "Our Lumira Intelligent Chandelier (LP-105) supports modern multi-color RGBCW spectra and connects seamlessly with Apple HomeKit, Google Assistant, and Matter hubs.";
      } else if (lowTxt.includes('outdoor') || lowTxt.includes('garden') || lowTxt.includes('weatherproof')) {
        replyText = "Our IP67 Verdant Solar Garden Bollards (LP-106) feature durable solid teak wood and dusk-to-dawn sensors. They automatically recharge during the daytime.";
      } else if (lowTxt.includes('shipping') || lowTxt.includes('delivery') || lowTxt.includes('install')) {
        replyText = "We offer complimentary White-Glove Shipping on all orders exceeding $500. Each crystal fixture includes 100% transit insurance. Certified installations can be booked post-purchase.";
      } else if (lowTxt.includes('coupon') || lowTxt.includes('discount') || lowTxt.includes('promo')) {
        replyText = "You may use our grand welcoming coupon LUMEN10 for 10% off your purchase. For bulk retail setups exceeding $500, use GOLDENGlow for 15% off.";
      } else if (lowTxt.includes('office') || lowTxt.includes('work') || lowTxt.includes('study')) {
        replyText = "Our Linearis Pro Office Luminaire (LP-107) features Micro-prismatic linear reflectors designed specifically to eliminate glare and reduce long-term eye fatigue.";
      } else if (lowTxt.includes('compare')) {
        replyText = "You can add any product to our luxury Compare Board using the compare button on the product details or shop listing cards to inspect parameters side-by-side!";
      }

      setChatMessages(prev => [...prev, {
        sender: 'assistant',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 1200);
  };

  return (
    <AppContext.Provider value={{
      currentPage, setCurrentPage,
      selectedProductId, setSelectedProductId,
      trackingOrderId, setTrackingOrderId,
      selectedCategory, setSelectedCategory,
      searchQuery, setSearchQuery,

      products, setProducts, addProduct, updateProduct, deleteProduct,

      currentUser, setCurrentUser, login, logout, register, updateProfile,

      cart, addToCart, updateCartQuantity, removeFromCart, clearCart,
      appliedCoupon, applyCoupon, removeCoupon,

      wishlist, toggleWishlist,
      compareList, toggleCompare,
      recentlyViewed, addToRecentlyViewed,

      addresses, addAddress, updateAddress, deleteAddress,

      orders, placeOrder, updateOrderStatus,

      coupons, addCoupon, deleteCoupon,

      reviews, addReview,

      notifications, addNotification, markNotificationsAsRead,

      chatOpen, setChatOpen,
      chatMessages, sendChatMessage,

      isDarkMode, toggleTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside an AppProvider');
  return context;
};
