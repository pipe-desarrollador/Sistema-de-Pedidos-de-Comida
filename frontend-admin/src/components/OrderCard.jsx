const STATUS_STYLES = {
  pendiente: {
    badge: 'bg-yellow-100 text-yellow-700',
    border: 'border-yellow-200',
  },
  preparando: {
    badge: 'bg-blue-100 text-blue-700',
    border: 'border-blue-200',
  },
  listo: {
    badge: 'bg-emerald-100 text-emerald-700',
    border: 'border-emerald-200',
  },
};

function formatCurrency(value) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

function formatDate(date) {
  return new Date(date).toLocaleString('es-CO');
}

function OrderCard({ order, isUpdating, onUpdateStatus }) {
  const styles = STATUS_STYLES[order.estado] ?? STATUS_STYLES.pendiente;
  const canPrepare = order.estado === 'pendiente';
  const canReady = order.estado === 'preparando';

  return (
    <article
      className={`rounded-2xl border bg-white p-6 shadow-panel transition hover:-translate-y-1 ${styles.border}`}
    >
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Pedido</p>
          <h3 className="text-2xl font-bold text-slate-900">#{order.id}</h3>
        </div>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${styles.badge}`}>
          {order.estado}
        </span>
      </header>

      <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <p>
          <span className="font-semibold text-slate-900">Total:</span> {formatCurrency(order.total)}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Fecha:</span> {formatDate(order.fecha)}
        </p>
      </div>

      <div className="mt-5">
        <h4 className="text-sm font-bold uppercase tracking-wide text-slate-500">Productos</h4>
        {order.items?.length ? (
          <ul className="mt-3 space-y-2">
            {order.items.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <p className="font-medium text-slate-800">{item.producto_nombre}</p>
                <p className="text-slate-600">x{item.cantidad}</p>
                <p className="font-semibold text-slate-900">{formatCurrency(item.subtotal)}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-slate-500">Sin productos cargados.</p>
        )}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onUpdateStatus(order.id, 'preparando')}
          disabled={!canPrepare || isUpdating}
          className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Preparar
        </button>
        <button
          type="button"
          onClick={() => onUpdateStatus(order.id, 'listo')}
          disabled={!canReady || isUpdating}
          className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Listo
        </button>
      </div>
    </article>
  );
}

export default OrderCard;
