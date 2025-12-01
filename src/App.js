import React, { useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Products from './components/Products';
import Advantages from './components/Advantages';
import Footer from './components/Footer';
import './App.css';
import './input.css'

function App() {
  const categoriesRef = useRef(null);
  const productsRef = useRef(null);
  const advantagesRef = useRef(null);

  const scrollTo = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        scrollToCategories={() => scrollTo(categoriesRef)}
        scrollToProducts={() => scrollTo(productsRef)}
        scrollToAdvantages={() => scrollTo(advantagesRef)}
      />
      <Hero />
      <div ref={categoriesRef}>
        <Categories scrollToProducts={() => scrollTo(productsRef)} />
      </div>
      <div ref={productsRef}>
        <Products />
      </div>
      <div ref={advantagesRef}>
        <Advantages />
      </div>
      <Footer />
    </div>
  );
}

export default App;