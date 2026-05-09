import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ToastContainer } from 'react-toastify';
import App from './App.jsx';
import { CartProvider } from './context/CartContext';
import { OrderStatusProvider } from './context/OrderStatusContext';
import './index.css';
import 'react-toastify/dist/ReactToastify.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OrderStatusProvider>
      <CartProvider>
        <App />
        <ToastContainer position="bottom-center" autoClose={2800} theme="colored" />
      </CartProvider>
    </OrderStatusProvider>
  </StrictMode>,
);
