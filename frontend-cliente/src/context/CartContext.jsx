import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import { getApiBaseUrl } from '../config';
import { useOrderStatus } from './OrderStatusContext';

const CartContext = createContext(null);
const CART_STORAGE_KEY = 'pedido_qr_cart';
const DELIVERY_FEE_MOCK = 5000;

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { trackNewOrder } = useOrderStatus();
  const [cart, setCart] = useState(loadCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const itemCount = useMemo(() => cart.reduce((acc, item) => acc + item.cantidad, 0), [cart]);

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + Number(item.precio) * item.cantidad, 0),
    [cart],
  );

  const deliveryFee = cart.length > 0 ? DELIVERY_FEE_MOCK : 0;
  const orderTotal = subtotal + deliveryFee;

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const current = prev.find((item) => item.id === product.id);
      if (current) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        );
      }
      return [...prev, { ...product, cantidad: 1 }];
    });
    toast.success('Producto agregado al carrito');
  }, []);

  const increaseQuantity = useCallback((id) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item)),
    );
  }, []);

  const decreaseQuantity = useCallback((id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0),
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  }, []);

  const createOrder = useCallback(async () => {
    if (cart.length === 0 || checkoutLoading) {
      return;
    }
    setCheckoutLoading(true);
    try {
      const payload = {
        metodo_pago: 'efectivo',
        items: cart.map((item) => ({
          producto_id: item.id,
          cantidad: item.cantidad,
        })),
      };

      const response = await fetch(`${getApiBaseUrl()}/pedidos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'No fue posible crear el pedido.');
      }

      trackNewOrder(data.id);
      setOrderConfirmation({
        id: data.id,
        message: 'Pedido creado correctamente. Te notificaremos su estado en breve.',
      });
      clearCart();
      setIsCartOpen(false);
      toast.success(`Pedido #${data.id} creado con éxito`);
    } catch (error) {
      toast.error(error.message || 'Error al enviar el pedido');
    } finally {
      setCheckoutLoading(false);
    }
  }, [cart, checkoutLoading, clearCart, trackNewOrder]);

  const value = useMemo(
    () => ({
      cart,
      itemCount,
      subtotal,
      deliveryFee,
      orderTotal,
      isCartOpen,
      checkoutLoading,
      orderConfirmation,
      setOrderConfirmation,
      openCart,
      closeCart,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      createOrder,
    }),
    [
      cart,
      itemCount,
      subtotal,
      deliveryFee,
      orderTotal,
      isCartOpen,
      checkoutLoading,
      orderConfirmation,
      openCart,
      closeCart,
      addToCart,
      increaseQuantity,
      decreaseQuantity,
      removeItem,
      createOrder,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/** Hook consumido fuera de este archivo; patrón estándar con contexto React. */
// eslint-disable-next-line react-refresh/only-export-components -- useCart debe exportarse junto al provider
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return ctx;
}
