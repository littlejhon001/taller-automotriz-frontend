# Taller Automotriz — Product Backlog

> Stack: React 19 + TypeScript + Vite (frontend) · CodeIgniter 3 REST API (backend) · MariaDB

---

## Contexto del Proyecto

Sistema de gestión integral para talleres automotrices. Permite administrar clientes, vehículos, órdenes de trabajo, inventario de repuestos, presupuestos y facturación. Orientado a talleres medianos con múltiples roles de usuario.

---

## Roles del Sistema

| Rol           | Descripción                                                    |
|---------------|----------------------------------------------------------------|
| `admin`       | Acceso total: configuración, reportes, usuarios, facturación   |
| `recepcion`   | Alta de clientes/vehículos, órdenes de trabajo, presupuestos   |
| `mecanico`    | Consulta y actualización de órdenes asignadas                  |

---

## Arquitectura Técnica

```
taller-automotriz/
├── taller-automotriz-frontend/   ← React 19 + TS + Vite
└── taller-automotriz-backend/    ← CodeIgniter 3 REST API
```

### Frontend
- **React 19** + **TypeScript** + **Vite 7**
- **React Router v7** — navegación SPA
- **TanStack Query v5** — caché y sincronización servidor
- **Zustand** — estado global (auth, UI)
- **React Hook Form** — formularios con validación
- **Axios** — cliente HTTP con interceptores JWT

### Backend (CI3)
- REST API JSON con `application/libraries/REST_Controller`
- Autenticación JWT (firebase/php-jwt)
- CORS habilitado para `localhost:5173`
- Estructura MVC: Models / Controllers / Libraries

### Base de Datos
- **MariaDB 10.x** vía XAMPP
- Migraciones manuales en `/taller-automotriz-backend/migrations/`

---

## Épicas y Módulos

| ID  | Épica                   | Prioridad |
|-----|-------------------------|-----------|
| E1  | Autenticación y Seguridad | Alta     |
| E2  | Gestión de Clientes       | Alta     |
| E3  | Gestión de Vehículos      | Alta     |
| E4  | Órdenes de Trabajo        | Alta     |
| E5  | Inventario / Repuestos    | Media    |
| E6  | Presupuestos              | Media    |
| E7  | Facturación               | Media    |
| E8  | Dashboard y Reportes      | Baja     |
| E9  | Configuración del Taller  | Baja     |

---

## Sprint 1 — Fundaciones (2 semanas)

### US-001 · Login de usuario
**Como** cualquier usuario del sistema  
**Quiero** iniciar sesión con email y contraseña  
**Para** acceder a las funciones según mi rol

**Criterios de aceptación:**
- [ ] Formulario con validación de email y contraseña (mínimo 8 caracteres)
- [ ] El backend devuelve JWT con `{ token, user: { id, name, role } }`
- [ ] Token almacenado en `localStorage` y en store de Zustand
- [ ] Redirección automática al dashboard tras login exitoso
- [ ] Mensaje de error claro ante credenciales inválidas (401)
- [ ] Ruta `/login` redirige al dashboard si ya hay sesión activa

**Tareas técnicas:**
- `POST /api/auth/login` en CI3 con validación y JWT
- `useAuthStore` (Zustand) con `user`, `token`, `login()`, `logout()`
- Axios interceptor que inyecta `Authorization: Bearer <token>`
- Componente `<ProtectedRoute>` con verificación de rol

---

### US-002 · Cierre de sesión
**Como** usuario autenticado  
**Quiero** cerrar mi sesión  
**Para** proteger mi acceso en equipos compartidos

**Criterios de aceptación:**
- [ ] Botón de logout visible en la barra de navegación
- [ ] Limpia token del `localStorage` y del store
- [ ] Redirige a `/login`
- [ ] Las rutas protegidas son inaccesibles tras logout

---

### US-003 · Gestión de usuarios (admin)
**Como** administrador  
**Quiero** crear, editar y desactivar usuarios del sistema  
**Para** controlar quién tiene acceso y con qué permisos

**Criterios de aceptación:**
- [ ] Listado de usuarios con nombre, email, rol y estado (activo/inactivo)
- [ ] Formulario de creación con campos: nombre, email, contraseña temporal, rol
- [ ] Posibilidad de cambiar rol o desactivar cuenta (sin eliminar)
- [ ] El usuario desactivado recibe 403 al intentar login
- [ ] Solo el rol `admin` puede acceder a esta sección

---

## Sprint 2 — Clientes y Vehículos (2 semanas)

