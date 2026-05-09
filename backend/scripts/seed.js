/**
 * Catálogo alineado con `frontend-cliente/src/components/Menu.jsx` (ids 1–14).
 * Borra pedidos/detalles/productos/categorías y vuelve a poblar para evitar IDs rotos.
 *
 * Desde `backend/`:
 *   npm run seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const pool = require('../src/db');

/** Misma estructura y orden que el menú estático del cliente (ids fijos 1–14). */
const MENU_ITEMS = [
  { id: 1, categoria_id: 1, nombre: 'Hamburguesa sencilla', precio: 21000, descripcion: 'Carne artesanal, queso cheddar, tomate y salsa de la casa.' },
  { id: 2, categoria_id: 1, nombre: 'Hamburguesa doble', precio: 27000, descripcion: 'Doble carne premium, bacon crujiente y cebolla caramelizada.' },
  { id: 3, categoria_id: 1, nombre: 'Hamburguesa mixta', precio: 28000, descripcion: 'Combinacion de res y pollo con queso fundido y pepinillos.' },
  { id: 4, categoria_id: 1, nombre: 'Hamburguesa tentacion', precio: 32000, descripcion: 'Triple queso, salsa especial y pan brioche tostado.' },
  { id: 5, categoria_id: 2, nombre: 'Perro sencillo', precio: 12000, descripcion: 'Salchicha premium, papitas crocantes y salsas tradicionales.' },
  { id: 6, categoria_id: 2, nombre: 'Perro americano', precio: 15000, descripcion: 'Salchicha jumbo con tocineta, cebolla crispy y queso.' },
  { id: 7, categoria_id: 2, nombre: 'Perro hawaiano', precio: 22000, descripcion: 'Toque tropical con pina asada, queso y salsa dulce.' },
  { id: 8, categoria_id: 3, nombre: 'Arepa con quesillo', precio: 10000, descripcion: 'Arepa dorada rellena con quesillo fresco y mantequilla.' },
  { id: 9, categoria_id: 3, nombre: 'Arepa mixta', precio: 15000, descripcion: 'Pollo y carne desmechada con maiz tierno y queso.' },
  { id: 10, categoria_id: 4, nombre: 'Gaseosa 350ml', precio: 4000, descripcion: 'Bebida fria para acompanar cualquier combo.' },
  { id: 11, categoria_id: 4, nombre: 'Jugo natural', precio: 8000, descripcion: 'Fruta de temporada licuada al momento.' },
  { id: 12, categoria_id: 4, nombre: 'Limonada', precio: 7000, descripcion: 'Limon fresco con hielo y toque de hierbabuena.' },
  { id: 13, categoria_id: 5, nombre: 'Papas', precio: 9000, descripcion: 'Papas francesas crujientes con sal marina.' },
  { id: 14, categoria_id: 5, nombre: 'Huevos', precio: 8000, descripcion: 'Adiciona huevo frito para personalizar tu pedido.' },
];

const CATEGORIAS = [
  { id: 1, nombre: 'Hamburguesas' },
  { id: 2, nombre: 'Perros' },
  { id: 3, nombre: 'Arepas' },
  { id: 4, nombre: 'Bebidas' },
  { id: 5, nombre: 'Adicionales' },
];

async function seed() {
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query('SET FOREIGN_KEY_CHECKS = 0');
    await conn.query('TRUNCATE TABLE detalle_pedido');
    await conn.query('TRUNCATE TABLE pedidos');
    await conn.query('TRUNCATE TABLE productos');
    await conn.query('TRUNCATE TABLE categorias');
    await conn.query('SET FOREIGN_KEY_CHECKS = 1');

    for (const c of CATEGORIAS) {
      await conn.query(
        `INSERT INTO categorias (id, nombre) VALUES (?, ?)`,
        [c.id, c.nombre],
      );
    }

    for (const item of MENU_ITEMS) {
      await conn.query(
        `INSERT INTO productos (id, nombre, descripcion, precio, categoria_id, disponible)
         VALUES (?, ?, ?, ?, ?, TRUE)`,
        [item.id, item.nombre, item.descripcion, item.precio, item.categoria_id],
      );
    }

    await conn.commit();
    console.log(
      'Seed ejecutado: categorías 1–5 y',
      MENU_ITEMS.length,
      'productos con ids 1–14 (alineados con Menu.jsx del cliente).',
    );
  } catch (err) {
    await conn.rollback();
    console.error('Error en seed:', err.message);
    process.exitCode = 1;
  } finally {
    conn.release();
    await pool.end();
  }
}

seed();
