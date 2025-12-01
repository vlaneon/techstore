import React from 'react';

const Categories = ({ scrollToProducts }) => {
  const categories = [
    { id: 1, name: "СМАРТФОНЫ", icon: "📱", color: "from-yellow-500 to-yellow-600" },
    { id: 2, name: "НОУТБУКИ", icon: "💻", color: "from-blue-500 to-blue-600" },
    { id: 3, name: "НАУШНИКИ", icon: "🎧", color: "from-yellow-500 to-yellow-600" },
    { id: 4, name: "ГАДЖЕТЫ", icon: "⌚", color: "from-blue-500 to-blue-600" },
    { id: 5, name: "ИГРЫ", icon: "🎮", color: "from-yellow-500 to-yellow-600" },
    { id: 6, name: "ТЕХНИКА", icon: "🖥️", color: "from-blue-500 to-blue-600" },
    { id: 7, name: "АКСЕССУАРЫ", icon: "🔌", color: "from-yellow-500 to-yellow-600" },
    { id: 8, name: "УМНЫЙ ДОМ", icon: "🏠", color: "from-blue-500 to-blue-600" },
  ];

  return (
    <section className="section-bg py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-white">ВЫБИРАЙТЕ</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              КАТЕГОРИЮ
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Эксклюзивные категории премиум техники
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={scrollToProducts}
              className="card-bg rounded-2xl p-8 text-center hover:scale-105 transition duration-300 hover:shadow-2xl hover:shadow-yellow-500/20 group backdrop-blur-sm"
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${category.color} mb-6 group-hover:scale-110 transition duration-300`}>
                <span className="text-4xl">{category.icon}</span>
              </div>
              <h3 className="font-bold text-xl mb-3 text-white">{category.name}</h3>
              <div className="text-sm text-gray-400">от 25 товаров</div>
            </button>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button 
            onClick={scrollToProducts}
            className="btn-primary py-4 px-12 text-lg font-black"
          >
            ВСЕ КАТЕГОРИИ →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Categories;