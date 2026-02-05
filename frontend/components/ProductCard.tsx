
import React from 'react';
import { Star, ShoppingCart, Info } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  onDetail: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDetail }) => {
  const { addToCart } = useStore();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-300">
      <div className="relative aspect-square overflow-hidden cursor-pointer" onClick={() => onDetail(product)}>
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.oldPrice && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded">
            {Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}% OFF
          </span>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">{product.category}</p>
          <div className="flex items-center space-x-1">
            <Star size={12} className="text-yellow-400 fill-current" />
            <span className="text-xs font-medium">{product.rating}</span>
          </div>
        </div>
        
        <h3 
          className="font-semibold text-gray-800 line-clamp-2 min-h-[3rem] cursor-pointer hover:text-indigo-600 transition-colors"
          onClick={() => onDetail(product)}
        >
          {product.name}
        </h3>
        
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.oldPrice && (
              <span className="ml-2 text-sm text-gray-400 line-through">${product.oldPrice.toFixed(2)}</span>
            )}
          </div>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-lg transition-colors shadow-sm"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
