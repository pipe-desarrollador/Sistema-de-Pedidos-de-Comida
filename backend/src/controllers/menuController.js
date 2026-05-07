const menuService = require('../services/menuService');

async function getMenu(req, res, next) {
  try {
    const agrupado = await menuService.getMenuAgrupado();
    res.json(agrupado);
  } catch (e) {
    next(e);
  }
}

module.exports = { getMenu };
