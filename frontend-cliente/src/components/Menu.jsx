import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';
import ProductSkeleton from './ProductSkeleton';

const menuData = [
  {
    categoria: 'Hamburguesas',
    productos: [
      {
        id: 1,
        nombre: 'Hamburguesa sencilla',
        descripcion: 'Carne artesanal, queso cheddar, tomate y salsa de la casa.',
        precio: 21000,
        imagen:
          'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 2,
        nombre: 'Hamburguesa doble',
        descripcion: 'Doble carne premium, bacon crujiente y cebolla caramelizada.',
        precio: 27000,
        imagen:
          'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 3,
        nombre: 'Hamburguesa mixta',
        descripcion: 'Combinacion de res y pollo con queso fundido y pepinillos.',
        precio: 28000,
        imagen:
          'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 4,
        nombre: 'Hamburguesa tentacion',
        descripcion: 'Triple queso, salsa especial y pan brioche tostado.',
        precio: 32000,
        imagen:
          'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1000&q=80',
      },
    ],
  },
  {
    categoria: 'Perros',
    productos: [
      {
        id: 5,
        nombre: 'Perro sencillo',
        descripcion: 'Salchicha premium, papitas crocantes y salsas tradicionales.',
        precio: 12000,
        imagen:
          'https://img.freepik.com/foto-gratis/perro-caliente-clasico-ketchup-salsa-mostaza-mesa-madera-blanca_123827-29708.jpg',
      },
      {
        id: 6,
        nombre: 'Perro americano',
        descripcion: 'Salchicha jumbo con tocineta, cebolla crispy y queso.',
        precio: 15000,
        imagen:
          'https://images.unsplash.com/photo-1619740455993-9e612b1af08a?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 7,
        nombre: 'Perro hawaiano',
        descripcion: 'Toque tropical con pina asada, queso y salsa dulce.',
        precio: 22000,
        imagen:
          'https://editorialtelevisa.brightspotcdn.com/wp-content/uploads/2019/04/hot-dog-hawaiano.png',
      },
    ],
  },
  {
    categoria: 'Arepas',
    productos: [
      {
        id: 8,
        nombre: 'Arepa con quesillo',
        descripcion: 'Arepa dorada rellena con quesillo fresco y mantequilla.',
        precio: 10000,
        imagen:
          'https://img.freepik.com/fotos-premium/arepa-queso-amarillo-sobre-tabla-madera-arepa-catira_214787-162.jpg',
      },
      {
        id: 9,
        nombre: 'Arepa mixta',
        descripcion: 'Pollo y carne desmechada con maiz tierno y queso.',
        precio: 15000,
        imagen:
          'https://polloslariviera.com/wp-content/uploads/2022/10/arepa-mixta.jpg',
      },
    ],
  },
  {
    categoria: 'Bebidas',
    productos: [
      {
        id: 10,
        nombre: 'Gaseosa 350ml',
        descripcion: 'Bebida fria para acompanar cualquier combo.',
        precio: 4000,
        imagen:
          'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 11,
        nombre: 'Jugo natural',
        descripcion: 'Fruta de temporada licuada al momento.',
        precio: 8000,
        imagen:
          'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 12,
        nombre: 'Limonada',
        descripcion: 'Limon fresco con hielo y toque de hierbabuena.',
        precio: 7000,
        imagen:
          'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=1000&q=80',
      },
    ],
  },
  {
    categoria: 'Adicionales',
    productos: [
      {
        id: 13,
        nombre: 'Papas',
        descripcion: 'Papas francesas crujientes con sal marina.',
        precio: 9000,
        imagen:
          'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=80',
      },
      {
        id: 14,
        nombre: 'Huevos',
        descripcion: 'Adiciona huevo frito para personalizar tu pedido.',
        precio: 8000,
        imagen:
          'https://images.unsplash.com/photo-1491524062933-cb0289261700?auto=format&fit=crop&w=1000&q=80',
      },
    ],
  },
];

function Menu({ sections = menuData, searchTerm = '', activeCategory = 'Todos' }) {
  const { addToCart } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const products = useMemo(() => {
    const normalizedTerm = searchTerm.trim().toLowerCase();
    const allProducts = sections.flatMap((section) =>
      section.productos.map((producto) => ({
        ...producto,
        categoria: section.categoria,
      })),
    );

    return allProducts.filter((producto) => {
      const matchesCategory = activeCategory === 'Todos' || producto.categoria === activeCategory;
      const matchesSearch =
        normalizedTerm === '' ||
        producto.nombre.toLowerCase().includes(normalizedTerm) ||
        producto.descripcion.toLowerCase().includes(normalizedTerm);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchTerm, sections]);

  return (
    <div id="menu" className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Menú destacado</p>
          <h2 className="text-2xl font-black text-slate-900">Para ti hoy</h2>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">
          {products.length} opciones
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {loading
          ? Array.from({ length: 6 }).map((_, idx) => <ProductSkeleton key={idx} />)
          : products.map((producto) => (
              <motion.div
                key={producto.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <ProductCard product={producto} onAdd={addToCart} />
              </motion.div>
            ))}
      </div>

      {!loading && products.length === 0 && (
        <p className="rounded-2xl bg-white p-5 text-center text-sm text-slate-500 shadow-sm">
          No encontramos productos con ese filtro.
        </p>
      )}
    </div>
  );
}

export default Menu;
