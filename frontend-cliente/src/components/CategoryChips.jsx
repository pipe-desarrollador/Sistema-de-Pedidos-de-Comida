import { motion } from 'framer-motion';

const categories = [
  { id: 'Todos', label: 'Todos', emoji: '✨' },
  { id: 'Hamburguesas', label: 'Hamburguesas', emoji: '🍔' },
  { id: 'Perros', label: 'Perros', emoji: '🌭' },
  { id: 'Arepas', label: 'Arepas', emoji: '🫓' },
  { id: 'Bebidas', label: 'Bebidas', emoji: '🥤' },
  { id: 'Adicionales', label: 'Adicionales', emoji: '🍟' },
];

function CategoryChips({ activeCategory, onChangeCategory }) {
  return (
    <section className="space-y-3">
      <p className="text-sm font-semibold text-slate-500">Categorías</p>
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <motion.button
              whileTap={{ scale: 0.96 }}
              key={category.id}
              type="button"
              onClick={() => onChangeCategory(category.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                isActive
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/25'
                  : 'bg-white text-slate-600 shadow-sm hover:bg-slate-50'
              }`}
            >
              <span className="mr-1.5">{category.emoji}</span>
              {category.label}
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

export default CategoryChips;
