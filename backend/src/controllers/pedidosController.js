const {
  emitPedidoActualizadoCliente,
  emitPedidoCreado,
  emitPedidoActualizadoAdmin,
} = require('../utils/socketEmit');
const pedidosService = require('../services/pedidosService');
const HttpError = require('../errors/HttpError');

function createPedidosController(io) {
  return {
    async create(req, res, next) {
      try {
        const pedidoId = await pedidosService.crearPedidoTransaccional(req.body ?? {});
        const pedido = await pedidosService.fetchPedidoCompleto(pedidoId);
        emitPedidoCreado(io, pedidoId, pedido);
        emitPedidoActualizadoCliente(io, pedido);
        res.status(201).json(pedido);
      } catch (e) {
        next(e);
      }
    },

    async list(req, res, next) {
      try {
        const rows = await pedidosService.listResumenPedidos(req.query.estado);
        res.json(rows);
      } catch (e) {
        next(e);
      }
    },

    async getById(req, res, next) {
      try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id < 1) {
          throw new HttpError(400, 'Id de pedido inválido');
        }
        const pedido = await pedidosService.fetchPedidoCompleto(id);
        if (!pedido) {
          res.status(404).json({ error: 'Pedido no encontrado' });
          return;
        }
        res.json(pedido);
      } catch (e) {
        next(e);
      }
    },

    async patchStatus(req, res, next) {
      try {
        const { estado } = req.body ?? {};
        const pedido = await pedidosService.actualizarEstadoPedido(req.params.id, estado);
        emitPedidoActualizadoCliente(io, pedido);
        emitPedidoActualizadoAdmin(io, pedido);
        res.json(pedido);
      } catch (e) {
        next(e);
      }
    },
  };
}

module.exports = { createPedidosController };
