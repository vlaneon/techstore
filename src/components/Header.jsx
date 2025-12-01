import React, { useState } from 'react';
import { FiMenu, FiX, FiShoppingCart } from 'react-icons/fi';

const Header = ({ scrollToCategories, scrollToProducts, scrollToAdvantages }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Категории', action: scrollToCategories },
    { label: 'Товары', action: scrollToProducts },
    { label: 'Преимущества', action: scrollToAdvantages },
  ];

  return (
    <header className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-lg border-b border-gray-800 shadow-2xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Логотип */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-gray-900 p-2 rounded-xl shadow-lg">
              <span className="font-black text-2xl">T</span>
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                TechStore
              </h1>
              <p className="text-xs text-gray-400">Электроника премиум</p>
            </div>
          </div>

          {/* Навигация для ПК */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                className="font-medium text-gray-300 hover:text-yellow-400 hover:scale-105 transition duration-200"
              >
                {item.label}
              </button>
            ))}
            <button className="flex items-center space-x-2 bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 font-black py-2 px-6 rounded-lg transition duration-300 shadow-lg hover:shadow-yellow-500/30">
              <FiShoppingCart />
              <span>Корзина</span>
            </button>
          </nav>

          {/* Бургер-меню для телефона */}
          <button
            className="md:hidden text-yellow-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
          </button>
        </div>

        {/* Мобильное меню */}
        {isMenuOpen && (
          <div className="md:hidden mt-6 pb-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { item.action(); setIsMenuOpen(false); }}
                className="block w-full text-left py-3 text-gray-300 hover:text-yellow-400 hover:bg-gray-800 rounded-xl px-4 transition duration-200"
              >
                {item.label}
              </button>
            ))}
            <button className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 font-black py-3 rounded-xl transition duration-300">
              Корзина
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;