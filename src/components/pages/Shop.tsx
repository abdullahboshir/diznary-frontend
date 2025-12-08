"use client";

import { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Heart, Star, ChevronLeft, ChevronRight, Search, Filter, ShoppingCart, Package, Truck, Shield, RefreshCw, X, Plus, Minus, Check } from 'lucide-react';

// Type definitions
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  rating: number;
  reviews: number;
  image: string;
  tags: string[];
  inStock: boolean;
}

interface Category {
  id: string;
  name: string;
  count: number;
}

interface CartItem extends Product {
  quantity: number;
}

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentProductIndex, setCurrentProductIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [isAddingToCart, setIsAddingToCart] = useState<boolean>(false);
  const [showCartPreview, setShowCartPreview] = useState<boolean>(false);
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  
  const autoPlayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const categories: Category[] = [
    { id: 'all', name: 'All Products', count: 25 },
    { id: 'digital', name: 'Digital', count: 8 },
    { id: 'branding', name: 'Branding', count: 6 },
    { id: 'marketing', name: 'Marketing', count: 7 },
    { id: 'templates', name: 'Templates', count: 4 }
  ];

  const initialProducts: Product[] = [
    {
      id: 1,
      name: "Premium Brand Identity Package",
      description: "Complete brand identity solution including logo, guidelines, and assets",
      price: 2999,
      originalPrice: 3999,
      category: "branding",
      rating: 4.9,
      reviews: 42,
     image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&auto=format&fit=crop",
      tags: ["Popular", "Limited"],
      inStock: true
    },
    {
      id: 2,
      name: "E-commerce Website Template",
      description: "Fully responsive e-commerce template with modern design",
      price: 899,
      originalPrice: 1299,
      category: "digital",
      rating: 4.7,
      reviews: 38,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
      tags: ["Best Seller"],
      inStock: true
    },
    {
      id: 3,
      name: "Social Media Marketing Kit",
      description: "Complete social media strategy and content package",
      price: 1599,
      originalPrice: 1999,
      category: "marketing",
      rating: 4.8,
      reviews: 27,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop",
      tags: ["New"],
      inStock: true
    },
    {
      id: 4,
      name: "UI/UX Design System",
      description: "Comprehensive design system for digital products",
      price: 2499,
      originalPrice: 2999,
      category: "digital",
      rating: 4.9,
      reviews: 51,
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop",
      tags: ["Popular"],
      inStock: true
    },
    {
      id: 5,
      name: "SEO Optimization Package",
      description: "Complete SEO strategy and implementation",
      price: 1999,
      originalPrice: 2499,
      category: "marketing",
      rating: 4.6,
      reviews: 33,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop",
      tags: [],
      inStock: false
    },
    {
      id: 6,
      name: "Business Card Template Pack",
      description: "100+ customizable business card designs",
      price: 199,
      originalPrice: 299,
      category: "templates",
      rating: 4.5,
      reviews: 21,
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&auto=format&fit=crop",
      tags: ["Budget"],
      inStock: true
    },
    {
      id: 7,
      name: "Digital Marketing Analytics",
      description: "Advanced analytics and reporting dashboard",
      price: 1299,
      originalPrice: 1699,
      category: "marketing",
      rating: 4.7,
      reviews: 19,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop",
      tags: ["New"],
      inStock: true
    },
    {
      id: 8,
      name: "Web Development Framework",
      description: "Customizable React framework with components",
      price: 1799,
      originalPrice: 2199,
      category: "digital",
      rating: 4.8,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop",
      tags: ["Popular"],
      inStock: true
    }
  ];

  // Initialize products and quantities
  useEffect(() => {
    setProducts(initialProducts);
    const initialQuantities: Record<number, number> = {};
    initialProducts.forEach(product => {
      initialQuantities[product.id] = 1;
    });
    setQuantities(initialQuantities);
  }, []);

  // Filter products based on category and search query
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Sort products based on selected option
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      default:
        return 0; // featured - keep original order
    }
  });

  // Navigation functions
  const nextProduct = () => {
    if (isAnimating || sortedProducts.length === 0) return;
    setIsAnimating(true);
    setCurrentProductIndex((prev) => (prev + 1) % sortedProducts.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevProduct = () => {
    if (isAnimating || sortedProducts.length === 0) return;
    setIsAnimating(true);
    setCurrentProductIndex((prev) => prev === 0 ? sortedProducts.length - 1 : prev - 1);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToProduct = (index: number) => {
    if (isAnimating || index === currentProductIndex || index < 0 || index >= sortedProducts.length) return;
    setIsAnimating(true);
    setCurrentProductIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const addToCart = (product: Product) => {
    if (!product.inStock) return;
    
    setIsAddingToCart(true);
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + (quantities[product.id] || 1) }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: quantities[product.id] || 1 }]);
    }
    
    setTimeout(() => {
      setIsAddingToCart(false);
      setShowCartPreview(true);
      setTimeout(() => setShowCartPreview(false), 3000);
    }, 800);
  };

  const toggleWishlist = (productId: number) => {
    if (wishlist.includes(productId)) {
      setWishlist(wishlist.filter(id => id !== productId));
    } else {
      setWishlist([...wishlist, productId]);
    }
  };

  const updateQuantity = (productId: number, amount: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + amount)
    }));
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const currentProduct = sortedProducts[currentProductIndex];

  // OPTIMIZED CSS ANIMATIONS
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes slideInUp {
        0% {
          opacity: 0;
          transform: translateY(20px);
        }
        100% {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      @keyframes scaleIn {
        0% {
          opacity: 0;
          transform: scale(0.9);
        }
        100% {
          opacity: 1;
          transform: scale(1);
        }
      }
      
      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
      }
      
      .gpu-layer {
        transform: translateZ(0);
        backface-visibility: hidden;
        perspective: 1000px;
      }
      
      .slide-in-up {
        animation: slideInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        transform: translateZ(0);
        backface-visibility: hidden;
      }
      
      .scale-in {
        animation: scaleIn 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      
      .pulse-animation {
        animation: pulse 1.5s ease-in-out infinite;
      }
      
      .stagger-animation > * {
        opacity: 0;
        animation: slideInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      
      .stagger-animation > *:nth-child(1) { animation-delay: 0.1s; }
      .stagger-animation > *:nth-child(2) { animation-delay: 0.2s; }
      .stagger-animation > *:nth-child(3) { animation-delay: 0.3s; }
      .stagger-animation > *:nth-child(4) { animation-delay: 0.4s; }
      .stagger-animation > *:nth-child(5) { animation-delay: 0.5s; }
      
      .line-clamp-1 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 1;
      }
      
      .line-clamp-2 {
        overflow: hidden;
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* ==================== ANIMATED BACKGROUND ==================== */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Black and White Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(45deg, #ffffff 1px, transparent 1px),
                linear-gradient(-45deg, #ffffff 1px, transparent 1px)
              `,
              backgroundSize: '80px 80px',
            }}
          />
        </div>
        
        {/* Gradient overlays - Pure Black & White */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" /> */}
        
        {/* Animated floating elements - Black & White only */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* HEADER SECTION */}
        <header className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Digital
                </span>
                <span className="block bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent mt-2">
                  Marketplace
                </span>
              </h1>
              <p className="text-white/70 mt-3">Premium digital products & services</p>
            </div>
            
            {/* Cart Icon */}
            <button 
              onClick={() => setShowCartPreview(true)}
              className="relative p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-black w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
              <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-black/90 backdrop-blur-sm px-3 py-2 rounded-lg text-sm whitespace-nowrap border border-white/10">
                  View Cart (${cartTotal})
                </div>
              </div>
            </button>
          </div>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
              <input
                type="text"
                placeholder="Search products, services, or categories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-white/40 focus:outline-none focus:border-white/30 focus:bg-white/10 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2"
                >
                  <X className="w-5 h-5 text-white/50 hover:text-white" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* ==================== FEATURED PRODUCT SHOWCASE ==================== */}
        {sortedProducts.length > 0 && currentProduct && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Featured Product</h2>
              <div className="flex items-center gap-2">
                <button 
                  onClick={prevProduct} 
                  disabled={isAnimating}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={nextProduct} 
                  disabled={isAnimating}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="relative bg-gradient-to-br from-white/5 to-white/10 rounded-3xl overflow-hidden border border-white/10">
              <div className="grid lg:grid-cols-2 gap-8 p-8">
                {/* Product Image */}
                <div className="relative">
                  <div className={`relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-white/10 to-black/20 ${isAnimating ? 'scale-in' : ''}`}>
                    <img
                      src={currentProduct.image}
                      alt={currentProduct.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      {currentProduct.tags.map((tag, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white text-black text-xs font-bold rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Discount Badge */}
                    {currentProduct.originalPrice && (
                      <div className="absolute top-4 right-4 px-3 py-2 bg-gradient-to-r from-white to-gray-300 text-black font-bold rounded-xl">
                        -{Math.round((1 - currentProduct.price / currentProduct.originalPrice) * 100)}%
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Product Details */}
                <div className={`flex flex-col justify-center ${isAnimating ? 'slide-in-up' : ''}`}>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-white/10 rounded-full text-sm">
                      {currentProduct.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-current text-white" />
                      <span className="font-bold">{currentProduct.rating}</span>
                      <span className="text-white/60">({currentProduct.reviews} reviews)</span>
                    </div>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4">{currentProduct.name}</h3>
                  <p className="text-white/70 mb-6">{currentProduct.description}</p>
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="text-4xl font-bold">
                      ${currentProduct.price}
                    </div>
                    {currentProduct.originalPrice && (
                      <div className="text-xl text-white/40 line-through">
                        ${currentProduct.originalPrice}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 mb-8">
                    <div className="flex items-center gap-2 bg-white/5 rounded-xl p-2">
                      <button 
                        onClick={() => updateQuantity(currentProduct.id, -1)}
                        className="p-2 hover:bg-white/10 rounded-lg"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center font-bold">{quantities[currentProduct.id] || 1}</span>
                      <button 
                        onClick={() => updateQuantity(currentProduct.id, 1)}
                        className="p-2 hover:bg-white/10 rounded-lg"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    
                    {!currentProduct.inStock && (
                      <span className="text-red-400 font-medium">Out of Stock</span>
                    )}
                  </div>
                  
                  <div className="flex gap-4">
                    <button
                      onClick={() => addToCart(currentProduct)}
                      disabled={!currentProduct.inStock || isAddingToCart}
                      className={`flex-1 py-4 rounded-xl font-semibold flex items-center justify-center gap-3 transition-all ${
                        currentProduct.inStock
                          ? 'bg-gradient-to-r from-white to-gray-300 text-black hover:from-gray-200 hover:to-white hover:scale-105'
                          : 'bg-white/10 text-white/40 cursor-not-allowed'
                      } ${isAddingToCart ? 'pulse-animation' : ''}`}
                    >
                      {isAddingToCart ? (
                        <>
                          <RefreshCw className="w-5 h-5 animate-spin" />
                          Adding...
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-5 h-5" />
                          Add to Cart
                        </>
                      )}
                    </button>
                    
                    <button
                      onClick={() => toggleWishlist(currentProduct.id)}
                      className={`p-4 rounded-xl border ${
                        wishlist.includes(currentProduct.id)
                          ? 'bg-white/10 border-white/30'
                          : 'bg-white/5 border-white/10 hover:bg-white/10'
                      } transition-all`}
                    >
                      <Heart className={`w-5 h-5 ${
                        wishlist.includes(currentProduct.id)
                          ? 'fill-current text-white'
                          : ''
                      }`} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Product Navigation Dots */}
            <div className="flex justify-center gap-3 mt-6">
              {sortedProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToProduct(index)}
                  disabled={isAnimating}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentProductIndex
                      ? 'bg-white w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  } ${isAnimating ? 'pointer-events-none' : ''}`}
                />
              ))}
            </div>
          </div>
        )}

        {/* ==================== CATEGORIES & FILTERS ==================== */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-xl border transition-all ${
                  selectedCategory === category.id
                    ? 'bg-white text-black border-white'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <span className="font-semibold">{category.name}</span>
                <span className="ml-2 text-sm opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
          
          <div className="flex items-center justify-between mb-8">
            <div className="text-white/70">
              Showing <span className="text-white font-bold">{sortedProducts.length}</span> products
            </div>
            
            <div className="flex items-center gap-4">
              <span className="text-white/70">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-white/30"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* ==================== PRODUCTS GRID ==================== */}
        <div className="mb-20">
          {sortedProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-animation">
              {sortedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group relative bg-gradient-to-br from-white/5 to-white/10 rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-all hover:scale-[1.02]"
                >
                  {/* Product Image */}
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-white/10 to-black/20">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm rounded-lg hover:bg-black/70 transition-all"
                    >
                      <Heart className={`w-5 h-5 ${
                        wishlist.includes(product.id) ? 'fill-current text-white' : ''
                      }`} />
                    </button>
                    
                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.tags.map((tag, idx) => (
                        <span key={idx} className="px-3 py-1 bg-white text-black text-xs font-bold rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Product Info */}
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-white/60">{product.category}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-current text-white" />
                        <span className="text-sm font-bold">{product.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-bold text-lg mb-2 line-clamp-1">{product.name}</h3>
                    <p className="text-white/70 text-sm mb-4 line-clamp-2">{product.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold">${product.price}</div>
                        {product.originalPrice && (
                          <div className="text-sm text-white/40 line-through">${product.originalPrice}</div>
                        )}
                      </div>
                      
                      <button
                        onClick={() => addToCart(product)}
                        disabled={!product.inStock}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                          product.inStock
                            ? 'bg-white/10 hover:bg-white/20'
                            : 'bg-white/5 text-white/40 cursor-not-allowed'
                        }`}
                      >
                        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-6">🛒</div>
              <h3 className="text-2xl font-bold mb-4">No products found</h3>
              <p className="text-white/70 mb-8">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* ==================== CART PREVIEW MODAL ==================== */}
        {showCartPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setShowCartPreview(false)} 
            />
            
            <div className="relative w-full max-w-md bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl overflow-hidden scale-in">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">Your Cart</h3>
                  <button
                    onClick={() => setShowCartPreview(false)}
                    className="p-2 hover:bg-white/10 rounded-xl"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 mx-auto mb-4 opacity-30" />
                    <p className="text-white/70">Your cart is empty</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h4 className="font-semibold line-clamp-1">{item.name}</h4>
                            <div className="flex items-center justify-between mt-2">
                              <div className="flex items-center gap-2">
                                <button 
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="w-6 h-6 flex items-center justify-center bg-white/10 rounded hover:bg-white/20"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-sm">{item.quantity}</span>
                                <button 
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="w-6 h-6 flex items-center justify-center bg-white/10 rounded hover:bg-white/20"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="font-bold">${item.price * item.quantity}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-2 hover:bg-white/10 rounded-lg"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t border-white/10 pt-6">
                      <div className="flex justify-between items-center mb-6">
                        <span className="text-white/70">Total</span>
                        <span className="text-2xl font-bold">${cartTotal}</span>
                      </div>
                      
                      <button className="w-full py-4 bg-gradient-to-r from-white to-gray-300 text-black font-bold rounded-xl hover:from-gray-200 hover:to-white transition-all">
                        Proceed to Checkout
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ==================== BENEFITS SECTION ==================== */}
        <div className="bg-gradient-to-br from-white/5 to-white/10 rounded-3xl p-8 border border-white/10 mb-12">
          <h2 className="text-3xl font-bold text-center mb-10">Why Shop With Us</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Package, title: "Digital Delivery", desc: "Instant download after purchase" },
              { icon: Shield, title: "Secure Payments", desc: "100% secure & encrypted" },
              { icon: RefreshCw, title: "30-Day Updates", desc: "Free updates for 30 days" },
              { icon: Truck, title: "Premium Support", desc: "24/7 customer support" },
            ].map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <div className="text-lg font-semibold mb-2">{benefit.title}</div>
                <div className="text-sm text-white/60">{benefit.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ==================== CTA SECTION ==================== */}
        <div className="text-center">
          <div className="relative bg-gradient-to-br from-white/10 to-white/5 rounded-3xl p-12 border border-white/10 overflow-hidden">
            {/* Animated background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
              }} />
            </div>
            
            <h2 className="text-4xl font-bold mb-6 relative z-10">
              Ready to Elevate Your Business?
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto relative z-10">
              Get premium digital products that drive results
            </p>
            <button className="px-12 py-4 bg-gradient-to-r from-white to-gray-300 text-black font-bold rounded-full hover:from-gray-200 hover:to-white transition-all transform hover:scale-105 shadow-2xl relative z-10">
              Browse All Products
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;