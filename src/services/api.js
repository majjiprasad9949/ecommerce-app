// Using Fake Store API with Mock Data Fallback
const API_BASE_URL = 'https://fakestoreapi.com';

// MOCK DATA - Used if API fails
const MOCK_PRODUCTS = [
 {
  id: 1,
  title: "Wireless Headphones",
  price: 89.99,
  description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
  category: "electronics",
  image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SX522_.jpg",
  rating: { rate: 4.5, count: 120 }
},
  {
    id: 2,
    title: "Gold Chain Necklace",
    price: 199.99,
    description: "Elegant 18k gold plated chain necklace perfect for any occasion.",
    category: "jewelery",
    image: "https://assetscdn1.paytm.com/images/catalog/product/J/JE/JEWLATEST-FASHIHAPP905684BBA1F905/1563174724878_0..jpg",
    rating: { rate: 4.8, count: 89 }
  },
  {
    id: 3,
    title: "Men's Cotton Shirt",
    price: 29.99,
    description: "Comfortable 100% cotton shirt available in multiple colors and sizes.",
    category: "men's clothing",
    image: "https://image.hm.com/assets/hm/73/38/733846eea14722eab21959c901020d4a361c1af9.jpg?imwidth=2160",
    rating: { rate: 4.2, count: 156 }
  },
  {
    id: 4,
    title: "Women's Denim Jeans",
    price: 49.99,
    description: "Classic blue denim jeans with a perfect fit and comfortable stretch fabric.",
    category: "women's clothing",
    image: "https://image.hm.com/assets/hm/fc/38/fc3868e79532a1606123b9f1c2fcef5ef541d71f.jpg?imwidth=2160",
    rating: { rate: 4.6, count: 203 }
  },
  {
    id: 5,
    title: "Smart Watch",
    price: 299.99,
    description: "Feature-rich smartwatch with fitness tracking, heart rate monitor, and 7-day battery.",
    category: "electronics",
    image: "https://m.media-amazon.com/images/I/61IMRs+o0iL._SX679_.jpg",
    rating: { rate: 4.7, count: 98 }
  },
  {
    id: 6,
    title: "Diamond Ring",
    price: 1299.99,
    description: "Beautiful 1-carat diamond solitaire ring in 14k white gold.",
    category: "jewelery",
    image: "https://th.bing.com/th/id/OIP.mj1h-cA9F_5R8t663_gE5AHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: { rate: 4.9, count: 45 }
  },
  {
    id: 7,
    title: "Winter Jacket",
    price: 89.99,
    description: "Warm waterproof winter jacket with insulation and multiple pockets.",
    category: "men's clothing",
    image: "https://image.hm.com/assets/hm/67/d8/67d8a0779419d03a2e466bb4727c7906090a0fe8.jpg?imwidth=2160",
    rating: { rate: 4.4, count: 167 }
  },
  {
    id: 8,
    title: "Evening Dress",
    price: 129.99,
    description: "Elegant black evening dress perfect for formal occasions and parties.",
    category: "women's clothing",
    image: "https://tse1.explicit.bing.net/th/id/OIP.dtSLsXWgVdb6V8iUGmJh_gHaLG?rs=1&pid=ImgDetMain&o=7&rm=3",
    rating: { rate: 4.7, count: 134 }
  }
];

const MOCK_CATEGORIES = ["electronics", "jewelery", "men's clothing", "women's clothing"];

export const apiService = {
  // Get all products with fallback to mock data
  getAllProducts: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      
      if (!response.ok) {
        console.warn('API failed, using mock data');
        return MOCK_PRODUCTS;
      }
      
      const data = await response.json();
      return data && data.length > 0 ? data : MOCK_PRODUCTS;
    } catch (error) {
      console.warn('API Error, using mock data:', error);
      return MOCK_PRODUCTS;
    }
  },

  // Get product by ID
  getProductById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!response.ok) {
        return MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
      }
      return await response.json();
    } catch (error) {
      console.warn('API Error, using mock data');
      return MOCK_PRODUCTS.find(p => p.id === id) || MOCK_PRODUCTS[0];
    }
  },

  // Get all categories
  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories`);
      if (!response.ok) {
        console.warn('API failed, using mock categories');
        return MOCK_CATEGORIES;
      }
      const data = await response.json();
      return data && data.length > 0 ? data : MOCK_CATEGORIES;
    } catch (error) {
      console.warn('API Error, using mock categories');
      return MOCK_CATEGORIES;
    }
  },

  // Get products by category
  getProductsByCategory: async (category) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/category/${category}`);
      if (!response.ok) {
        return MOCK_PRODUCTS.filter(p => p.category === category);
      }
      return await response.json();
    } catch (error) {
      console.warn('API Error, using mock data');
      return MOCK_PRODUCTS.filter(p => p.category === category);
    }
  },
};
