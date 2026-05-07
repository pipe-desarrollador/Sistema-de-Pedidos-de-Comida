const pool = require('../db');

/**
 * Lista menú agrupado por categoría para el frontend público.
 * Solo productos disponibles; incluye categorías sin productos con array vacío.
 * @returns {Promise<Array<{ categoria: string, productos: Array<{ id: number, nombre: string, precio: number }> }>>}
 */
async function getMenuAgrupado() {
  const [categorias] = await pool.query(`
    SELECT id, nombre
    FROM categorias
    ORDER BY id ASC
  `);

  const [productRows] = await pool.query(`
    SELECT id, nombre, precio, categoria_id
    FROM productos
    WHERE disponible = TRUE
    ORDER BY id ASC
  `);

  const porCategoria = new Map();
  for (const c of categorias) {
    porCategoria.set(c.id, []);
  }
  for (const p of productRows) {
    const list = porCategoria.get(p.categoria_id);
    if (list != null) {
      list.push({
        id: p.id,
        nombre: p.nombre,
        precio: Number(p.precio),
      });
    }
  }

  return categorias.map((c) => ({
    categoria: c.nombre,
    productos: porCategoria.get(c.id) ?? [],
  }));
}

module.exports = { getMenuAgrupado };