### US-010 · Registro de cliente
**Como** recepcionista  
**Quiero** registrar un nuevo cliente  
**Para** asociarle vehículos y órdenes de trabajo

**Criterios de aceptación:**
- [ ] Formulario con: nombre, apellido, DNI/RUT, teléfono, email, dirección
- [ ] Validación de DNI único (no duplicados)
- [ ] Búsqueda en tiempo real por nombre o DNI antes de crear uno nuevo
- [ ] `POST /api/clientes` devuelve el cliente creado con su `id`

---

### US-011 · Listado y búsqueda de clientes
**Como** recepcionista  
**Quiero** buscar clientes existentes  
**Para** acceder rápidamente a su información

**Criterios de aceptación:**
- [ ] Tabla paginada (20 por página) con columnas: nombre, DNI, teléfono, email
- [ ] Buscador por nombre o DNI con debounce de 300ms
- [ ] Click en fila navega al perfil del cliente
- [ ] `GET /api/clientes?search=&page=&limit=` 

---

### US-012 · Perfil de cliente
**Como** recepcionista  
**Quiero** ver el perfil completo de un cliente  
**Para** ver sus vehículos y historial de órdenes

**Criterios de aceptación:**
- [ ] Datos del cliente editables inline o con modal
- [ ] Listado de vehículos asociados con acceso directo
- [ ] Historial de últimas 5 órdenes de trabajo con estado

---

### US-020 · Registro de vehículo
**Como** recepcionista  
**Quiero** registrar el vehículo de un cliente  
**Para** asociarlo a órdenes de trabajo

**Criterios de aceptación:**
- [ ] Campos: patente/placa, marca, modelo, año, color, VIN (opcional), kilometraje actual
- [ ] Asociado obligatoriamente a un cliente existente
- [ ] Validación de patente única en el sistema
- [ ] `POST /api/vehiculos`

---

### US-021 · Historial de vehículo
**Como** mecánico  
**Quiero** ver el historial de intervenciones de un vehículo  
**Para** entender el estado y trabajos previos

**Criterios de aceptación:**
- [ ] Lista cronológica de órdenes de trabajo del vehículo
- [ ] Muestra: fecha, descripción del trabajo, mecánico, costo total
- [ ] `GET /api/vehiculos/:id/historial`

---

## Sprint 3 — Órdenes de Trabajo (3 semanas)

### US-030 · Crear orden de trabajo
**Como** recepcionista  
**Quiero** crear una orden de trabajo  
**Para** registrar formalmente el ingreso de un vehículo al taller

**Criterios de aceptación:**
- [ ] Campos: vehículo (buscador), descripción del problema, fecha ingreso, mecánico asignado, prioridad (baja/normal/urgente)
- [ ] Estado inicial: `recibido`
- [ ] Se genera número de OT correlativo automático (ej: `OT-2026-0001`)
- [ ] `POST /api/ordenes` devuelve la OT creada
- [ ] Opción de imprimir/ver orden en página separada

---

### US-031 · Estados de la orden de trabajo
**Como** mecánico  
**Quiero** actualizar el estado de una orden  
**Para** comunicar el avance del trabajo

**Criterios de aceptación:**
- [ ] Flujo de estados: `recibido` → `diagnóstico` → `en_reparación` → `esperando_repuestos` → `terminado` → `entregado`
- [ ] Solo el mecánico asignado o el admin pueden cambiar estado
- [ ] Cada cambio de estado registra fecha/hora y usuario en historial
- [ ] `PATCH /api/ordenes/:id/estado`

---

### US-032 · Asignación de repuestos a OT
**Como** mecánico  
**Quiero** asociar repuestos usados a una orden  
**Para** descontarlos del inventario y calcular el costo

**Criterios de aceptación:**
- [ ] Buscador de repuestos con stock disponible
- [ ] Cantidad seleccionada no puede superar el stock actual
- [ ] El stock del repuesto se descuenta al confirmar
- [ ] Se puede añadir/quitar repuestos mientras la OT no esté en `entregado`
- [ ] `POST /api/ordenes/:id/repuestos`

---

### US-033 · Registro de mano de obra
**Como** mecánico  
**Quiero** registrar las tareas de mano de obra en una OT  
**Para** incluirlas en el costo total

**Criterios de aceptación:**
- [ ] Añadir líneas con: descripción del trabajo, horas, costo por hora
- [ ] Total de mano de obra calculado automáticamente
- [ ] `POST /api/ordenes/:id/mano-obra`

