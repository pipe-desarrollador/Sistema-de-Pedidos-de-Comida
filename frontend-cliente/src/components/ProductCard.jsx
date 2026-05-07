function ProductCard({ product, onAdd }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-slate-900">{product.nombre}</h3>
        <p className="text-sm text-slate-600">{product.descripcion}</p>
      </div>
      <div className="mt-5 flex items-center justify-between">
        <p className="text-lg font-bold text-slate-900">${Number(product.precio).toFixed(2)}</p>
        <button
          type="button"
          onClick={() => onAdd(product)}
          className="rounded-xl bg-gradient-to-r from-brand to-accent px-4 py-2 text-sm font-semibold text-white transition hover:scale-105 active:scale-95"
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
