const pool = require('../db');
const { resolveCategoriaId } = require('./categoriasService');

/**
 * @param {{ disponibles: boolean, categoriaRaw: unknown }} filtros
 */
async function listProductos(filtros) {
  const soloDisponibles = filtros.disponibles !== false;
  const tieneFiltroCategoria =
    filtros.categoriaRaw != null && String(filtros.categoriaRaw).trim() !== '';

  let categoriaIdResolved = null;
  if (tieneFiltroCategoria) {
    const existe = await resolveCategoriaId(filtros.categoriaRaw);
    if (existe == null) {
      const n = Number(filtros.categoriaRaw);
      if (!Number.isInteger(n) || n < 1) {
        return { tipo: 'categoria_invalida' };
      }
      return { tipo: 'categoria_no_existe', categoria_id: n };
    }
    categoriaIdResolved = existe;
  }

  let sql = `
    SELECT p.id,
           p.nombre,
           p.descripcion,
           p.precio,
           p.categoria_id,
           p.disponible,
           p.created_at,
           c.nombre AS categoria_nombre
    FROM productos p
    INNER JOIN categorias c ON c.id = p.categoria_id
  `;

  const params = [];
  const condiciones = [];

  if (soloDisponibles) {
    condiciones.push('p.disponible = TRUE');
  }

  if (tieneFiltroCategoria && categoriaIdResolved != null) {
    condiciones.push('p.categoria_id = ?');
    params.push(categoriaIdResolved);
  }

  if (condiciones.length > 0) {
    sql += ` WHERE ${condiciones.join(' AND ')}`;
  }

  sql += ' ORDER BY p.id ASC';

  const [rows] = await pool.query(sql, params);
  return { tipo: 'ok', rows };
}

async function getProductoById(id) {
  const pid = Number(id);
  if (!Number.isInteger(pid) || pid < 1) {
    return { tipo: 'invalid' };
  }
  const [rows] = await pool.query(
    `SELECT p.id,
            p.nombre,
            p.descripcion,
            p.precio,
            p.categoria_id,
            p.disponible,
            p.created_at,
            c.nombre AS categoria_nombre
     FROM productos p
     INNER JOIN categorias c ON c.id = p.categoria_id
     WHERE p.id = ?`,
    [pid],
  );
  if (rows.length === 0) {
    return { tipo: 'not_found' };
  }
  return { tipo: 'ok', producto: rows[0] };
}

module.exports = { listProductos, getProductoById };
