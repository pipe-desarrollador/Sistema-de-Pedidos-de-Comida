import { motion } from 'framer-motion';

const heroImage =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=80';

function HeroSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[2rem] shadow-xl shadow-slate-900/15"
    >
      <img
        src={heroImage}
        alt="Hamburguesa gourmet"
        className="h-[260px] w-full object-cover sm:h-[300px]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/55 to-slate-800/25" />

      <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">Delivery premium</p>
        <h2 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl">Pide tu comida favorita</h2>
        <p className="max-w-lg text-sm text-slate-200 sm:text-base">
          Menú fresco, entrega rápida y una experiencia moderna desde tu mesa.
        </p>
        <a
          href="#menu"
          className="mt-2 inline-flex w-fit rounded-2xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600"
        >
          Ordenar ahora
        </a>
      </div>
    </motion.section>
  );
}

export default HeroSection;
