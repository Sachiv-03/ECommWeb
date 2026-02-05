
import React from 'react';
import { ArrowRight, Zap, ShieldCheck, Truck } from 'lucide-react';
import { BANNERS, CATEGORIES } from '../constants';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

interface HomeProps {
  onNavigate: (page: string) => void;
  onProductDetail: (p: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onProductDetail }) => {
  const { products } = useStore();
  const featured = products.filter(p => p.featured).slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div className="space-y-12 pb-20">
      {/* Hero Banner Slider (Simplified to first one) */}
      <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
        <img 
          src={BANNERS[0].image} 
          alt="Banner" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-4 w-full">
            <div className="max-w-xl text-white space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {BANNERS[0].title}
              </h1>
              <p className="text-xl md:text-2xl text-gray-200">
                {BANNERS[0].subtitle}
              </p>
              <button 
                onClick={() => onNavigate('products')}
                className="bg-white text-indigo-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-indigo-50 transition-colors flex items-center group"
              >
                Shop Now <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4 custom-scrollbar">
          {CATEGORIES.filter(c => c !== 'All').map(cat => (
            <div 
              key={cat}
              onClick={() => onNavigate('products')}
              className="flex-shrink-0 w-32 h-32 md:w-40 md:h-40 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center cursor-pointer hover:border-indigo-500 hover:shadow-md transition-all group"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-indigo-50 rounded-full mb-3 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                <img 
                  src={`https://picsum.photos/seed/${cat}/100/100`} 
                  alt={cat} 
                  className="w-10 h-10 object-contain rounded-full"
                />
              </div>
              <span className="text-sm font-semibold text-gray-700">{cat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="inline-flex p-3 bg-indigo-100 text-indigo-600 rounded-xl mb-2">
              <Truck size={24} />
            </div>
            <h3 className="font-bold text-lg">Fast Delivery</h3>
            <p className="text-gray-500 text-sm">Free shipping on all orders over $99. Delivered in 24-48 hours.</p>
          </div>
          <div className="space-y-2 border-y md:border-y-0 md:border-x border-gray-100 py-8 md:py-0">
            <div className="inline-flex p-3 bg-indigo-100 text-indigo-600 rounded-xl mb-2">
              <ShieldCheck size={24} />
            </div>
            <h3 className="font-bold text-lg">Secure Payment</h3>
            <p className="text-gray-500 text-sm">100% secure payment gateways with SSL encryption technology.</p>
          </div>
          <div className="space-y-2">
            <div className="inline-flex p-3 bg-indigo-100 text-indigo-600 rounded-xl mb-2">
              <Zap size={24} />
            </div>
            <h3 className="font-bold text-lg">Best Deals</h3>
            <p className="text-gray-500 text-sm">Daily deals and flash sales on your favorite tech and fashion.</p>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Featured Collection</h2>
            <p className="text-gray-500 mt-1">Hand-picked premium products for you.</p>
          </div>
          <button 
            onClick={() => onNavigate('products')}
            className="text-indigo-600 font-semibold flex items-center hover:underline"
          >
            View all <ArrowRight size={18} className="ml-1" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} onDetail={onProductDetail} />
          ))}
        </div>
      </div>

      {/* New Arrivals */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-indigo-600 rounded-3xl overflow-hidden flex flex-col md:flex-row items-center">
          <div className="p-8 md:p-16 space-y-6 md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold text-white">Join our newsletter & get 20% off</h2>
            <p className="text-indigo-100 text-lg">Sign up for the latest updates, deals and exclusive offers.</p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-xl focus:outline-none"
              />
              <button className="bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-900 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
          <div className="md:w-1/2 h-64 md:h-full">
            <img 
              src="https://picsum.photos/seed/promo/800/600" 
              alt="Promo" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
