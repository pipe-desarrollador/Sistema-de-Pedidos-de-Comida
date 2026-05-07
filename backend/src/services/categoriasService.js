const pool = require('../db');

async function listCategorias() {
  const [rows] = await pool.query(`
    SELECT id, nombre
    FROM categorias
    ORDER BY id ASC
  `);
  return rows;
}

/**
 * @param {unknown} rawId
 * @returns {Promise<number|null>} id si existe categoría
 */
async function resolveCategoriaId(rawId) {
  const cid =
    typeof rawId === 'string' && rawId.trim() !== '' ? Number(rawId) : typeof rawId === 'number'
      ? rawId
      : NaN;

  if (!Number.isInteger(cid) || cid < 1) {
    return null;
  }

  const [rows] = await pool.query('SELECT id FROM categorias WHERE id = ? LIMIT 1', [cid]);
  return rows.length > 0 ? cid : null;
}

module.exports = { listCategorias, resolveCategoriaId };
