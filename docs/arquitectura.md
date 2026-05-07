# Arquitectura — Sistema de pedidos por QR con notificación en tiempo real

Documento de referencia para el MVP descrito en `Documentacion.docx`. No incluye implementación funcional; define piezas, flujos y herramientas.

---

## 1. Visión y alcance (MVP)

El sistema permite a los clientes pedir en un restaurante mediante un **código QR** (menú digital), con **panel administrativo** para gestionar pedidos y **actualización en vivo** del estado del pedido (por ejemplo pendiente → listo).

**Incluye:** menú por QR, creación de pedidos, panel admin, cambio de estado, tiempo real.

**Fuera del alcance inicial:** pagos en línea, app nativa, multi-negocio avanzado, reportes complejos.

---

## 2. Contenedores y responsabilidades

| Pieza | Rol |
|--------|-----|
| **Frontend cliente** | SPA: URL del QR, menú, carrito, envío de pedido, seguimiento del estado. |
| **Frontend admin** | SPA: listado de pedidos, cambio de estado, feedback en tiempo real. |
| **Backend** | API REST (HTTP): menú, pedidos, transiciones de estado. **Socket.io** para notificar cambios. |
| **MySQL** | Persistencia: productos, pedidos, líneas de pedido; opcionalmente usuarios admin. |

### Diagrama lógico

```mermaid
flowchart LR
  subgraph clients [Clientes]
    QR[QR URL]
    FC[Frontend cliente]
  end
  subgraph staff [Personal]
    FA[Frontend admin]
  end
  subgraph server [Servidor]
    API[REST API Express]
    WS[Socket.io]
  end
  DB[(MySQL)]

  QR --> FC
  FC -->|HTTPS REST| API
  FA -->|HTTPS REST| API
  FC <-->|WebSocket| WS
  FA <-->|WebSocket| WS
  API --> DB
  WS --> DB
```

### Principios de diseño (MVP)

- **REST** como fuente de verdad para crear, leer y actualizar datos.
- **WebSockets** para **notificación y refresco de UI**, no como único medio de persistencia.
- **Salas Socket.io** sugeridas: `admin:{local_id}` para el panel; `order:{order_id}` o `session:{token}` para el cliente que sigue un pedido.
- **Cliente público:** identificación por id de pedido y, si aplica, token corto en URL.
- **Admin:** autenticación (JWT o sesión) cuando se implemente el módulo de login.

---

## 3. Modelo de datos conceptual

| Entidad | Propósito |
|---------|-----------|
| **Producto** | Ítems del menú: nombre, precio, disponibilidad, orden de visualización. |
| **Pedido** | Cabecera: estado, timestamps, vínculo al contexto del QR (mesa/local si se modela). |
| **DetallePedido** | Líneas: pedido, producto, cantidad, precio tomado al momento del pedido (snapshot). |
| **UsuarioAdmin** (opcional MVP+) | Acceso al panel. |

---

## 4. Stack y herramientas

| Área | Elección |
|------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| Base de datos | MySQL (local al inicio; misma familia en cloud al desplegar) |
| Tiempo real | Socket.io |
| Pruebas HTTP | Postman (u otro cliente REST) |
| Diseño | Figma (opcional) |
| Repositorio | Git + GitHub |

### Infraestructura propuesta

| Componente | Opción |
|------------|--------|
| Frontends | Vercel (build estático) |
| Backend | Render o Railway (verificar soporte WebSocket y timeouts) |
| MySQL | Instancia local en desarrollo; servicio gestionado en producción cuando corresponda |

---

## 5. Estructura del repositorio

```text
/
├── frontend-cliente/    # SPA del comensal
├── frontend-admin/      # SPA del personal
├── backend/             # API REST + Socket.io
├── database/            # esquema, seeds, migraciones (cuando existan)
└── docs/                # arquitectura y documentación técnica
```

---

## 6. Orden de desarrollo recomendado

1. Base de datos (esquema + datos semilla del menú).
2. Backend (REST + validación + persistencia).
3. Frontends (cliente y admin).
4. Tiempo real (eventos al crear pedido y al cambiar estado).

---

## 7. Evolución hacia SaaS (no MVP)

- Multi-negocio: `tenant_id` en tablas clave, URLs tipo `/l/{slug}` para QR.
- Varias instancias del backend: adaptador **Redis** para Socket.io u otro mecanismo de pub/sub.

---

## 8. Referencia

Requisitos de negocio y alcance detallado: `Documentacion.docx` (raíz del proyecto).
