import { motion, AnimatePresence } from 'framer-motion';
import { Radio, ShoppingBag } from 'lucide-react';
import { useOrderStatus } from '../context/OrderStatusContext';

const ESTILOS = {
  pendiente: {
    label: 'Pendiente',
    bar: 'from-amber-400 to-amber-500',
    bg: 'bg-amber-50 border-amber-200',
    text: 'text-amber-900',
    dot: 'bg-amber-500',
  },
  preparando: {
    label: 'En preparación',
    bar: 'from-sky-500 to-blue-600',
    bg: 'bg-sky-50 border-sky-200',
    text: 'text-sky-950',
    dot: 'bg-blue-500',
  },
  listo: {
    label: 'Listo para recoger',
    bar: 'from-emerald-400 to-teal-500',
    bg: 'bg-emerald-50 border-emerald-200',
    text: 'text-emerald-900',
    dot: 'bg-emerald-500',
  },
};

function OrderStatusBanner() {
  const { trackedOrderId, estado, socketConnected } = useOrderStatus();

  if (!trackedOrderId || !estado) {
    return null;
  }

  const est = ESTILOS[estado] ?? ESTILOS.pendiente;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative overflow-hidden rounded-3xl border-2 shadow-lg shadow-slate-900/5 ${est.bg}`}
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${est.bar}`} />

      <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/90 shadow-inner">
            <ShoppingBag className={est.text} size={22} />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Tu pedido activo</p>
            <div className="mt-0.5 flex flex-wrap items-baseline gap-2">
              <motion.h2
                key={estado}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-xl font-black ${est.text}`}
              >
                #{trackedOrderId}
              </motion.h2>
              <AnimatePresence mode="wait">
                <motion.span
                  key={estado}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-slate-800 shadow-sm"
                >
                  <span className={`h-2 w-2 animate-pulse rounded-full ${est.dot}`} />
                  {est.label}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-white/80 px-3 py-2 text-xs font-semibold text-slate-600 shadow-inner">
          <Radio
            size={16}
            className={socketConnected ? 'text-emerald-500' : 'text-slate-400'}
          />
          <span>{socketConnected ? 'En vivo' : 'Reconectando…'}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default OrderStatusBanner;
