function Navbar({ cartCount }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand">Pedido QR</p>
          <h1 className="text-xl font-bold text-slate-900">Menu digital</h1>
        </div>
        <div className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
          Carrito: {cartCount}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
