import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function ProductCard({ product, onAdd }) {
  const [addPulse, setAddPulse] = useState(false);

  const handleAdd = () => {
    setAddPulse(true);
    onAdd(product);
    window.setTimeout(() => setAddPulse(false), 420);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="group overflow-hidden rounded-[1.6rem] bg-white p-3 shadow-sm transition hover:shadow-xl hover:shadow-slate-900/10"
    >
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={product.imagen}
          alt={product.nombre}
          className="h-40 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-2 p-2 pt-3">
        <h3 className="line-clamp-1 text-base font-bold text-slate-900">{product.nombre}</h3>
        <p className="line-clamp-2 text-sm text-slate-500">{product.descripcion}</p>

        <div className="flex items-center justify-between pt-1">
          <p className="text-xl font-black text-slate-900">{copFormatter.format(product.precio)}</p>
          <motion.button
            type="button"
            onClick={handleAdd}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.88 }}
            animate={
              addPulse
                ? { scale: [1, 1.18, 1], boxShadow: ['0 0 0 0 rgba(16,185,129,0)', '0 0 0 12px rgba(16,185,129,0.2)', '0 0 0 0 rgba(16,185,129,0)'] }
                : {}
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="grid h-11 w-11 place-items-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-900/25 transition-colors hover:bg-emerald-500"
          >
            <motion.span animate={addPulse ? { rotate: [0, -12, 12, 0] } : {}} transition={{ duration: 0.42 }}>
              <Plus size={20} />
            </motion.span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

export default ProductCard;
