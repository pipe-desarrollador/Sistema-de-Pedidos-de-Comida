const express = require('express');
const asyncHandler = require('../asyncHandler');
const { createPedidosController } = require('../controllers/pedidosController');

module.exports = function createPedidosRouter(io) {
  const router = express.Router();
  const c = createPedidosController(io);

  router.post('/', asyncHandler(c.create));
  router.get('/', asyncHandler(c.list));
  router.get('/:id', asyncHandler(c.getById));
  router.patch('/:id', asyncHandler(c.patchStatus));
  router.put('/:id', asyncHandler(c.patchStatus));

  return router;
};
