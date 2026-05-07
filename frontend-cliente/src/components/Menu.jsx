const menuData = [
  {
    categoria: 'Hamburguesas',
    productos: [
      { id: 1, nombre: 'Hamburguesa sencilla', precio: 21000 },
      { id: 2, nombre: 'Hamburguesa doble', precio: 27000 },
      { id: 3, nombre: 'Hamburguesa mixta', precio: 28000 },
      { id: 4, nombre: 'Hamburguesa tentación', precio: 32000 },
    ],
  },
  {
    categoria: 'Perros',
    productos: [
      { id: 5, nombre: 'Perro sencillo', precio: 12000 },
      { id: 6, nombre: 'Perro americano', precio: 15000 },
      { id: 7, nombre: 'Perro hawaiano', precio: 22000 },
    ],
  },
  {
    categoria: 'Arepas',
    productos: [
      { id: 8, nombre: 'Arepa con quesillo', precio: 10000 },
      { id: 9, nombre: 'Arepa mixta', precio: 15000 },
    ],
  },
  {
    categoria: 'Bebidas',
    productos: [
      { id: 10, nombre: 'Gaseosa 350ml', precio: 4000 },
      { id: 11, nombre: 'Jugo natural', precio: 8000 },
      { id: 12, nombre: 'Limonada', precio: 7000 },
    ],
  },
  {
    categoria: 'Adicionales',
    productos: [
      { id: 13, nombre: 'Papas', precio: 9000 },
      { id: 14, nombre: 'Huevos', precio: 8000 },
    ],
  },
];

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function formatPrecioCop(precio) {
  return copFormatter.format(Number(precio));
}

/**
 * Catálogo de menú con datos mock para prototipo visual.
 *
 * @param {{ sections?: typeof menuData, onAgregar?: (producto: { id: number, nombre: string, precio: number }) => void }} props
 *
 * Para conectar con API: pasar `sections` con la misma forma que `menuData` y opcionalmente `onAgregar`.
 */
function Menu({ sections = menuData, onAgregar }) {
  const handleAgregar = (producto) => {
    console.log('Producto (mock)', producto);
    onAgregar?.(producto);
  };

  return (
    <div className="space-y-10">
      {sections.map((bloque) => (
        <section key={bloque.categoria} className="scroll-mt-24">
          <header className="mb-4 flex items-end justify-between gap-3 border-b border-slate-200/80 pb-3">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{bloque.categoria}</h2>
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              {bloque.productos.length} opciones
            </span>
          </header>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {bloque.productos.map((producto) => (
              <article
                key={producto.id}
                className="group flex min-h-[140px] flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:border-emerald-200/80 hover:shadow-lg"
              >
                <div className="flex-1 space-y-1">
                  <h3 className="text-sm font-semibold leading-snug text-slate-900 sm:text-base">{producto.nombre}</h3>
                  <p className="text-sm font-bold text-emerald-700 sm:text-[0.9375rem]">
                    {formatPrecioCop(producto.precio)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAgregar(producto)}
                  className="mt-3 w-full rounded-xl bg-emerald-500 px-3 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition hover:bg-emerald-600 hover:shadow-lg active:scale-[0.98] sm:py-3"
                >
                  Agregar
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export { menuData };
export default Menu;
