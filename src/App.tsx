import { useState } from 'react';
import { StoreProvider } from './store';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CartPage } from './pages/CartPage';
import type { Product } from './store/types';

const initialProducts: Product[] = [
  { id: "h1", title: "Худи с принтом", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
  { id: "h2", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "h3", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "h4", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "h5", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "h6", title: "Худи с принтом", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "s1", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
  { id: "s2", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
  { id: "s3", title: "Широкие шорты", price: "999 ₽", oldPrice: "1199 ₽", image: '/placeholder.png' },
  { id: "s4", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "s5", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
  { id: "s6", title: "Широкие шорты", price: "1199 ₽", oldPrice: null, image: '/placeholder.png' },
];

export const App = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'cart'>('home');

  return (
    <StoreProvider initialState={{ products: initialProducts }}>
      <Header onNavigate={setCurrentPage} />
      
      <main className="main-content">
        <div className="container">
          {currentPage === 'home' ? <HomePage /> : <CartPage />}
        </div>
      </main>

      <Footer currentPage={currentPage} onNavigate={setCurrentPage} />
    </StoreProvider>
  );
};