---

### US-034 · Vista de OT para mecánico (Kanban lite)
**Como** mecánico  
**Quiero** ver mis órdenes organizadas por estado  
**Para** priorizar mi trabajo del día

**Criterios de aceptación:**
- [ ] Vista de columnas por estado (solo las OT asignadas al mecánico logueado)
- [ ] Tarjeta muestra: número OT, vehículo, cliente, prioridad
- [ ] Drag & drop opcional (o botón de avance de estado)

---

## Sprint 4 — Inventario (2 semanas)

### US-040 · CRUD de repuestos/insumos
**Como** administrador  
**Quiero** gestionar el catálogo de repuestos  
**Para** mantener el inventario actualizado

**Criterios de aceptación:**
- [ ] Campos: código, nombre, descripción, categoría, precio compra, precio venta, stock actual, stock mínimo
- [ ] Alerta visual cuando stock actual ≤ stock mínimo
- [ ] Filtro por categoría y búsqueda por nombre/código
- [ ] `GET/POST/PUT/DELETE /api/repuestos`

---

### US-041 · Entrada de inventario
**Como** administrador  
**Quiero** registrar ingresos de stock  
**Para** mantener el inventario correcto

**Criterios de aceptación:**
- [ ] Formulario: repuesto, cantidad, precio compra, fecha, proveedor (texto libre)
- [ ] Cada entrada genera un movimiento en el historial
- [ ] `POST /api/repuestos/:id/entrada`

---

### US-042 · Reporte de stock bajo
**Como** administrador  
**Quiero** ver qué repuestos están bajo el stock mínimo  
**Para** planificar compras

**Criterios de aceptación:**
- [ ] Tabla con repuestos donde `stock_actual <= stock_minimo`
- [ ] Indicador de criticidad (stock 0 = rojo, stock bajo = amarillo)
- [ ] Exportable a CSV
- [ ] `GET /api/repuestos/stock-bajo`

---

## Sprint 5 — Presupuestos y Facturación (2 semanas)

### US-050 · Generar presupuesto
**Como** recepcionista  
**Quiero** generar un presupuesto para un cliente  
**Para** que lo apruebe antes de iniciar el trabajo

**Criterios de aceptación:**
- [ ] Puede generarse desde una OT existente o independiente
- [ ] Incluye líneas de repuestos y mano de obra con precios
- [ ] Estado: `borrador` → `enviado` → `aprobado` / `rechazado`
- [ ] Vista de impresión/PDF del presupuesto
- [ ] `POST /api/presupuestos`

---

### US-060 · Generar factura/ticket
**Como** recepcionista  
**Quiero** generar la factura al completar un trabajo  
**Para** cobrar al cliente y cerrar la OT

**Criterios de aceptación:**
- [ ] Se genera desde una OT en estado `terminado`
- [ ] Incluye todos los repuestos y mano de obra de la OT
- [ ] Aplica IVA configurable (por defecto 16% o 19% según país)
- [ ] Estado de pago: `pendiente` / `pagado` / `cancelado`
- [ ] Método de pago: efectivo, tarjeta, transferencia
- [ ] Vista imprimible de la factura
- [ ] `POST /api/facturas`

---

## Sprint 6 — Dashboard y Reportes (2 semanas)

### US-070 · Dashboard principal
**Como** administrador  
**Quiero** ver un resumen del estado del taller  
**Para** tomar decisiones rápidas

**Criterios de aceptación:**
- [ ] KPIs del día: OT abiertas, OT entregadas hoy, ingresos del día
- [ ] Gráfico de barras: OT por estado (últimos 30 días)
- [ ] Gráfico de línea: ingresos por semana (últimas 8 semanas)
- [ ] Top 5 repuestos más usados del mes
- [ ] Lista de OT con mayor tiempo sin actualización (alertas)

---

### US-071 · Reporte de ingresos
**Como** administrador  
**Quiero** ver un reporte de ingresos por período  
**Para** evaluar la rentabilidad del taller

**Criterios de aceptación:**
- [ ] Filtro por rango de fechas
- [ ] Desglose por: mano de obra vs repuestos
- [ ] Total por mecánico
- [ ] Exportable a CSV
- [ ] `GET /api/reportes/ingresos?desde=&hasta=`

---

## Requerimientos No Funcionales

