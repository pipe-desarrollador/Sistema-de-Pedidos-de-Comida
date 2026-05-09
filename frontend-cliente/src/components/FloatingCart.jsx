import { AnimatePresence, motion } from 'framer-motion';
import { ChevronRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function AnimatedCount({ value }) {
  return (
    <span className="inline-flex overflow-visible tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          className="inline-block font-bold"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function FloatingCart() {
  const { itemCount, subtotal, openCart } = useCart();

  return (
    <AnimatePresence mode="sync">
      {itemCount > 0 && (
        <motion.div
          role="region"
          aria-label="Resumen del carrito"
          initial={{ y: 100, opacity: 0, scale: 0.92 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 88, opacity: 0, scale: 0.92 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="fixed bottom-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
        >
          <motion.button
            type="button"
            onClick={openCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="pointer-events-auto flex w-full max-w-lg items-center justify-between gap-3 rounded-[1.35rem] border border-white/40 bg-white/70 px-4 py-3.5 shadow-[0_12px_40px_-8px_rgba(15,23,42,0.35)] backdrop-blur-xl ring-1 ring-slate-900/[0.06] sm:px-5"
          >
            <span className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-slate-900 text-white shadow-lg shadow-slate-900/25">
                <ShoppingCart size={20} strokeWidth={2} />
                <motion.span
                  layout
                  className="absolute -right-1 -top-1 flex h-6 min-w-[1.35rem] items-center justify-center rounded-full bg-emerald-500 px-1.5 text-[11px] font-bold leading-none text-white shadow-md"
                >
                  <AnimatedCount value={itemCount} />
                </motion.span>
              </span>

              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-bold text-slate-900">
                  <span className="flex items-center gap-1">
                    Ver pedido
                    <ChevronRight size={16} className="text-emerald-600" strokeWidth={2.5} />
                  </span>
                  <span className="hidden text-slate-400 sm:inline">·</span>
                  <span className="text-slate-600">
                    {itemCount === 1 ? '1 producto' : `${itemCount} productos`}
                  </span>
                </span>
              </span>
            </span>

            <span className="shrink-0 text-base font-black tabular-nums tracking-tight text-slate-900">
              {copFormatter.format(subtotal)}
            </span>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default FloatingCart;
