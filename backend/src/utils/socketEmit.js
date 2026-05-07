function emitPedido(io, evento, payload) {
  if (!io) return;
  io.to('admin').emit(evento, payload);
  if (payload.pedido_id != null) {
    io.to(`pedido:${payload.pedido_id}`).emit(evento, payload);
  }
}

module.exports = { emitPedido };
