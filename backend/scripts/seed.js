/**
 * Datos base del restaurante y menú agrupados por categoría.
 * Requiere el esquema actual (`categorías` + `productos.categoria_id`).
 *
 * Ejecutar desde `backend/`:
 *   npm run seed
 */

require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });

const pool = require('../src/db');

/** Orden fijo para IDs estables en categorías (1 … 9). */
const CATEGORIAS = [
  'Hamburguesas',
  'Perros',
  'Arepas',
  'Patacones',
  'Salchipapas',
  'Pinchos',
  'Carnes',
  'Bebidas',
  'Adicionales',
];

const MENU_ITEMS = [
  {
    categoria: 'Hamburguesas',
    nombre: 'Hamburguesa sencilla',
    precio: 21000,
    descripcion: 'Pan, una carne, queso, vegetales frescos y salsa de la casa.',
  },
  {
    categoria: 'Hamburguesas',
    nombre: 'Hamburguesa doble',
    precio: 27000,
    descripcion: 'Doble carne, extra queso, vegetales frescos y salsas al gusto.',
  },
  {
    categoria: 'Perros',
    nombre: 'Perro sencillo',
    precio: 12000,
    descripcion: 'Pan, salchicha, papa chorreada y salsas al gusto.',
  },
  {
    categoria: 'Perros',
    nombre: 'Perro americano',
    precio: 15000,
    descripcion: 'Salchicha tipo americano, queso cheddar, papa chorreada y salsas.',
  },
  {
    categoria: 'Arepas',
    nombre: 'Arepa con quesillo',
    precio: 10000,
    descripcion: 'Arepa dorada recién preparada con quesillo fundido.',
  },
  {
    categoria: 'Patacones',
    nombre: 'Patacón mixto',
    precio: 24000,
    descripcion: 'Patacón relleno con carne, pollo y ensaladas de la casa.',
  },
  {
    categoria: 'Salchipapas',
    nombre: 'Salchipapa',
    precio: 16000,
    descripcion: 'Papas francesas artesanales y salchichas cortadas en trozos.',
  },
  {
    categoria: 'Pinchos',
    nombre: 'Pincho',
    precio: 16000,
    descripcion: 'Selección marinada cocida al punto con guarnición.',
  },
  {
    categoria: 'Carnes',
    nombre: 'Carne a la plancha',
    precio: 32000,
    descripcion: 'Corte jugoso acompañado con guarniciones y ensaladas.',
  },
  {
    categoria: 'Bebidas',
    nombre: 'Gaseosa 350 ml',
    precio: 4000,
    descripcion: 'Sabores disponibles.',
  },
  {
    categoria: 'Bebidas',
    nombre: 'Jugo natural',
    precio: 8000,
    descripcion: 'Selección jugos naturales disponibles.',
  },
  {
    categoria: 'Adicionales',
    nombre: 'Papas',
    precio: 9000,
    descripcion: 'Porción adicional de papas francesas.',
  },
  {
    categoria: 'Adicionales',
    nombre: 'Huevos',
    precio: 8000,
    descripcion: 'Huevos tipo adicional para completar combinaciones.',
  },
];

async function seed() {
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    for (let i = 0; i < CATEGORIAS.length; i += 1) {
      const id = i + 1;
      const nombre = CATEGORIAS[i];
      await conn.query(
        `INSERT INTO categorias (id, nombre) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE nombre = VALUES(nombre)`,
        [id, nombre],
      );
    }

    const mapCatToId = new Map(CATEGORIAS.map((n, idx) => [n, idx + 1]));

    for (const item of MENU_ITEMS) {
      const categoria_id = mapCatToId.get(item.categoria);
      if (!categoria_id) {
        throw new Error(`Categoría desconocida en seed: "${item.categoria}"`);
      }
      await conn.query(
        `INSERT INTO productos (nombre, descripcion, precio, categoria_id, disponible)
         VALUES (?, ?, ?, ?, TRUE)
         ON DUPLICATE KEY UPDATE
           descripcion = VALUES(descripcion),
           precio = VALUES(precio),
           disponible = VALUES(disponible)`,
        [item.nombre, item.descripcion, item.precio, categoria_id],
      );
    }

    await conn.commit();
    console.log(
      'Seed ejecutado correctamente:',
      MENU_ITEMS.length,
      'productos en',
      CATEGORIAS.length,
      'categorías.',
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
