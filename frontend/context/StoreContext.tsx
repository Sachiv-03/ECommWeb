import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Product, CartItem, User, Order, Address } from '../types';
import { api, getToken, setToken, clearToken } from '../services/api';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  user: User | null;
  orders: Order[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setAuth: (token: string, user: { id: string; name: string; email: string }) => void;
  logout: () => void;
  placeOrder: (address: Address) => Promise<Order | void>;
  addAddress: (address: Address) => void;
  cartTotal: number;
  cartCount: number;
  productsLoading: boolean;
  ordersLoading: boolean;
}

const defaultAddress: Address = {
  id: '1',
  street: '123 Tech Lane',
  city: 'Silicon Valley',
  state: 'CA',
  zipCode: '94025',
  isDefault: true,
};

function mapApiProduct(p: any): Product {
  return {
    id: p._id,
    name: p.name,
    description: p.description || '',
    price: p.price,
    oldPrice: p.oldPrice,
    image: p.image || '',
    category: p.category || 'General',
    rating: p.rating || 0,
    reviewsCount: p.reviewsCount || 0,
    stock: p.stock || 0,
    featured: p.featured || false,
  };
}

function mapApiOrder(o: { _id: string; userId: string; products: { productId: string; quantity: number; price: number }[]; totalPrice: number; createdAt: string }): Order {
  return {
    id: o._id,
    userId: o.userId,
    items: o.products.map((p) => ({
      id: p.productId,
      quantity: p.quantity,
      price: p.price,
      name: 'Product',
      description: '',
      image: '',
      category: 'General',
      rating: 0,
      reviewsCount: 0,
      stock: 0,
    })),
    total: o.totalPrice,
    status: 'pending',
    createdAt: o.createdAt,
    shippingAddress: defaultAddress,
  };
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [productsLoading, setProductsLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('nexus_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [user, setUserState] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Fetch products from API on mount
  useEffect(() => {
    api.get<{ _id: string; name: string; price: number; image?: string; description?: string }[]>('/products')
      .then((data) => setProducts((data || []).map(mapApiProduct)))
      .catch(() => setProducts([]))
      .finally(() => setProductsLoading(false));
  }, []);

  // Restore user from token on mount
  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api.get<{ id: string; name: string; email: string }>('/users/me')
      .then((data) => {
        // Load addresses from local storage for now to persist across refreshes
        const savedAddresses = localStorage.getItem(`addresses_${data.id}`);
        const addresses = savedAddresses ? JSON.parse(savedAddresses) : [defaultAddress];

        setUserState({
          id: data.id,
          name: data.name,
          email: data.email,
          role: 'user',
          addresses: addresses,
        });
      })
      .catch(() => clearToken());
  }, []);

  // Fetch orders when user is logged in
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    setOrdersLoading(true);
    api.get<{ _id: string; userId: string; products: { productId: string; quantity: number; price: number }[]; totalPrice: number; createdAt: string }[]>('/orders')
      .then((data) => setOrders((data || []).map(mapApiOrder)))
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('nexus_cart', JSON.stringify(cart));
  }, [cart]);

  // Persist addresses whenever user changes
  useEffect(() => {
    if (user && user.addresses) {
      localStorage.setItem(`addresses_${user.id}`, JSON.stringify(user.addresses));
    }
  }, [user]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(productId);
    setCart((prev) =>
      prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const setAuth = (token: string, userData: { id: string; name: string; email: string }) => {
    setToken(token);
    // Load addresses from local storage or default
    const savedAddresses = localStorage.getItem(`addresses_${userData.id}`);
    const addresses = savedAddresses ? JSON.parse(savedAddresses) : [defaultAddress];

    setUserState({
      ...userData,
      role: 'user',
      addresses: addresses,
    });
  };

  const addAddress = (address: Address) => {
    setUserState((prev) => {
      if (!prev) return null;
      const newAddresses = [...(prev.addresses || []), { ...address, id: Date.now().toString() }];
      return { ...prev, addresses: newAddresses };
    });
  };

  const logout = () => {
    clearToken();
    setUserState(null);
    setCart([]);
    setOrders([]);
  };

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const placeOrder = async (address: Address): Promise<Order | void> => {
    if (!user) return;
    const body = {
      products: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
      totalPrice: cartTotal,
    };
    const created = await api.post<{ _id: string; userId: string; products: { productId: string; quantity: number; price: number }[]; totalPrice: number; createdAt: string }>('/orders', body);
    const mapped = mapApiOrder(created);
    setOrders((prev) => [mapped, ...prev]);
    clearCart();
    return mapped;
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        user,
        orders,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        setAuth,
        logout,
        placeOrder,
        addAddress,
        cartTotal,
        cartCount,
        productsLoading,
        ordersLoading,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error('useStore must be used within StoreProvider');
  return context;
};
