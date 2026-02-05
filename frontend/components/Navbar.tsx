
import React, { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X, LogIn, LogOut, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavbarProps {
  onSearch: (q: string) => void;
  onNavigate: (page: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onNavigate }) => {
  const { cartCount, user, logout } = useStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    onNavigate('products');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <span className="text-3xl font-extrabold text-indigo-600 tracking-tighter">Shopy</span>
          </div>

          {/* Search Bar */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-lg mx-8 relative"
          >
            <input
              type="text"
              placeholder="Search products, brands and categories..."
              className="w-full bg-gray-100 border-transparent focus:bg-white focus:ring-2 focus:ring-indigo-500 rounded-lg py-2 pl-4 pr-10 text-sm transition-all"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
              <Search size={18} />
            </button>
          </form>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('profile')}
              className="flex flex-col items-center text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <User size={20} />
              <span className="text-[10px] mt-0.5 font-medium">{user ? user.name : 'Account'}</span>
            </button>
            <button 
              onClick={() => onNavigate('orders')}
              className="flex flex-col items-center text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <Package size={20} />
              <span className="text-[10px] mt-0.5 font-medium">Orders</span>
            </button>
            <button 
              onClick={() => onNavigate('cart')}
              className="flex flex-col items-center text-gray-600 hover:text-indigo-600 transition-colors relative"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
              <span className="text-[10px] mt-0.5 font-medium">Cart</span>
            </button>
            {user ? (
              <button 
                onClick={logout}
                className="flex flex-col items-center text-red-500 hover:text-red-700 transition-colors"
              >
                <LogOut size={20} />
                <span className="text-[10px] mt-0.5 font-medium">Logout</span>
              </button>
            ) : (
              <button 
                onClick={() => onNavigate('auth')}
                className="flex flex-col items-center text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                <LogIn size={20} />
                <span className="text-[10px] mt-0.5 font-medium">Login</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 space-y-4 shadow-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-gray-100 rounded-lg py-2 px-4 text-sm"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="absolute right-3 top-2.5 text-gray-400">
              <Search size={18} />
            </button>
          </form>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => {onNavigate('profile'); setIsMenuOpen(false)}} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 bg-gray-50/50">
              <User size={20} className="text-indigo-600" /> <span>Profile</span>
            </button>
            <button onClick={() => {onNavigate('cart'); setIsMenuOpen(false)}} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 bg-gray-50/50 relative">
              <ShoppingCart size={20} className="text-indigo-600" /> <span>Cart ({cartCount})</span>
            </button>
            <button onClick={() => {onNavigate('orders'); setIsMenuOpen(false)}} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 bg-gray-50/50">
              <Package size={20} className="text-indigo-600" /> <span>Orders</span>
            </button>
            {user ? (
              <button onClick={() => {logout(); setIsMenuOpen(false)}} className="flex items-center space-x-2 p-3 rounded-lg text-red-500 bg-red-50">
                <LogOut size={20} /> <span>Logout</span>
              </button>
            ) : (
              <button onClick={() => {onNavigate('auth'); setIsMenuOpen(false)}} className="flex items-center space-x-2 p-3 rounded-lg text-indigo-600 bg-indigo-50">
                <LogIn size={20} /> <span>Login</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
