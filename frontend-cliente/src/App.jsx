import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-toastify';
import Cart from './components/Cart';
import Menu from './components/Menu';
import Navbar from './components/Navbar';

const API_BASE_URL = 'http://localhost:3000/api';
const CART_STORAGE_KEY = 'pedido_qr_cart';

function App() {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.cantidad, 0),
    [cart],
  );
  const total = useMemo(
    () => cart.reduce((acc, item) => acc + Number(item.precio) * item.cantidad, 0),
    [cart],
  );

  const addToCart = (product) => {
    setCart((prev) => {
      const current = prev.find((item) => item.id === product.id);
      if (current) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, cantidad: item.cantidad + 1 } : item,
        );
      }
      return [...prev, { ...product, cantidad: 1 }];
    });
    toast.success(`${product.nombre} agregado al carrito`);
  };

  const increaseQuantity = (id) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item)),
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item))
        .filter((item) => item.cantidad > 0),
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const createOrder = async () => {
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

      const response = await fetch(`${API_BASE_URL}/pedidos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'No fue posible crear el pedido.');
      }

      setOrderConfirmation({
        id: data.id,
        message: 'Pedido creado correctamente. Te notificaremos su estado en breve.',
      });
      setCart([]);
      localStorage.removeItem(CART_STORAGE_KEY);
      toast.success(`Pedido #${data.id} creado con exito`);
    } catch (error) {
      toast.error(error.message || 'Error al enviar el pedido');
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-slate-100 to-slate-100">
      <Navbar cartCount={cartCount} />
      <main className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[1fr_360px]">
        <section className="space-y-5">
          <div className="rounded-2xl bg-white p-6 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-wide text-brand">Delivery express</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Elige tus productos favoritos</h2>
            <p className="mt-2 text-sm text-slate-600">
              Haz tu pedido en segundos desde el codigo QR de tu mesa.
            </p>
          </div>
          <Menu onAgregar={addToCart} />
        </section>

        <div className="space-y-4">
          <Cart
            cart={cart}
            onIncrease={increaseQuantity}
            onDecrease={decreaseQuantity}
            onRemove={removeItem}
            total={total}
            onCheckout={createOrder}
            checkoutLoading={checkoutLoading}
          />

          {orderConfirmation && (
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-soft">
              <h3 className="text-lg font-bold text-emerald-700">Pedido #{orderConfirmation.id}</h3>
              <p className="mt-1 text-sm text-emerald-700">{orderConfirmation.message}</p>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
