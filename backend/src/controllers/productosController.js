const productosService = require('../services/productosService');

async function list(req, res, next) {
  try {
    const soloDisponibles = req.query.disponibles !== 'false';
    const resultado = await productosService.listProductos({
      disponibles: soloDisponibles,
      categoriaRaw: req.query.categoria,
    });

    if (resultado.tipo === 'categoria_invalida') {
      res.status(400).json({ error: 'categoria inválida' });
      return;
    }

    if (resultado.tipo === 'categoria_no_existe') {
      res.status(404).json({ error: 'Categoría no encontrada' });
      return;
    }

    res.json(resultado.rows);
  } catch (e) {
    next(e);
  }
}

async function getById(req, res, next) {
  try {
    const resultado = await productosService.getProductoById(req.params.id);
    if (resultado.tipo === 'invalid') {
      res.status(400).json({ error: 'Id de producto inválido' });
      return;
    }
    if (resultado.tipo === 'not_found') {
      res.status(404).json({ error: 'Producto no encontrado' });
      return;
    }
    res.json(resultado.producto);
  } catch (e) {
    next(e);
  }
}

module.exports = { list, getById };
