
import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Github } from 'lucide-react';
import { StoreProvider } from './context/StoreContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductList from './pages/ProductList';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import InfoPage from './pages/InfoPage';
import { Product } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [infoSection, setInfoSection] = useState('story');

  const navigateToProduct = (p: Product) => {
    setSelectedProduct(p);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} onProductDetail={navigateToProduct} />;
      case 'products':
        return <ProductList searchQuery={searchQuery} onProductDetail={navigateToProduct} />;
      case 'detail':
        return selectedProduct ? <ProductDetail product={selectedProduct} onBack={() => setCurrentPage('products')} onNavigate={setCurrentPage} /> : null;
      case 'cart':
        return <Cart onNavigate={setCurrentPage} />;
      case 'checkout':
        return <Checkout onOrderComplete={() => setCurrentPage('profile')} onNavigate={setCurrentPage} />;
      case 'profile':
      case 'orders':
        return <Profile />;
      case 'auth':
        return <Auth onSuccess={() => setCurrentPage('home')} />;
      case 'info':
        return <InfoPage section={infoSection} onNavigate={setCurrentPage} />;
      default:
        return <Home onNavigate={setCurrentPage} onProductDetail={navigateToProduct} />;
    }
  };

  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col selection:bg-indigo-100 selection:text-indigo-900">
        <Navbar
          onSearch={(q) => { setSearchQuery(q); setCurrentPage('products'); }}
          onNavigate={(page) => { setCurrentPage(page); setSearchQuery(''); window.scrollTo(0, 0); }}
        />

        <main className="flex-grow">
          {renderContent()}
        </main>

        <footer className="bg-gray-950 text-gray-400 py-20 border-t border-gray-900">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-8">
              <h3 className="text-white text-3xl font-extrabold tracking-tighter">Shopy</h3>
              <p className="text-sm leading-relaxed opacity-70">
                Revolutionizing the way you shop. Curated collections, AI-powered recommendations,
                and lightning-fast delivery to your doorstep.
              </p>
              <div className="flex space-x-5">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95">
                  <Facebook size={20} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95">
                  <Twitter size={20} />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95">
                  <Instagram size={20} />
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95">
                  <Github size={20} />
                </a>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Shop Collections</h4>
              <ul className="space-y-3 text-sm font-medium">
                <li onClick={() => { setSearchQuery('Electronics'); setCurrentPage('products'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Latest Electronics</li>
                <li onClick={() => { setSearchQuery('Fashion'); setCurrentPage('products'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Summer Fashion</li>
                <li onClick={() => { setSearchQuery('Home'); setCurrentPage('products'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Home Essentials</li>
                <li onClick={() => { setSearchQuery('Beauty'); setCurrentPage('products'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Wellness & Beauty</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Company Info</h4>
              <ul className="space-y-3 text-sm font-medium">
                <li onClick={() => { setInfoSection('story'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Our Story</li>
                <li onClick={() => { setInfoSection('careers'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Join the Team</li>
                <li onClick={() => { setInfoSection('sustainability'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Sustainability</li>
                <li onClick={() => { setInfoSection('news'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Newsroom</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Customer Care</h4>
              <ul className="space-y-3 text-sm font-medium">
                <li onClick={() => { setCurrentPage('orders'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Track Your Order</li>
                <li onClick={() => { setInfoSection('help'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Help Center</li>
                <li onClick={() => { setInfoSection('returns'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Returns & Refunds</li>
                <li onClick={() => { setInfoSection('contact'); setCurrentPage('info'); window.scrollTo(0, 0); }} className="hover:text-indigo-400 cursor-pointer transition-colors">Contact Support</li>
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-gray-900 text-center text-xs tracking-wide uppercase font-bold opacity-50">
            <p>&copy; 2024 Shopy E-Commerce Group. Crafted for Excellence.</p>
          </div>
        </footer>
      </div>
    </StoreProvider>
  );
};

export default App;
