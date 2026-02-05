
import React, { useState, useEffect, useMemo } from 'react';
import { Filter, SlidersHorizontal, Sparkles, X, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { getAISearchResults } from '../services/geminiService';

interface ProductListProps {
  searchQuery?: string;
  onProductDetail: (p: Product) => void;
}

const ProductList: React.FC<ProductListProps> = ({ searchQuery = '', onProductDetail }) => {
  const { products } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [aiInsight, setAiInsight] = useState<{ recommendedIds: string[], explanation: string } | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    if (searchQuery.length > 3) {
      const runAISearch = async () => {
        setIsSearching(true);
        const result = await getAISearchResults(searchQuery, products);
        setAiInsight(result);
        setIsSearching(false);
      };
      runAISearch();
    } else {
      setAiInsight(null);
    }
  }, [searchQuery, products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // AI bias: put recommended products first if there's a search
    if (aiInsight && aiInsight.recommendedIds.length > 0) {
      list.sort((a, b) => {
        const aRec = aiInsight.recommendedIds.includes(a.id);
        const bRec = aiInsight.recommendedIds.includes(b.id);
        if (aRec && !bRec) return -1;
        if (!aRec && bRec) return 1;
        return 0;
      });
    }

    if (selectedCategory !== 'All') {
      list = list.filter(p => p.category === selectedCategory);
    }

    if (searchQuery) {
      list = list.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === 'price-low') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [products, selectedCategory, searchQuery, sortBy, aiInsight]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {searchQuery ? `Search results for "${searchQuery}"` : "All Products"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">{filteredProducts.length} items found</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-white border border-gray-200 px-3 py-2 rounded-lg text-sm font-medium">
            <SlidersHorizontal size={16} />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent focus:outline-none"
            >
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <div className="lg:w-64 flex-shrink-0 space-y-8">
          <div className="space-y-4">
            <h3 className="font-bold flex items-center"><Filter size={18} className="mr-2" /> Categories</h3>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className={`text-sm ${selectedCategory === cat ? 'font-bold text-indigo-600' : 'text-gray-600 group-hover:text-indigo-500'}`}>{cat}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div className="pt-8 border-t border-gray-100">
            <div className="bg-indigo-600 rounded-2xl p-6 text-white text-center space-y-4">
              <div className="bg-indigo-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                <Sparkles size={24} />
              </div>
              <h4 className="font-bold">Need Help Shopping?</h4>
              <p className="text-xs text-indigo-100">Ask our AI assistant for personalized recommendations.</p>
              <button className="w-full bg-white text-indigo-600 py-2 rounded-xl text-sm font-bold shadow-lg">Try Chat Assistant</button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 space-y-8">
          {/* AI Suggestion Banner */}
          {(isSearching || (aiInsight && aiInsight.explanation)) && (
            <div className="bg-indigo-50 border border-indigo-100 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
              <div className="flex items-start space-x-4">
                <div className="mt-1 bg-indigo-600 text-white rounded-full p-2 animate-pulse">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-indigo-900">Nexus AI Assistant</h3>
                  <p className="text-indigo-800 text-sm mt-1">
                    {isSearching ? "Thinking of the best products for you..." : aiInsight?.explanation}
                  </p>
                </div>
              </div>
              {!isSearching && (
                <button 
                  onClick={() => setAiInsight(null)}
                  className="text-indigo-400 hover:text-indigo-600 p-2"
                >
                  <X size={20} />
                </button>
              )}
            </div>
          )}

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onDetail={onProductDetail} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                <Filter size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">No products found</h2>
              <p className="text-gray-500">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
