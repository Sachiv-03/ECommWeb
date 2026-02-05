
import React, { useState } from 'react';
import { Mail, Lock, User, Github, Chrome } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface AuthProps {
  onSuccess: () => void;
}

const Auth: React.FC<AuthProps> = ({ onSuccess }) => {
  const { login } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleAuthSuccess(email || 'user@shopy.com');
  };

  const handleAuthSuccess = (email: string) => {
    setIsLoading(true);
    setTimeout(() => {
      login(email);
      setIsLoading(false);
      onSuccess();
    }, 1500);
  };

  const handleGoogleSignIn = () => {
    handleAuthSuccess('google_user@gmail.com');
  };

  return (
    <div className="max-w-md mx-auto py-20 px-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-12 space-y-8 relative overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="font-bold text-indigo-600">Authenticating...</p>
          </div>
        )}

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{mode === 'login' ? 'Welcome Back' : 'Join Shopy'}</h1>
          <p className="text-gray-500 font-medium">The Ultimate Shopping Experience</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <button 
            onClick={handleGoogleSignIn}
            className="flex items-center justify-center space-x-3 border-2 border-gray-100 py-3.5 rounded-2xl hover:bg-gray-50 hover:border-indigo-100 transition-all font-bold text-sm shadow-sm active:scale-95"
          >
            <Chrome size={20} className="text-red-500" />
            <span>Continue with Google</span>
          </button>
          <button className="flex items-center justify-center space-x-3 border-2 border-gray-100 py-3.5 rounded-2xl hover:bg-gray-50 hover:border-indigo-100 transition-all font-bold text-sm shadow-sm active:scale-95">
            <Github size={20} />
            <span>Continue with GitHub</span>
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
          <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-gray-400 font-bold tracking-widest">Or email login</span></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="relative group">
              <User size={18} className="absolute left-4 top-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all border border-transparent shadow-inner"
              />
            </div>
          )}
          <div className="relative group">
            <Mail size={18} className="absolute left-4 top-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input 
              type="email" 
              placeholder="Email Address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all border border-transparent shadow-inner"
              required
            />
          </div>
          <div className="relative group">
            <Lock size={18} className="absolute left-4 top-4 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all border border-transparent shadow-inner"
              required
            />
          </div>

          {mode === 'login' && (
            <div className="flex justify-end px-1">
              <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-wider">Forgot password?</button>
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
          >
            {mode === 'login' ? 'Login Now' : 'Create My Account'}
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-sm text-gray-500 font-medium">
            {mode === 'login' ? "New to Shopy?" : "Already a member?"}
            <button 
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              className="ml-2 font-extrabold text-indigo-600 hover:text-indigo-800 underline decoration-indigo-200 underline-offset-4"
            >
              {mode === 'login' ? 'Register' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
