import React from 'react';
import { FiPhone, FiMail, FiMapPin, FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Лого и описание */}
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-gray-900 p-2 rounded-xl">
                <span className="font-black text-2xl">T</span>
              </div>
              <h2 className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                TechStore
              </h2>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Премиум магазин электроники и техники. Эксклюзивные модели, официальные поставки, гарантия качества.
            </p>
            <div className="flex space-x-4">
              {[FiFacebook, FiInstagram, FiTwitter].map((Icon, index) => (
                <a 
                  key={index} 
                  href="#" 
                  className="bg-gray-800 hover:bg-yellow-500 hover:text-gray-900 p-3 rounded-xl transition duration-300"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="text-xl font-black text-white mb-8 uppercase">Контакты</h3>
            <ul className="space-y-6">
              <li className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-gray-900 p-3 rounded-xl">
                  <FiPhone />
                </div>
                <div>
                  <div className="text-white font-bold">8-800-555-35-35</div>
                  <div className="text-gray-400 text-sm">Бесплатно по России</div>
                </div>
              </li>
              <li className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-gray-900 p-3 rounded-xl">
                  <FiMail />
                </div>
                <div>
                  <div className="text-white font-bold">info@techstore.ru</div>
                  <div className="text-gray-400 text-sm">Ответ в течение часа</div>
                </div>
              </li>
              <li className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-gray-900 p-3 rounded-xl">
                  <FiMapPin />
                </div>
                <div>
                  <div className="text-white font-bold">Москва, Техническая 15</div>
                  <div className="text-gray-400 text-sm">Показать на карте</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h3 className="text-xl font-black text-white mb-8 uppercase">Информация</h3>
            <ul className="space-y-4">
              {['О компании', 'Доставка', 'Гарантия', 'Возврат', 'Вакансии'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-yellow-400 transition duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Часы работы */}
          <div>
            <h3 className="text-xl font-black text-white mb-8 uppercase">Часы работы</h3>
            <div className="space-y-6">
              <div className="bg-gray-800/50 rounded-xl p-6">
                <div className="text-yellow-400 font-bold mb-2">Пн-Пт</div>
                <div className="text-white text-lg">9:00 - 22:00</div>
              </div>
              <div className="bg-gray-800/50 rounded-xl p-6">
                <div className="text-yellow-400 font-bold mb-2">Сб-Вс</div>
                <div className="text-white text-lg">10:00 - 20:00</div>
              </div>
            </div>
          </div>

        </div>

        {/* Копирайт */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 TechStore Premium. Все права защищены.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            ИП Сидоров А.В. • ОГРНИП 123456789012345
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;