# 🍔 Sistema de Pedidos por QR con Notificación en Tiempo Real

## 📌 Descripción del Proyecto

Sistema web de pedidos para restaurantes y negocios de comida, donde los clientes pueden escanear un código QR para visualizar el menú, realizar pedidos desde su celular y recibir una notificación cuando su pedido esté listo.

El sistema cuenta con:

* Frontend para clientes
* Panel de administración
* Backend con API REST
* Base de datos MySQL
* Gestión de pedidos en tiempo real (base para futuras mejoras con sockets)

---

# 🚀 Tecnologías Utilizadas

## Frontend

* React
* Vite
* Tailwind CSS
* JavaScript

## Backend

* Node.js
* Express.js
* MySQL2
* dotenv
* cors

## Base de Datos

* MySQL

## Herramientas

* Git
* GitHub
* Postman
* Cursor IDE
* VS Code

---

# 🧩 Funcionalidades

## 👤 Cliente

* Ver menú por categorías
* Agregar productos al carrito
* Realizar pedidos
* Seleccionar método de pago
* Ver confirmación del pedido
* Recibir notificación cuando el pedido esté listo

## 🛠️ Administrador

* Ver pedidos en tiempo real
* Cambiar estado de pedidos:

  * Pendiente
  * Preparando
  * Listo
* Visualizar detalle del pedido
* Gestionar flujo de cocina

---

# 🗂️ Estructura del Proyecto

```bash
Sistema de Pedidos QR/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── models/
│   │   └── index.js
│   │
│   ├── .env
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Instalación del Proyecto

## 1️⃣ Clonar repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

---

# 🛠️ Configuración Backend

## Entrar a carpeta backend

```bash
cd backend
```

## Instalar dependencias

```bash
npm install
```

## Crear archivo `.env`

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=TU_PASSWORD
DB_NAME=qr_orders
PORT=3000
```

## Ejecutar backend

```bash
npm start
```

Servidor disponible en:

```bash
http://localhost:3000
```

---

# 💻 Configuración Frontend

## Entrar a carpeta frontend

```bash
cd frontend
```

## Instalar dependencias

```bash
npm install
```

## Ejecutar frontend

```bash
npm run dev
```

Frontend disponible en:

```bash
http://localhost:5173
```

---

# 🗄️ Base de Datos

## Crear base de datos

```sql
CREATE DATABASE qr_orders;
```

---

# 📦 Tablas principales

## productos

* id
* nombre
* descripcion
* precio
* categoria_id
* disponible

## categorias

* id
* nombre

## pedidos

* id
* estado
* total
* metodo_pago
* fecha

## detalle_pedido

* id
* pedido_id
* producto_id
* cantidad
* subtotal

---

# 🔌 Endpoints Principales

## Obtener menú

```http
GET /api/menu
```

## Obtener productos

```http
GET /api/productos
```

## Crear pedido

```http
POST /api/pedidos
```

### Body ejemplo

```json
{
  "metodo_pago": "efectivo",
  "items": [
    {
      "producto_id": 1,
      "cantidad": 2
    }
  ]
}
```

---

## Obtener pedidos

```http
GET /api/pedidos
```

---

## Cambiar estado de pedido

```http
PUT /api/pedidos/:id
```

### Body ejemplo

```json
{
  "estado": "listo"
}
```

---

# 📱 Flujo del Sistema

1. Cliente escanea QR
2. Cliente visualiza menú
3. Agrega productos al carrito
4. Realiza pedido
5. Pedido llega al panel administrador
6. Cocina prepara pedido
7. Admin cambia estado a "listo"
8. Cliente recibe notificación
9. Cliente reclama pedido

---

# 🎯 Objetivo del Proyecto

Digitalizar el proceso de pedidos en restaurantes pequeños y medianos mediante una solución moderna, rápida y fácil de usar.

---

# 💡 Futuras Mejoras

* Notificaciones con WebSockets
* Autenticación de administradores
* Sistema multi-restaurante
* Dashboard con estadísticas
* Pagos online
* Impresión automática de tickets
* Integración con WhatsApp
* Panel de productos
* Generación automática de QR

---

# 👨‍💻 Equipo de Desarrollo

Proyecto desarrollado como MVP para sistema de pedidos inteligentes mediante QR.

---

# 📄 Licencia

Proyecto de uso educativo y comercial.
