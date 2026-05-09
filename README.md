# Sistema de pedidos por QR con notificación en tiempo real

Aplicación funcional para restaurantes: los clientes navegan el menú, arman el pedido y confirman desde el celular; el personal actualiza el estado en un panel admin. Los cambios de estado se reflejan **al instante** en el dispositivo del cliente mediante **Socket.io** (sin recargar la página).

**Repositorio:** [github.com/pipe-desarrollador/Sistema-de-Pedidos-de-Comida](https://github.com/pipe-desarrollador/Sistema-de-Pedidos-de-Comida)

---

## Contenido del monorepo

| Carpeta | Descripción |
|---------|-------------|
| `backend/` | API REST (Express), MySQL, **Socket.io** (mismo puerto HTTP) |
| `frontend-cliente/` | SPA cliente: menú, carrito premium, seguimiento del pedido activo, toasts y sonido cuando el pedido está **listo** |
| `frontend-admin/` | Panel: listado de pedidos, cambio de estado, actualización en vivo vía socket |
| `database/schema.sql` | Esquema MySQL (`categorias`, `productos`, `pedidos`, `detalle_pedido`) |
| `docs/arquitectura.md` | Referencia de diseño y flujos |
| `frontend-cliente/public/pedidos-ya-ding-dong.mp3` | Sonido al marcar pedido como listo (cliente) |

---

## Tecnologías

- **Backend:** Node.js, Express, MySQL2, Socket.io, cors, dotenv  
- **Cliente:** React, Vite, Tailwind CSS, Framer Motion, Lucide React, react-toastify, socket.io-client  
- **Admin:** React, Vite, Tailwind CSS, react-toastify, socket.io-client  
- **Base de datos:** MySQL  

---

## Funcionalidades principales

### Cliente

- Menú por categorías, búsqueda y filtros  
- Carrito flotante, panel lateral tipo app de delivery, persistencia en `localStorage`  
- Creación de pedido contra la API  
- Seguimiento del **pedido activo**: estado visible (pendiente / preparando / listo), indicador “en vivo”, toasts en cambios relevantes  
- Sonido cuando el estado pasa a **listo** (archivo MP3 en `public/`)  

### Administrador

- Listado de pedidos con detalle de ítems  
- Botones para pasar de **pendiente** → **preparando** → **listo** (PUT `/api/pedidos/:id`)  
- Lista se actualiza por eventos **`admin_pedido_creado`** y **`admin_pedido_actualizado`**  

### Backend y tiempo real

- Cliente entra en la sala `pedido_{id}` tras crear (o recuperar) un pedido; recibe **`pedido_actualizado`** `{ pedidoId, estado, mensaje }`.  
- Admin entra en la sala `admin`; recibe eventos globales cuando se crea o actualiza un pedido.  
- El servidor HTTP escucha en **`0.0.0.0`** por defecto para permitir acceso por IP en la LAN (véase variables `HOST` / `PORT`).  

---

## Requisitos previos

- Node.js 18+  
- MySQL con base `qr_orders` (o la que configures en `.env`)  
- Git  

---

## Clonar el repositorio

```bash
git clone https://github.com/pipe-desarrollador/Sistema-de-Pedidos-de-Comida.git
cd Sistema-de-Pedidos-de-Comida
```

---

## Base de datos

1. Crea la base e importa el esquema (desde cliente MySQL o Workbench ejecutando):

   `database/schema.sql`

2. Poblar productos de ejemplo **alineados al menú del cliente** (recomendado después de crear tablas):

   ```bash
   cd backend
   npm install
   cp .env.example .env    # Si aún no existe; edita credenciales
   npm run seed
   ```

   El script `seed` trunca pedidos relacionados y reinserta categorías y los 14 productos con IDs fijos coherentes con `frontend-cliente/src/components/Menu.jsx`.

---

## Variables de entorno (backend)

Archivo **`backend/.env`** (usa `backend/.env.example` como guía):

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=TU_PASSWORD
DB_NAME=qr_orders
PORT=3000
HOST=0.0.0.0
# Opcional: orígenes CORS separados por coma (para Vite en IP local)
# CORS_ORIGIN=http://localhost:5173,http://localhost:5174,http://192.168.0.10:5173
```

Arranque:

```bash
cd backend
npm install
npm start
# desarrollo con recarga:
# npm run dev
```

API y WebSockets: `http://localhost:3000` (health: `GET /api/health`).

---

## Frontends

### Variables (cliente y admin)

Para desarrollo solo en esta PC suele bastar el valor por defecto (mismo `hostname` y puerto `3000` del API).  
Para **probar desde otro dispositivo en la misma WiFi**, copia `.env.example` a `.env` en cada frontend y usa la **IP LAN** de la máquina donde corre el backend:

```env
VITE_API_URL=http://192.168.0.10:3000/api
VITE_SOCKET_URL=http://192.168.0.10:3000
```

Reemplaza `192.168.0.10` por tu IPv4 real (`ipconfig` en Windows).

### Cliente

```bash
cd frontend-cliente
npm install
npm run dev -- --host
```

### Admin

```bash
cd frontend-admin
npm install
npm run dev -- --host
```

`--host` permite abrir la URL que muestra Vite (ej. `http://192.168.x.x:5173`) desde el celular. Asegura que el firewall permita los puertos del backend (**3000**) y de Vite (**5173** / **5174**).

---

## API útil

| Método | Ruta | Uso |
|--------|------|-----|
| `GET` | `/api/menu` | Menú agrupado por categoría |
| `GET` | `/api/productos` | Lista de productos |
| `POST` | `/api/pedidos` | Crear pedido (`metodo_pago`, `items: [{ producto_id, cantidad }]`) |
| `GET` | `/api/pedidos` | Resumen de pedidos (admin) |
| `GET` | `/api/pedidos/:id` | Detalle de un pedido |
| `PUT` / `PATCH` | `/api/pedidos/:id` | Body `{ "estado": "preparando" \| "listo" }` (transiciones válidas según backend) |

---

## Flujo resumido

1. Cliente elige productos y confirma el pedido.  
2. Se guarda seguimiento del pedido activo y conexión a Socket.io sala `pedido_{id}`.  
3. Admin ve el nuevo pedido (socket + recarga opcional periódica en admin).  
4. Admin pasa el pedido a **preparando** y luego a **listo**.  
5. El cliente ve el estado y recibe toast + sonido al estar **listo**.  

---

## Build de producción

```bash
cd frontend-cliente && npm run build
cd frontend-admin && npm run build
```

Los estáticos quedan en `dist/` de cada frontend; sírvelos detrás de un servidor web o estático según tu despliegue.

---

## Subir el código a GitHub (primera vez)

Si el remoto aún no está configurado:

```bash
git remote add origin https://github.com/pipe-desarrollador/Sistema-de-Pedidos-de-Comida.git
git branch -M main
git add .
git commit -m "Versión inicial: pedidos QR, tiempo real y paneles cliente/admin"
git push -u origin main
```

(No subas `.env` con secretos reales; el repositorio ignora `.env` mediante `.gitignore`.)

---

## Licencia

Uso educativo y comercial según necesidad del equipo.
