import { useState } from 'react';
import { motion } from 'framer-motion';
import Menu from './components/Menu';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CategoryChips from './components/CategoryChips';
import CartSidebar from './components/CartSidebar';
import FloatingCart from './components/FloatingCart';
import OrderStatusBanner from './components/OrderStatusBanner';
import { useCart } from './context/CartContext';

function App() {
  const { orderConfirmation } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');

  return (
    <div className="min-h-screen bg-[#f5f7fb] pb-28 text-slate-900">
      <Navbar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-8 pt-4 sm:space-y-8">
        <HeroSection />
        <CategoryChips activeCategory={activeCategory} onChangeCategory={setActiveCategory} />
        <OrderStatusBanner />
        <Menu searchTerm={searchTerm} activeCategory={activeCategory} />

        {orderConfirmation && (
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm"
          >
            <h3 className="text-lg font-bold text-emerald-700">Pedido #{orderConfirmation.id}</h3>
            <p className="mt-1 text-sm text-emerald-700">{orderConfirmation.message}</p>
          </motion.section>
        )}
      </main>

      <FloatingCart />
      <CartSidebar />
    </div>
  );
}

export default App;
