const categoriasService = require('../services/categoriasService');

async function list(req, res, next) {
  try {
    const rows = await categoriasService.listCategorias();
    res.json(rows);
  } catch (e) {
    next(e);
  }
}

module.exports = { list };
