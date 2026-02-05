
import { Product } from './types';

export const CATEGORIES = [
  'All',
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Beauty',
  'Books',
  'Sports'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ultra-HD Smart Camera Pro',
    description: 'Next-generation 4K security camera with AI motion detection and night vision.',
    price: 129.99,
    oldPrice: 159.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1557389352-e721da78ad9f?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 1240,
    stock: 15,
    featured: true
  },
  {
    id: '2',
    name: 'Minimalist Leather Watch',
    description: 'Handcrafted genuine leather strap watch with Swiss movement and sapphire glass.',
    price: 89.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewsCount: 850,
    stock: 25,
    featured: true
  },
  {
    id: '3',
    name: 'Ergonomic Mesh Chair',
    description: 'Premium office chair with lumbar support and breathable mesh for maximum comfort.',
    price: 249.99,
    oldPrice: 299.00,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 2100,
    stock: 8
  },
  {
    id: '4',
    name: 'Wireless Noise Cancelling Pods',
    description: 'Superior sound quality with active noise cancellation and 30-hour battery life.',
    price: 199.50,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 5400,
    stock: 45,
    featured: true
  },
  {
    id: '5',
    name: 'Organic Face Serum',
    description: 'Vitamin C enriched serum for glowing skin. Dermatologically tested and vegan.',
    price: 34.99,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600',
    rating: 4.3,
    reviewsCount: 320,
    stock: 50
  },
  {
    id: '6',
    name: 'The Art of Design Book',
    description: 'A comprehensive guide to modern visual communication and industrial design.',
    price: 45.00,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewsCount: 150,
    stock: 12
  },
  {
    id: '7',
    name: 'Premium Yoga Mat',
    description: 'Eco-friendly, non-slip texture yoga mat with alignment markers.',
    price: 55.00,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 890,
    stock: 20
  },
  {
    id: '8',
    name: 'Smart Kitchen Blender',
    description: 'High-speed blender with preset programs for smoothies, soups, and more.',
    price: 149.00,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&q=80&w=600',
    rating: 4.4,
    reviewsCount: 560,
    stock: 5
  },
  {
    id: '9',
    name: 'Retro Mechanical Keyboard',
    description: 'Clicky mechanical switches with RGB lighting and customizable keycaps.',
    price: 119.00,
    oldPrice: 139.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 420,
    stock: 30,
    featured: true
  },
  {
    id: '10',
    name: 'Cotton Oversized Hoodie',
    description: 'Super soft premium cotton hoodie with a relaxed fit for ultimate comfort.',
    price: 65.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewsCount: 1200,
    stock: 100
  },
  {
    id: '11',
    name: 'Professional Espresso Machine',
    description: 'Barista-grade espresso machine with milk frother and precision temperature control.',
    price: 599.00,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 340,
    stock: 10,
    featured: true
  },
  {
    id: '12',
    name: 'Matte Liquid Lipstick Set',
    description: 'Long-lasting matte finish liquid lipsticks in 6 versatile shades.',
    price: 28.00,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600',
    rating: 4.2,
    reviewsCount: 980,
    stock: 200
  },
  {
    id: '13',
    name: 'Dumbbell Set (20kg)',
    description: 'Adjustable dumbbell set for home workouts with non-slip handles.',
    price: 110.00,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 650,
    stock: 40
  },
  {
    id: '14',
    name: 'Space Science Encyclopedia',
    description: 'Explore the universe with this beautifully illustrated hardbound encyclopedia.',
    price: 59.99,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 88,
    stock: 15
  },
  {
    id: '15',
    name: 'Vintage Denim Jacket',
    description: 'Classic distressed denim jacket with a timeless look.',
    price: 79.00,
    oldPrice: 99.00,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewsCount: 310,
    stock: 60
  },
  {
    id: '16',
    name: 'Smart WiFi LED Bulb',
    description: 'App-controlled RGB LED bulb with 16 million colors and voice support.',
    price: 19.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&q=80&w=600',
    rating: 4.4,
    reviewsCount: 2200,
    stock: 500
  }
];

export const BANNERS = [
  {
    id: 1,
    title: 'Summer Fashion Sale',
    subtitle: 'Up to 50% Off on Top Brands',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-indigo-600'
  },
  {
    id: 2,
    title: 'The Future of Sound',
    subtitle: 'Check out the new Audio Pro series',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1600',
    color: 'bg-emerald-600'
  }
];
