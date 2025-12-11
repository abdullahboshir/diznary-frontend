"use client";

import { useState, useEffect, useRef } from 'react';
import { ShoppingBag, Heart, Star, ChevronLeft, ChevronRight, Search, Filter, ShoppingCart, Package, Truck, Shield, RefreshCw, X, Plus, Minus, Check, ArrowRight, Zap, Code, Palette, TrendingUp, Smartphone } from 'lucide-react';
import Link from 'next/link';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '@/redux/store/cartSlice';
import { createOrder } from '@/services/orders/ordersService';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { PaymentModal } from '@/components/dashboard/products/PaymentModal';
import { getUserInfo } from '@/services/auth/authService';
import { useGeoLocation } from '@/hooks/useGeoLocation';
import { initSSLCommerzPayment } from '@/services/payment/sslcommerzService';

// Type definitions
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  priceUSD?: number;
  priceBDT?: number;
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
  const router = useRouter();
  const dispatch = useDispatch();
  // @ts-ignore
  const cartItems = useSelector((state: any) => state.cart.items);

  const { countryCode, currency, symbol, isLoading: isGeoLoading } = useGeoLocation();

  const [products, setProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentProductIndex, setCurrentProductIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [showCartPreview, setShowCartPreview] = useState<boolean>(false);

  // Payment State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);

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
      price: 29.99,
      priceBDT: 3500,
      originalPrice: 39.99,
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
      price: 19.99,
      priceBDT: 2500,
      originalPrice: 29.99,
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
      price: 15.99,
      priceBDT: 2000,
      originalPrice: 19.99,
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
      price: 24.99,
      priceBDT: 3000,
      originalPrice: 29.99,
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
      price: 19.99,
      priceBDT: 2400,
      originalPrice: 24.99,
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
      price: 4.99,
      priceBDT: 600,
      originalPrice: 9.99,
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
      price: 12.99,
      priceBDT: 1500,
      originalPrice: 16.99,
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
      price: 17.99,
      priceBDT: 2200,
      originalPrice: 21.99,
      category: "digital",
      rating: 4.8,
      reviews: 45,
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop",
      tags: ["Popular"],
      inStock: true
    }
  ];

  // Initialize products
  useEffect(() => {
    setProducts(initialProducts);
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

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    try {
      e.preventDefault();
      e.stopPropagation();
      console.log('Attempting to add to cart:', product);

      if (!product.inStock) {
        console.warn('Product out of stock');
        return;
      }

      dispatch(addToCart({
        quantity: 1,
        // @ts-ignore
        ...product
      }));

      console.log('Dispatched addToCart');
      toast.success(`Added ${product.name} to cart`);
      setShowCartPreview(true);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add to cart');
    }
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity < 1) return;
    dispatch(updateQuantity({ id, quantity }));
  };

  const handleRemoveFromCart = (id: number) => {
    dispatch(removeFromCart(id));
  };


  const cartTotal = cartItems.reduce((total: number, item: any) => {
    // Dynamic price calculation
    const price = currency === 'BDT' && item.priceBDT ? item.priceBDT : item.price;
    return total + (price * item.quantity);
  }, 0);

  // Checkout Logic
  const handleProceedToPayment = async () => {
    const user = getUserInfo();
    if (!user) {
      toast.error('Please login to continue');
      router.push('/login');
      return;
    }
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    if (currency === 'BDT') {
      // SSLCommerz Flow
      try {
        toast.loading("Initializing SSLCommerz...");
        const response = await initSSLCommerzPayment({
          amount: cartTotal,
          product_name: `Cart (${cartItems.length} items)`,
          cus_name: user.name || 'Customer',
          cus_email: user.email,
          cus_phone: '01700000000'
        });

        if (response.data && response.data.GatewayPageURL) {
          window.location.href = response.data.GatewayPageURL;
        } else if ((response as any).GatewayPageURL) {
          // Sometimes response might be directly the object if axios unwraps
          window.location.href = (response as any).GatewayPageURL;
        } else {
          toast.error("Failed to initiate SSLCommerz payment");
          console.error("Invalid SSLCommerz Response:", response);
        }
      } catch (error) {
        console.error("SSLCommerz Init Error:", error);
        toast.error("Error initializing payment");
      }
    } else {
      setIsPaymentModalOpen(true);
    }
  };

  const handlePaymentSuccess = async () => {
    setIsProcessingOrder(true);
    try {
      const orderData = {
        items: cartItems.map((item: any) => ({
          productId: item.id,
          quantity: item.quantity,
          price: currency === 'BDT' && item.priceBDT ? item.priceBDT : item.price
        })),
        totalAmount: cartTotal,
        status: 'PENDING',
        paymentStatus: 'PAID'
      };

      const response = await createOrder(orderData);
      if (response?.data) {
        dispatch(clearCart());
        toast.success('Order placed successfully!');
        router.push('/dashboard/orders');
      } else {
        toast.error('Failed to place order');
      }
    } catch (error: any) {
      console.error('Order creation error:', error);
      toast.error(error.message || 'Error processing order');
    } finally {
      setIsProcessingOrder(false);
    }
  };


  // OPTIMIZED CSS ANIMATIONS (From Services.tsx)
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
      .slide-in-up {
        animation: slideInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      @keyframes pulse {
        0%, 100% {
          opacity: 1;
        }
        50% {
          opacity: 0.5;
        }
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
      <div className="absolute inset-0 pointer-events-none">
        {/* Animated grid overlay */}
        <div className="absolute inset-0 opacity-[0.05]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(to right, white 1px, transparent 1px),
                linear-gradient(to bottom, white 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px',
            }}
          />
        </div>
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-black to-gray-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-black" />
      </div>

      {/* ==================== MAIN CONTENT ==================== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">

        {/* HEADER SECTION */}
        <header className="text-center mb-16 slide-in-up">
          <p className="text-sm tracking-widest uppercase text-white/70 mb-4">
            {isGeoLoading ? 'Loading Location...' : `Showing Prices for ${countryCode === 'BD' ? 'Bangladesh' : 'Global'}`}
          </p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            <span className="block bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Digital Store
            </span>
            <span className="block bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mt-2">
              For Creators
            </span>
          </h1>
        </header>


        {/* CART & FILTERS BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 noscrollbar">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${selectedCategory === category.id
                  ? 'bg-white text-black'
                  : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 ml-auto">
            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm focus:outline-none focus:border-white/30 w-64 transition-all"
              />
            </div>

            {/* Cart Toggle */}
            <button
              onClick={() => setShowCartPreview(!showCartPreview)}
              className="relative p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 text-white text-xs flex items-center justify-center rounded-full font-bold">
                  {cartItems.reduce((acc: number, item: any) => acc + item.quantity, 0)}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sortedProducts.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all hover:-translate-y-1 duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-square overflow-hidden bg-gray-800">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                    title="Add to Cart"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-blue-400 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-white/50 capitalize">{product.category}</p>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold bg-yellow-500/10 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-current" />
                    {product.rating}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex flex-col">
                    <span className="text-white/40 text-xs line-through">
                      {symbol}{currency === 'BDT' ? (product.priceBDT && (product.priceBDT * 1.2).toFixed(0)) : product.originalPrice}
                    </span>
                    <span className="text-xl font-bold text-white">
                      {symbol}{currency === 'BDT' ? product.priceBDT : product.price}
                    </span>
                  </div>
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className={`relative z-20 px-4 py-2 rounded-full text-xs font-bold transition-all ${product.inStock
                      ? 'bg-white/10 hover:bg-white text-white hover:text-black border border-white/20'
                      : 'bg-red-500/10 text-red-500 cursor-not-allowed'
                      }`}
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add' : 'Sold Out'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CART SIDEBAR / PREVIEW */}
      {showCartPreview && (
        <div className="fixed inset-y-0 right-0 w-full sm:w-96 bg-gray-900 border-l border-white/10 shadow-2xl z-50 p-6 flex flex-col transform transition-transform duration-300">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <ShoppingBag className="w-6 h-6" />
              Your Cart
            </h2>
            <button onClick={() => setShowCartPreview(false)} className="p-2 hover:bg-white/10 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 noscrollbar">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-white/30">
                <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                <p>Your cart is empty</p>
              </div>
            ) : (
              cartItems.map((item: any) => (
                <div key={item.id} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
                  <div className="w-20 h-20 bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium truncate">{item.name}</h4>
                    <p className="text-sm text-white/50">
                      {symbol}{currency === 'BDT' && item.priceBDT ? item.priceBDT : item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center bg-black/30 rounded-full p-1 border border-white/10">
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-white/10 rounded-full disabled:opacity-30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-white/10 rounded-full"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="text-red-400 hover:text-red-300 text-xs ml-auto"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="flex justify-between items-center mb-6">
              <span className="text-white/50">Total</span>
              <span className="text-3xl font-bold">{symbol}{cartTotal.toFixed(2)}</span>
            </div>
            <button
              onClick={handleProceedToPayment}
              disabled={cartItems.length === 0}
              className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {currency === 'BDT' ? 'Pay with SSLCommerz' : 'Proceed to Checkout'}
              <ArrowRight className="w-4 h-4" />
            </button>
            {currency === 'BDT' && (
              <p className="text-xs text-white/30 text-center mt-2">
                Secure payment via SSLCommerz
              </p>
            )}
          </div>
        </div>
      )}

      {/* PAYMENT MODAL */}
      <PaymentModal
        open={isPaymentModalOpen}
        onOpenChange={setIsPaymentModalOpen}
        amount={cartTotal}
        productName={`Cart (${cartItems.length} items)`}
        onPaymentSuccess={handlePaymentSuccess}
      />

    </div>
  );
};

export default Shop;