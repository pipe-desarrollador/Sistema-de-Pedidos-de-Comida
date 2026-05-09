/**
 * Salas cliente: pedido_{id} — contrato con socket.io-client (join_pedido).
 */

function roomPedido(pedidoId) {
  return `pedido_${Number(pedidoId)}`;
}

function mensajeParaEstado(estado) {
  switch (estado) {
    case 'preparando':
      return 'Tu pedido está en preparación';
    case 'listo':
      return 'Tu pedido está listo';
    case 'pendiente':
    default:
      return 'Tu pedido fue recibido';
  }
}

function emitPedidoActualizadoCliente(io, pedido) {
  if (!io || pedido?.id == null) return;
  const pedidoId = pedido.id;
  const estado = pedido.estado;
  io.to(roomPedido(pedidoId)).emit('pedido_actualizado', {
    pedidoId,
    estado,
    mensaje: mensajeParaEstado(estado),
  });
}

function emitAdmin(io, evento, payload) {
  if (!io) return;
  io.to('admin').emit(evento, payload);
}

/**
 * Notifica al panel admin; opcional broadcast a la sala del pedido (p. ej. tras crear).
 */
function emitPedidoCreado(io, pedidoId, pedido) {
  emitAdmin(io, 'admin_pedido_creado', { pedido_id: pedidoId, pedido });
}

function emitPedidoActualizadoAdmin(io, pedido) {
  emitAdmin(io, 'admin_pedido_actualizado', { pedido });
}

module.exports = {
  roomPedido,
  mensajeParaEstado,
  emitPedidoActualizadoCliente,
  emitPedidoCreado,
  emitPedidoActualizadoAdmin,
};
