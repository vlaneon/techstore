import React from 'react';
import { FiTruck, FiShield, FiHeadphones, FiCreditCard, FiGift, FiClock } from 'react-icons/fi';

const Advantages = () => {
  const advantages = [
    {
      icon: <FiTruck className="text-yellow-500" size={40} />,
      title: "ЭКСПРЕСС ДОСТАВКА",
      desc: "За 24 часа по всей России"
    },
    {
      icon: <FiShield className="text-yellow-500" size={40} />,
      title: "ПРЕМИУМ ГАРАНТИЯ",
      desc: "3 года официальной гарантии"
    },
    {
      icon: <FiHeadphones className="text-yellow-500" size={40} />,
      title: "ПОДДЕРЖКА 24/7",
      desc: "Персональный менеджер"
    },
    {
      icon: <FiCreditCard className="text-yellow-500" size={40} />,
      title: "РАССРОЧКА 0%",
      desc: "Без процентов до 24 месяцев"
    },
    {
      icon: <FiGift className="text-yellow-500" size={40} />,
      title: "ПОДАРКИ",
      desc: "Эксклюзивные аксессуары в подарок"
    },
    {
      icon: <FiClock className="text-yellow-500" size={40} />,
      title: "ЗАМЕНА",
      desc: "Замена неисправного товара за 1 день"
    },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-800 to-gray-900 py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            <span className="text-white">ПРЕИМУЩЕСТВА</span>
            <span className="block bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
              PREMIUM КЛАССА
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Эксклюзивный сервис для требовательных клиентов
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="card-bg rounded-3xl p-10 hover:scale-105 transition duration-300 hover:shadow-2xl hover:shadow-yellow-500/10 backdrop-blur-sm"
            >
              <div className="mb-8 inline-flex p-4 bg-gradient-to-br from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 rounded-2xl">
                {advantage.icon}
              </div>
              <h3 className="text-2xl font-black text-white mb-4">{advantage.title}</h3>
              <p className="text-gray-400 text-lg">{advantage.desc}</p>
            </div>
          ))}
        </div>
        
        {/* CTA блок */}
        <div className="mt-20 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 rounded-3xl p-12 text-center backdrop-blur-sm">
          <h3 className="text-3xl font-black text-white mb-6">
            НУЖНА КОНСУЛЬТАЦИЯ?
          </h3>
          <p className="text-gray-300 text-xl mb-8 max-w-2xl mx-auto">
            Наши эксперты помогут подобрать технику под ваши задачи и бюджет
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="btn-primary py-4 px-12 text-lg font-black">
              ЗАКАЗАТЬ ЗВОНОК
            </button>
            <button className="btn-secondary py-4 px-12 text-lg font-black">
              ЧАТ С ЭКСПЕРТОМ
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advantages;