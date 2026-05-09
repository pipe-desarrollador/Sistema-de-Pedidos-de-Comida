import { motion } from 'framer-motion';
import { Minus, Plus, Trash2 } from 'lucide-react';

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function CartItem({ item, index, onIncrease, onDecrease, onRemove }) {
  const lineTotal = Number(item.precio) * item.cantidad;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
      transition={{ delay: index * 0.04 }}
      className="flex gap-3 rounded-2xl border border-slate-100/80 bg-white/60 p-3 shadow-sm backdrop-blur-sm"
    >
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
        <img src={item.imagen} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">{item.nombre}</h3>
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => onRemove(item.id)}
            className="shrink-0 rounded-xl p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-500"
            aria-label="Eliminar producto"
          >
            <Trash2 size={16} strokeWidth={2} />
          </motion.button>
        </div>

        <p className="mt-0.5 text-xs text-slate-500">{copFormatter.format(item.precio)} c/u</p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onDecrease(item.id)}
              className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
              aria-label="Menos"
            >
              <Minus size={16} />
            </motion.button>
            <span className="min-w-[1.5rem] text-center text-sm font-bold tabular-nums text-slate-900">
              {item.cantidad}
            </span>
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={() => onIncrease(item.id)}
              className="grid h-9 w-9 place-items-center rounded-full border border-slate-900 bg-slate-900 text-white shadow-md transition hover:bg-slate-800"
              aria-label="Más"
            >
              <Plus size={16} />
            </motion.button>
          </div>
          <p className="text-sm font-bold tabular-nums text-slate-900">{copFormatter.format(lineTotal)}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default CartItem;
