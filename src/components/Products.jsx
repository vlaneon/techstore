import React, { useState } from 'react';
import ProductCard from './ProductCard';

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'ВСЕ ТОВАРЫ' },
    { id: 'smartphones', name: 'СМАРТФОНЫ' },
    { id: 'laptops', name: 'НОУТБУКИ' },
    { id: 'headphones', name: 'НАУШНИКИ' },
    { id: 'gaming', name: 'ИГРЫ' },
  ];

  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      price: "119 999 ₽",
      description: "Титановый корпус, 48 МП камера",
      icon: "📱",
      category: "smartphones",
      rating: 5,
      badge: "НОВИНКА"
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      price: "89 999 ₽",
      description: "AI-камера, экран 120 Гц",
      icon: "📱",
      category: "smartphones",
      rating: 4,
      badge: "AI"
    },
    {
      id: 3,
      name: "MacBook Air M3",
      price: "109 999 ₽",
      description: "Apple M3, 13.6 дюймов",
      icon: "💻",
      category: "laptops",
      rating: 5,
      badge: "M3"
    },
    {
      id: 4,
      name: "ASUS ROG Zephyrus",
      price: "159 999 ₽",
      description: "Игровой ноутбук, RTX 4070",
      icon: "💻",
      category: "laptops",
      rating: 4,
      badge: "GAMING"
    },
    {
      id: 5,
      name: "Sony WH-1000XM5",
      price: "34 999 ₽",
      description: "Наушники с шумоподавлением",
      icon: "🎧",
      category: "headphones",
      rating: 5,
      badge: "НОИС"
    },
    {
      id: 6,
      name: "PlayStation 5",
      price: "54 999 ₽",
      description: "Игровая консоль, 4K",
      icon: "🎮",
      category: "gaming",
      rating: 5,
      badge: "4K"
    },
    {
      id: 7,
      name: "Xbox Series X",
      price: "49 999 ₽",
      description: "Консоль нового поколения",
      icon: "🎮",
      category: "gaming",
      rating: 4,
      badge: "120FPS"
    },
    {
      id: 8,
      name: "Apple AirPods Pro",
      price: "24 999 ₽",
      description: "Беспроводные наушники",
      icon: "🎧",
      category: "headphones",
      rating: 4,
      badge: "MAGIC"
    },
  ];

  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);

  return (
    <section className="bg-gradient-to-b from-gray-900 to-gray-800 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-white">ПОПУЛЯРНЫЕ</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              ТОВАРЫ
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Эксклюзивные модели премиум класса
          </p>
        </div>

        {/* Фильтры */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-8 py-3 rounded-full font-black transition duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 shadow-2xl shadow-yellow-500/30'
                  : 'card-bg text-gray-300 hover:text-yellow-400 hover:shadow-lg'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Счетчик */}
        <div className="mb-10 text-center">
          <span className="inline-flex items-center bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 text-yellow-400 px-6 py-3 rounded-full font-bold backdrop-blur-sm">
            <span className="w-2 h-2 bg-yellow-500 rounded-full mr-3 animate-pulse"></span>
            НАЙДЕНО: {filteredProducts.length} ТОВАРОВ
          </span>
        </div>

        {/* Товары */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Сообщение если нет товаров */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-6">🔍</div>
            <h3 className="text-2xl font-bold text-white mb-4">Товары не найдены</h3>
            <p className="text-gray-400 mb-8">Попробуйте выбрать другую категорию</p>
            <button 
              onClick={() => setActiveCategory('all')}
              className="btn-primary py-3 px-8"
            >
              ВСЕ ТОВАРЫ
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Products;