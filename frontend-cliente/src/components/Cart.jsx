function Cart({ cart, onIncrease, onDecrease, onRemove, total, onCheckout, checkoutLoading }) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
      <h2 className="text-lg font-bold text-slate-900">Tu carrito</h2>
      {cart.length === 0 ? (
        <p className="mt-4 text-sm text-slate-500">Agrega productos para crear tu pedido.</p>
      ) : (
        <div className="mt-4 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-slate-900">{item.nombre}</p>
                  <p className="text-xs text-slate-600">${Number(item.precio).toFixed(2)} c/u</p>
                </div>
                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="text-xs font-semibold text-red-500 transition hover:text-red-700"
                >
                  Eliminar
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onDecrease(item.id)}
                    className="h-8 w-8 rounded-full border border-slate-300 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="min-w-6 text-center text-sm font-semibold">{item.cantidad}</span>
                  <button
                    type="button"
                    onClick={() => onIncrease(item.id)}
                    className="h-8 w-8 rounded-full border border-slate-300 text-lg font-semibold text-slate-700 transition hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
                <p className="font-semibold text-slate-900">
                  ${(Number(item.precio) * item.cantidad).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 border-t border-slate-200 pt-4">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-slate-600">Total</p>
          <p className="text-xl font-bold text-slate-900">${total.toFixed(2)}</p>
        </div>
        <button
          type="button"
          disabled={cart.length === 0 || checkoutLoading}
          onClick={onCheckout}
          className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {checkoutLoading ? 'Procesando...' : 'Realizar pedido'}
        </button>
      </div>
    </aside>
  );
}

export default Cart;
