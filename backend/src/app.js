const express = require('express');
const cors = require('cors');
const HttpError = require('./errors/HttpError');
const categoriasRouter = require('./routes/categorias');
const menuRouter = require('./routes/menu');
const productosRouter = require('./routes/productos');
const createPedidosRouter = require('./routes/pedidos');

module.exports = function createApp(io) {
  const app = express();

  const corsOrigin =
    process.env.CORS_ORIGIN && process.env.CORS_ORIGIN.trim() !== ''
      ? process.env.CORS_ORIGIN.split(',').map((s) => s.trim())
      : true;

  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    }),
  );
  app.use(express.json());

  app.get('/api/health', (req, res) => {
    res.json({ ok: true });
  });

  app.use('/api/categorias', categoriasRouter);
  app.use('/api/menu', menuRouter);
  app.use('/api/productos', productosRouter);
  app.use('/api/pedidos', createPedidosRouter(io));

  app.use((err, req, res, next) => {
    console.error(err);
    if (err instanceof HttpError) {
      res.status(err.statusCode).json({ error: err.message });
      return;
    }
    const status = err.statusCode || err.status || 500;
    const message = status >= 500 ? 'Error interno del servidor' : err.message || 'Error';
    res.status(status).json({ error: message });
  });

  return app;
};
