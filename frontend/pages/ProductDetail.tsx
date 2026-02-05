
import React, { useState, useEffect } from 'react';
import { Star, ShoppingCart, ShieldCheck, RefreshCcw, Info, MessageSquare, ChevronLeft } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { getReviewSummary } from '../services/geminiService';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onNavigate: (page: string) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onNavigate }) => {
  const { addToCart } = useStore();
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');
  const [aiSummary, setAiSummary] = useState<string>('Loading AI summary...');

  const mockReviews = [
    { id: '1', userName: 'Alex J.', rating: 5, comment: 'Exceeded my expectations! Build quality is top-notch.', date: '2 days ago' },
    { id: '2', userName: 'Sarah M.', rating: 4, comment: 'Great product, but delivery took a bit longer than expected.', date: '1 week ago' },
    { id: '3', userName: 'Chris P.', rating: 5, comment: 'Fantastic value for money. Highly recommend.', date: '2 weeks ago' },
  ];

  const handleBuyNow = () => {
    addToCart(product);
    onNavigate('checkout');
  };

  useEffect(() => {
    const fetchSummary = async () => {
      const summary = await getReviewSummary(product.name, mockReviews);
      setAiSummary(summary);
    };
    fetchSummary();
  }, [product.name]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 pb-20">
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-gray-500 hover:text-indigo-600 font-medium transition-colors"
      >
        <ChevronLeft size={20} className="mr-1" /> Back to results
      </button>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Section */}
          <div className="p-8 bg-gray-50 flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-lg rounded-2xl overflow-hidden shadow-lg bg-white">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8 md:p-12 space-y-8">
            <div className="space-y-2">
              <span className="text-sm font-bold text-indigo-600 uppercase tracking-widest">{product.category}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{product.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className={i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"} />
                  ))}
                  <span className="ml-2 font-bold">{product.rating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500">{product.reviewsCount} verified reviews</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex items-baseline space-x-3">
                <span className="text-4xl font-bold text-indigo-600">₹{product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="text-xl text-gray-400 line-through">₹{product.oldPrice.toFixed(2)}</span>
                )}
              </div>
              <p className="text-green-600 font-medium text-sm">In stock - available for immediate dispatch</p>
            </div>

            {/* AI Insight Box */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 flex items-start space-x-3">
              <div className="mt-1 bg-indigo-600 text-white rounded-lg p-1">
                <Info size={16} />
              </div>
              <div>
                <h4 className="font-bold text-indigo-900 text-sm">Nexus AI Insight</h4>
                <p className="text-indigo-800 text-xs mt-0.5">{aiSummary}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => addToCart(product)}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                <ShoppingCart className="mr-2" size={20} /> Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-bold text-lg transition-all shadow-lg hover:shadow-xl active:scale-95"
              >
                Buy Now
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg text-gray-600">
                  <ShieldCheck size={20} />
                </div>
                <div className="text-xs">
                  <p className="font-bold">2-Year Warranty</p>
                  <p className="text-gray-500">Full device protection</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-gray-100 p-2 rounded-lg text-gray-600">
                  <RefreshCcw size={20} />
                </div>
                <div className="text-xs">
                  <p className="font-bold">30-Day Returns</p>
                  <p className="text-gray-500">Hassle-free exchange</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs for description and reviews */}
        <div className="border-t border-gray-100">
          <div className="flex border-b border-gray-100">
            <button
              className={`px-8 py-4 font-bold text-sm border-b-2 transition-all ${activeTab === 'desc' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              onClick={() => setActiveTab('desc')}
            >
              Description
            </button>
            <button
              className={`px-8 py-4 font-bold text-sm border-b-2 transition-all ${activeTab === 'reviews' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/30' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
              onClick={() => setActiveTab('reviews')}
            >
              Reviews ({product.reviewsCount})
            </button>
          </div>

          <div className="p-8 md:p-12">
            {activeTab === 'desc' ? (
              <div className="max-w-3xl prose prose-indigo">
                <p className="text-gray-600 leading-relaxed text-lg">
                  {product.description}
                  <br /><br />
                  Elevate your everyday experience with the {product.name}. Designed for the modern user,
                  this {product.category.toLowerCase()} combines cutting-edge technology with intuitive controls.
                  Whether you're at home or on the go, our premium build ensures reliability and performance
                  that lasts.
                </p>
                <ul className="mt-8 space-y-3">
                  {['Premium build quality', 'Long-lasting durability', 'Intelligent performance features', 'Eco-friendly manufacturing'].map((feat, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <div className="h-2 w-2 bg-indigo-600 rounded-full mr-3"></div>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="space-y-8">
                {mockReviews.map((review) => (
                  <div key={review.id} className="border-b border-gray-50 pb-8 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-gray-900">{review.userName}</p>
                        <div className="flex space-x-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} className={i < review.rating ? "text-yellow-400 fill-current" : "text-gray-200"} />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-gray-400">{review.date}</span>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                  </div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 font-bold hover:border-indigo-300 hover:text-indigo-400 transition-all flex items-center justify-center">
                  <MessageSquare className="mr-2" size={20} /> Write a Review
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
