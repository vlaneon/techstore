import React from 'react';
import { FiArrowRight, FiZap } from 'react-icons/fi';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-blue-900/30 to-gray-900 py-20 md:py-32 overflow-hidden">
      {/* Анимированные элементы фона */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">

          <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            <span className="text-white">ТЕХНИКА</span>
            <span className="block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              НОВОГО ПОКОЛЕНИЯ
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed">
            Премиум электроника с передовыми технологиями. Эксклюзивные модели, гарантия качества и молниеносная доставка.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="btn-primary flex items-center justify-center space-x-3 text-lg py-4 px-10">
              <span>ПОСМОТРЕТЬ КАТАЛОГ</span>
              <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="btn-secondary text-lg py-4 px-10">
              ВСЕ АКЦИИ
            </button>
          </div>
          
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-500">2K+</div>
              <div className="text-gray-900 text-sm uppercase tracking-wider">Товаров</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-500">24/7</div>
              <div className="text-gray-900 text-sm uppercase tracking-wider">Поддержка</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-500">3 года</div>
              <div className="text-gray-900 text-sm uppercase tracking-wider">Гарантия</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-black text-yellow-500">🚚</div>
              <div className="text-gray-900 text-sm uppercase tracking-wider">Доставка</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Декоративные элементы */}
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-br from-yellow-500/20 to-transparent rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;