| ID   | Requisito                                                                 |
|------|---------------------------------------------------------------------------|
| NF-1 | La API debe responder en menos de 500ms para listados con hasta 1000 registros |
| NF-2 | Todas las rutas protegidas validan JWT; responden 401 si es inválido       |
| NF-3 | El frontend es responsive (mobile-first, breakpoints: 768px, 1024px)      |
| NF-4 | Los errores de la API tienen formato uniforme: `{ error: true, message, code }` |
| NF-5 | Contraseñas almacenadas con bcrypt (12 rounds mínimo)                     |
| NF-6 | HTTPS obligatorio en producción (Let's Encrypt o similar)                 |
| NF-7 | Logs de actividad para acciones críticas (creación/eliminación de facturas)|

---

## Schema de Base de Datos (MariaDB)

```sql
-- =============================================
-- SCHEMA: taller_automotriz
-- =============================================

CREATE TABLE usuarios (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol           ENUM('admin','recepcion','mecanico') NOT NULL,
  activo        TINYINT(1) DEFAULT 1,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE clientes (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  apellido      VARCHAR(100) NOT NULL,
  documento     VARCHAR(20) UNIQUE NOT NULL,
  telefono      VARCHAR(20),
  email         VARCHAR(150),
  direccion     TEXT,
  activo        TINYINT(1) DEFAULT 1,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE vehiculos (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  cliente_id    INT NOT NULL,
  patente       VARCHAR(20) UNIQUE NOT NULL,
  marca         VARCHAR(50) NOT NULL,
  modelo        VARCHAR(80) NOT NULL,
  anio          SMALLINT,
  color         VARCHAR(30),
  vin           VARCHAR(50),
  km_actual     INT DEFAULT 0,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id)
);

CREATE TABLE categorias_repuesto (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  nombre        VARCHAR(80) NOT NULL
);

CREATE TABLE repuestos (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  categoria_id  INT,
  codigo        VARCHAR(50) UNIQUE NOT NULL,
  nombre        VARCHAR(150) NOT NULL,
  descripcion   TEXT,
  precio_compra DECIMAL(10,2) NOT NULL DEFAULT 0,
  precio_venta  DECIMAL(10,2) NOT NULL DEFAULT 0,
  stock_actual  INT NOT NULL DEFAULT 0,
  stock_minimo  INT NOT NULL DEFAULT 0,
  activo        TINYINT(1) DEFAULT 1,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (categoria_id) REFERENCES categorias_repuesto(id)
);

CREATE TABLE movimientos_inventario (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  repuesto_id   INT NOT NULL,
  tipo          ENUM('entrada','salida') NOT NULL,
  cantidad      INT NOT NULL,
  precio_unitario DECIMAL(10,2),
  referencia    VARCHAR(100),  -- OT número o nombre proveedor
  usuario_id    INT,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (repuesto_id) REFERENCES repuestos(id),
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

CREATE TABLE ordenes_trabajo (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  numero_ot     VARCHAR(20) UNIQUE NOT NULL,  -- OT-2026-0001
  vehiculo_id   INT NOT NULL,
  mecanico_id   INT,
  descripcion   TEXT NOT NULL,
  estado        ENUM('recibido','diagnostico','en_reparacion','esperando_repuestos','terminado','entregado') DEFAULT 'recibido',
  prioridad     ENUM('baja','normal','urgente') DEFAULT 'normal',
  km_ingreso    INT,
  fecha_ingreso DATETIME DEFAULT CURRENT_TIMESTAMP,
  fecha_entrega DATETIME,
  observaciones TEXT,
  created_by    INT,
  updated_at    DATETIME ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (vehiculo_id)  REFERENCES vehiculos(id),
  FOREIGN KEY (mecanico_id)  REFERENCES usuarios(id),
  FOREIGN KEY (created_by)   REFERENCES usuarios(id)
);

CREATE TABLE ot_estados_historial (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  orden_id      INT NOT NULL,
  estado_anterior VARCHAR(30),
  estado_nuevo  VARCHAR(30) NOT NULL,
  usuario_id    INT,
  nota          TEXT,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (orden_id)    REFERENCES ordenes_trabajo(id),
  FOREIGN KEY (usuario_id)  REFERENCES usuarios(id)
);

CREATE TABLE ot_repuestos (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  orden_id      INT NOT NULL,
  repuesto_id   INT NOT NULL,
  cantidad      INT NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (orden_id)    REFERENCES ordenes_trabajo(id),
  FOREIGN KEY (repuesto_id) REFERENCES repuestos(id)
);

CREATE TABLE ot_mano_obra (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  orden_id      INT NOT NULL,
  descripcion   VARCHAR(200) NOT NULL,
  horas         DECIMAL(5,2),
  costo         DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (orden_id) REFERENCES ordenes_trabajo(id)
);

CREATE TABLE presupuestos (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  orden_id      INT,
  cliente_id    INT NOT NULL,
  estado        ENUM('borrador','enviado','aprobado','rechazado') DEFAULT 'borrador',
  total         DECIMAL(10,2),
  nota          TEXT,
  created_by    INT,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (orden_id)   REFERENCES ordenes_trabajo(id),
  FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  FOREIGN KEY (created_by) REFERENCES usuarios(id)
);

CREATE TABLE facturas (
  id            INT PRIMARY KEY AUTO_INCREMENT,
  orden_id      INT NOT NULL,
  numero        VARCHAR(20) UNIQUE NOT NULL,
  subtotal      DECIMAL(10,2) NOT NULL,
  impuesto_pct  DECIMAL(5,2) DEFAULT 16.00,
  impuesto_monto DECIMAL(10,2),
  total         DECIMAL(10,2) NOT NULL,
  estado_pago   ENUM('pendiente','pagado','cancelado') DEFAULT 'pendiente',
  metodo_pago   ENUM('efectivo','tarjeta','transferencia'),
  created_by    INT,
  created_at    DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (orden_id)   REFERENCES ordenes_trabajo(id),
  FOREIGN KEY (created_by) REFERENCES usuarios(id)
);
```

---

## Estructura de Carpetas Frontend

```
src/
├── api/                  # Funciones axios por módulo
│   ├── auth.ts
│   ├── clientes.ts
│   ├── vehiculos.ts
│   ├── ordenes.ts
│   ├── repuestos.ts
│   └── facturas.ts
├── components/           # Componentes reutilizables
│   ├── ui/               # Primitivos: Button, Input, Modal, Badge, Table
│   └── layout/           # Sidebar, Navbar, PageHeader
├── hooks/                # Custom hooks (useDebounce, usePagination)
├── pages/                # Una carpeta por módulo
│   ├── auth/
│   ├── dashboard/
│   ├── clientes/
│   ├── vehiculos/
│   ├── ordenes/
│   ├── repuestos/
│   ├── presupuestos/
│   └── facturacion/
├── routes/               # React Router config + ProtectedRoute
├── store/                # Zustand stores
│   ├── authStore.ts
│   └── uiStore.ts
├── types/                # Interfaces TypeScript globales
└── utils/                # formatDate, formatCurrency, cn()
```

---

## Estructura de Carpetas Backend (CI3)

```
application/
├── controllers/
│   ├── Auth.php
│   ├── Clientes.php
│   ├── Vehiculos.php
│   ├── Ordenes.php
│   ├── Repuestos.php
│   ├── Presupuestos.php
│   ├── Facturas.php
│   └── Reportes.php
├── models/
│   ├── Cliente_model.php
│   ├── Vehiculo_model.php
│   ├── Orden_model.php
│   ├── Repuesto_model.php
│   ├── Factura_model.php
│   └── Usuario_model.php
├── libraries/
│   ├── REST_Controller.php   # community REST library
│   └── JWT.php               # wrapper firebase/php-jwt
├── helpers/
│   └── jwt_helper.php
└── config/
    ├── database.php
    ├── routes.php            # API routes prefix /api/
    └── cors.php
```

---

## Roadmap de Releases

| Release | Contenido                                       | Sprint(s) |
|---------|-------------------------------------------------|-----------|
| v0.1    | Auth, login, estructura base CI3 + React        | S1        |
| v0.2    | Clientes y Vehículos (CRUD completo)            | S2        |
| v0.3    | Órdenes de trabajo (flujo completo)             | S3        |
| v0.4    | Inventario de repuestos                         | S4        |
| v0.5    | Presupuestos y Facturación                      | S5        |
| v1.0    | Dashboard, reportes, pulido UI, deploy          | S6        |

---

## Convenciones del Proyecto

- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **Branches**: `main` (producción) · `develop` · `feature/US-XXX-nombre`
- **API responses exitosas**: `{ data: {...}, message: "ok" }`  
- **API responses de error**: `{ error: true, message: "...", code: 422 }`
- **Fechas**: ISO 8601 en API, formato local en UI
- **Moneda**: `Intl.NumberFormat` en frontend, `DECIMAL(10,2)` en BD

---

*Generado: 2026-03-03 | Versión: 1.0*
