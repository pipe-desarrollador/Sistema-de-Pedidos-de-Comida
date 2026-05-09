import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem';

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

function CartSidebar() {
  const isDesktop = useIsDesktop();
  const {
    cart,
    isCartOpen,
    closeCart,
    subtotal,
    deliveryFee,
    orderTotal,
    checkoutLoading,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    createOrder,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) {
      return undefined;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isCartOpen]);

  const sheetVariants = isDesktop
    ? {
        initial: { x: '100%' },
        animate: { x: 0 },
        exit: { x: '100%' },
      }
    : {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
      };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.button
            type="button"
            aria-label="Cerrar carrito"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            className="fixed inset-0 z-[60] bg-slate-900/50 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={sheetVariants.initial}
            animate={sheetVariants.animate}
            exit={sheetVariants.exit}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className={`fixed z-[70] flex max-h-[100dvh] flex-col overflow-hidden bg-white shadow-2xl shadow-slate-900/20 ${
              isDesktop
                ? 'bottom-0 right-0 top-0 w-full max-w-md rounded-l-[2rem] border-l border-slate-100'
                : 'bottom-0 left-0 right-0 max-h-[92vh] rounded-t-[2rem]'
            }`}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur-md">
              <div>
                <h2 id="cart-title" className="text-lg font-bold text-slate-900">
                  Tu pedido
                </h2>
                <p className="text-xs text-slate-500">Revisa los detalles y confirma</p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={closeCart}
                className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-slate-600 transition hover:bg-slate-200"
                aria-label="Cerrar"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              {cart.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 px-4 py-10 text-center text-sm text-slate-500">
                  Aún no agregas productos. Explora el menú y arma tu pedido.
                </p>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence initial={false} mode="popLayout">
                    {cart.map((item, index) => (
                      <CartItem
                        key={item.id}
                        item={item}
                        index={index}
                        onIncrease={increaseQuantity}
                        onDecrease={decreaseQuantity}
                        onRemove={removeItem}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            <div className="shrink-0 space-y-4 border-t border-slate-100 bg-gradient-to-b from-white to-slate-50/90 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-semibold tabular-nums text-slate-900">{copFormatter.format(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Domicilio</span>
                  <span className="font-semibold tabular-nums text-slate-900">
                    {cart.length > 0 ? copFormatter.format(deliveryFee) : copFormatter.format(0)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-200/80 pt-3 text-base font-black text-slate-900">
                  <span>Total</span>
                  <span className="tabular-nums">{copFormatter.format(orderTotal)}</span>
                </div>
              </div>

              <motion.button
                type="button"
                disabled={cart.length === 0 || checkoutLoading}
                onClick={createOrder}
                whileHover={cart.length > 0 && !checkoutLoading ? { scale: 1.01 } : undefined}
                whileTap={cart.length > 0 && !checkoutLoading ? { scale: 0.99 } : undefined}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 py-4 text-base font-bold text-white shadow-lg shadow-emerald-600/30 transition disabled:cursor-not-allowed disabled:opacity-50"
              >
                {checkoutLoading ? (
                  'Procesando...'
                ) : (
                  <>
                    <span aria-hidden>✅</span>
                    Realizar pedido
                  </>
                )}
              </motion.button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export default CartSidebar;
