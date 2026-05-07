const pool = require('../db');
const HttpError = require('../errors/HttpError');
const { ESTADOS, METODOS_PAGO } = require('../constants/orderConstants');

function parsePedidoLines(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new HttpError(400, 'Debe enviar items: [{ producto_id, cantidad }, ...]');
  }

  const lineas = [];
  for (const raw of items) {
    const productoId = Number(raw.producto_id);
    const cantidad = Number(raw.cantidad);
    if (!Number.isInteger(productoId) || productoId < 1) {
      throw new HttpError(400, 'producto_id inválido en items');
    }
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      throw new HttpError(400, 'cantidad debe ser un entero >= 1');
    }
    lineas.push({ producto_id: productoId, cantidad });
  }
  return lineas;
}

async function obtenerProductosPorIds(idsUnicos) {
  const [productos] = await pool.query(
    `SELECT id, precio, disponible FROM productos WHERE id IN (${idsUnicos.map(() => '?').join(',')})`,
    idsUnicos,
  );

  const precioPorId = new Map(productos.map((p) => [p.id, p]));

  if (productos.length !== idsUnicos.length) {
    throw new HttpError(400, 'Uno o más productos no existen');
  }

  for (const p of productos) {
    if (!p.disponible || p.disponible === 0) {
      throw new HttpError(400, `El producto ${p.id} no está disponible`);
    }
  }

  return precioPorId;
}

function calcularDetalles(lineas, precioPorId) {
  let total = 0;
  const detalles = [];

  for (const l of lineas) {
    const precio = Number(precioPorId.get(l.producto_id).precio);
    const subtotal = precio * l.cantidad;
    total += subtotal;
    detalles.push({ ...l, subtotal });
  }

  return { total, detalles };
}

/**
 * Precios y disponibilidad se leen desde la base de datos; subtotal/total aquí calculados en servidor.
 *
 * @param {{ items: any[], metodo_pago?: string }} body
 * @returns {Promise<number>} id pedido insertado
 */
async function crearPedidoTransaccional(body) {
  const { items } = body;
  const metodo =
    body.metodo_pago != null && METODOS_PAGO.includes(body.metodo_pago) ? body.metodo_pago : 'efectivo';

  const lineas = parsePedidoLines(items);
  const ids = [...new Set(lineas.map((l) => l.producto_id))];
  const precioPorId = await obtenerProductosPorIds(ids);
  const { total, detalles } = calcularDetalles(lineas, precioPorId);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [ins] = await conn.query('INSERT INTO pedidos (total, metodo_pago) VALUES (?, ?)', [
      total,
      metodo,
    ]);
    const pedidoId = ins.insertId;

    for (const d of detalles) {
      await conn.query(
        'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, subtotal) VALUES (?, ?, ?, ?)',
        [pedidoId, d.producto_id, d.cantidad, d.subtotal],
      );
    }

    await conn.commit();
    return pedidoId;
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
  }
}

async function fetchPedidoCompleto(pedidoId) {
  const [cab] = await pool.query(`SELECT id, estado, total, metodo_pago, fecha FROM pedidos WHERE id = ?`, [
    pedidoId,
  ]);
  if (cab.length === 0) return null;
  const pedido = cab[0];

  const [items] = await pool.query(
    `SELECT dp.id, dp.producto_id, dp.cantidad, dp.subtotal,
            p.nombre AS producto_nombre, p.precio AS producto_precio_actual
     FROM detalle_pedido dp
     INNER JOIN productos p ON p.id = dp.producto_id
     WHERE dp.pedido_id = ?
     ORDER BY dp.id ASC`,
    [pedidoId],
  );

  return { ...pedido, items };
}

async function listResumenPedidos(estado) {
  let sql = `
    SELECT id, estado, total, metodo_pago, fecha
    FROM pedidos
  `;
  const params = [];

  if (estado != null && estado !== '') {
    if (!ESTADOS.includes(estado)) {
      throw new HttpError(400, `estado debe ser uno de: ${ESTADOS.join(', ')}`);
    }
    sql += ' WHERE estado = ?';
    params.push(estado);
  }

  sql += ' ORDER BY fecha DESC';
  const [rows] = await pool.query(sql, params);
  return rows;
}

async function actualizarEstadoPedido(idRaw, estadoRaw) {
  const id = Number(idRaw);
  if (!Number.isInteger(id) || id < 1) {
    throw new HttpError(400, 'Id de pedido inválido');
  }
  const estado = estadoRaw;
  if (estado == null || !ESTADOS.includes(estado)) {
    throw new HttpError(400, `estado requerido; valores: ${ESTADOS.join(', ')}`);
  }

  const [r] = await pool.query('UPDATE pedidos SET estado = ? WHERE id = ?', [estado, id]);
  if (r.affectedRows === 0) {
    throw new HttpError(404, 'Pedido no encontrado');
  }

  return fetchPedidoCompleto(id);
}

module.exports = {
  crearPedidoTransaccional,
  fetchPedidoCompleto,
  listResumenPedidos,
  actualizarEstadoPedido,
};
