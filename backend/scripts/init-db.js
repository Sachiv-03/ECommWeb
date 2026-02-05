/**
 * Creates the MongoDB collections and seeds sample products.
 * Usage: npm run init-db
 */

require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');

const Product = require('../models/Product');
// Ensure other models are registered
require('../models/user');
require('../models/order');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mini-amazon';

const SAMPLE_PRODUCTS = [
  {
    name: 'Ultra-HD Smart Camera Pro',
    description: 'Next-generation 4K security camera with AI motion detection and night vision.',
    price: 24999,
    oldPrice: 32999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1557389352-e721da78ad9f?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 1240,
    stock: 15,
    featured: true
  },
  {
    name: 'Minimalist Leather Watch',
    description: 'Handcrafted genuine leather strap watch with Swiss movement and sapphire glass.',
    price: 18999,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewsCount: 850,
    stock: 25,
    featured: true
  },
  {
    name: 'Ergonomic Mesh Chair',
    description: 'Premium office chair with lumbar support and breathable mesh for maximum comfort.',
    price: 45000,
    oldPrice: 55000,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 2100,
    stock: 8
  },
  {
    name: 'Wireless Noise Cancelling Pods',
    description: 'Superior sound quality with active noise cancellation and 30-hour battery life.',
    price: 29900,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 5400,
    stock: 45,
    featured: true
  },
  {
    name: 'Organic Face Serum',
    description: 'Vitamin C enriched serum for glowing skin. Dermatologically tested and vegan.',
    price: 5999,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600',
    rating: 4.3,
    reviewsCount: 320,
    stock: 50
  },
  {
    name: 'The Art of Design Book',
    description: 'A comprehensive guide to modern visual communication and industrial design.',
    price: 8500,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewsCount: 150,
    stock: 12
  },
  {
    name: 'Premium Yoga Mat',
    description: 'Eco-friendly, non-slip texture yoga mat with alignment markers.',
    price: 9999,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 890,
    stock: 20
  },
  {
    name: 'Smart Kitchen Blender',
    description: 'High-speed blender with preset programs for smoothies, soups, and more.',
    price: 22500,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&q=80&w=600',
    rating: 4.4,
    reviewsCount: 560,
    stock: 5
  },
  {
    name: 'Retro Mechanical Keyboard',
    description: 'Clicky mechanical switches with RGB lighting and customizable keycaps.',
    price: 16999,
    oldPrice: 19999,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=600',
    rating: 4.8,
    reviewsCount: 420,
    stock: 30,
    featured: true
  },
  {
    name: 'Cotton Oversized Hoodie',
    description: 'Super soft premium cotton hoodie with a relaxed fit for ultimate comfort.',
    price: 8999,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600',
    rating: 4.6,
    reviewsCount: 1200,
    stock: 100
  },
  {
    name: 'Professional Espresso Machine',
    description: 'Barista-grade espresso machine with milk frother and precision temperature control.',
    price: 125000,
    category: 'Home & Kitchen',
    image: 'https://images.unsplash.com/photo-1510972527921-ce03766a1cf1?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 340,
    stock: 10,
    featured: true
  },
  {
    name: 'Matte Liquid Lipstick Set',
    description: 'Long-lasting matte finish liquid lipsticks in 6 versatile shades.',
    price: 4500,
    category: 'Beauty',
    image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?auto=format&fit=crop&q=80&w=600',
    rating: 4.2,
    reviewsCount: 980,
    stock: 200
  },
  {
    name: 'Dumbbell Set (20kg)',
    description: 'Adjustable dumbbell set for home workouts with non-slip handles.',
    price: 15999,
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2ec617?auto=format&fit=crop&q=80&w=600',
    rating: 4.7,
    reviewsCount: 650,
    stock: 40
  },
  {
    name: 'Space Science Encyclopedia',
    description: 'Explore the universe with this beautifully illustrated hardbound encyclopedia.',
    price: 12000,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
    rating: 4.9,
    reviewsCount: 88,
    stock: 15
  },
  {
    name: 'Vintage Denim Jacket',
    description: 'Classic distressed denim jacket with a timeless look.',
    price: 14500,
    oldPrice: 18000,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&q=80&w=600',
    rating: 4.5,
    reviewsCount: 310,
    stock: 60
  }
];

async function run() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect(MONGO_URI);
  console.log('Connected.');

  // Clear existing products to ensure clean state with new schema
  console.log('Clearing old products...');
  await Product.deleteMany({});

  console.log('Seeding new products...');
  await Product.insertMany(SAMPLE_PRODUCTS);
  console.log(`Inserted ${SAMPLE_PRODUCTS.length} products.`);

  console.log('Done.');
  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error('Error:', err);
  process.exit(1);
});
