import React from 'react';

const ProductCard = ({ product }) => {
  const getBadgeColor = (badge) => {
    switch(badge) {
      case 'НОВИНКА': return 'bg-gradient-to-r from-yellow-500 to-yellow-600';
      case 'AI': return 'bg-gradient-to-r from-blue-500 to-blue-600';
      case 'M3': return 'bg-gradient-to-r from-purple-500 to-purple-600';
      case 'GAMING': return 'bg-gradient-to-r from-red-500 to-red-600';
      case 'НОИС': return 'bg-gradient-to-r from-green-500 to-green-600';
      case '4K': return 'bg-gradient-to-r from-pink-500 to-pink-600';
      default: return 'bg-gradient-to-r from-gray-600 to-gray-700';
    }
  };

  return (
    <div className="card-bg rounded-3xl overflow-hidden hover:scale-105 transition duration-300 hover:shadow-2xl hover:shadow-yellow-500/10 group backdrop-blur-sm">
      {/* Верхняя часть с иконкой */}
      <div className="relative h-64 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-6">
        <div className="text-7xl transform group-hover:scale-125 transition duration-500">
          {product.icon}
        </div>
        
        {/* Бейдж */}
        <div className="absolute top-4 left-4">
          <span className={`${getBadgeColor(product.badge)} text-white text-xs font-black px-4 py-2 rounded-full shadow-lg`}>
            {product.badge}
          </span>
        </div>
        
        {/* Рейтинг */}
        <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-sm px-3 py-1 rounded-full">
          <div className="flex items-center">
            <span className="text-yellow-500 mr-1">★</span>
            <span className="text-white font-bold">{product.rating}.0</span>
          </div>
        </div>
      </div>
      
      {/* Нижняя часть с информацией */}
      <div className="p-8">
        <h3 className="font-black text-2xl text-white mb-4 leading-tight">
          {product.name}
        </h3>
        
        <p className="text-gray-400 mb-6 text-sm leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div>
            <div className="text-3xl font-black bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              {product.price}
            </div>
            <div className="text-sm text-gray-500">В КРЕДИТ ОТ 3 999₽/МЕС</div>
          </div>
          <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 font-black py-3 px-8 rounded-xl transition duration-300 shadow-lg hover:shadow-yellow-500/30">
            КУПИТЬ
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;