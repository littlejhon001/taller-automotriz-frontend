-- =====================================================================
-- Taller Automotriz — Schema MariaDB
-- Archivo: database/schema.sql
-- Ejecutar en phpMyAdmin o mysql CLI:
--   mysql -u root -p < schema.sql
-- =====================================================================

CREATE DATABASE IF NOT EXISTS taller_automotriz
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE taller_automotriz;

-- ─── Usuarios ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS usuarios (
  id            INT          NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  email         VARCHAR(150) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  rol           ENUM('admin','recepcion','mecanico') NOT NULL,
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME     ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_email (email)
) ENGINE=InnoDB;

-- Usuario admin por defecto (password: Admin1234!)
INSERT INTO usuarios (nombre, email, password_hash, rol) VALUES
  ('Administrador', 'admin@taller.com',
   '$2y$12$placeholder_hash_replace_me',
   'admin');

-- ─── Clientes ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS clientes (
  id            INT          NOT NULL AUTO_INCREMENT,
  nombre        VARCHAR(100) NOT NULL,
  apellido      VARCHAR(100) NOT NULL,
  documento     VARCHAR(20)  NOT NULL,
  telefono      VARCHAR(20),
  email         VARCHAR(150),
  direccion     TEXT,
  activo        TINYINT(1)   NOT NULL DEFAULT 1,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    DATETIME     ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_documento (documento)
) ENGINE=InnoDB;

-- ─── Vehículos ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS vehiculos (
  id            INT          NOT NULL AUTO_INCREMENT,
  cliente_id    INT          NOT NULL,
  patente       VARCHAR(20)  NOT NULL,
  marca         VARCHAR(50)  NOT NULL,
  modelo        VARCHAR(80)  NOT NULL,
  anio          SMALLINT,
  color         VARCHAR(30),
  vin           VARCHAR(50),
  km_actual     INT          NOT NULL DEFAULT 0,
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_patente (patente),
  CONSTRAINT fk_vehiculo_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB;

-- ─── Categorías de repuesto ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categorias_repuesto (
  id     INT         NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(80) NOT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

INSERT INTO categorias_repuesto (nombre) VALUES
  ('Frenos'), ('Motor'), ('Suspensión'), ('Eléctrico'),
  ('Filtros'), ('Lubricantes'), ('Otros');

-- ─── Repuestos ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS repuestos (
  id              INT            NOT NULL AUTO_INCREMENT,
  categoria_id    INT,
  codigo          VARCHAR(50)    NOT NULL,
  nombre          VARCHAR(150)   NOT NULL,
  descripcion     TEXT,
  precio_compra   DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  precio_venta    DECIMAL(10,2)  NOT NULL DEFAULT 0.00,
  stock_actual    INT            NOT NULL DEFAULT 0,
  stock_minimo    INT            NOT NULL DEFAULT 0,
  activo          TINYINT(1)     NOT NULL DEFAULT 1,
  created_at      DATETIME       NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_codigo (codigo),
  CONSTRAINT fk_repuesto_categoria FOREIGN KEY (categoria_id)
    REFERENCES categorias_repuesto(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Movimientos de inventario ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS movimientos_inventario (
  id              INT           NOT NULL AUTO_INCREMENT,
  repuesto_id     INT           NOT NULL,
  tipo            ENUM('entrada','salida') NOT NULL,
  cantidad        INT           NOT NULL,
  precio_unitario DECIMAL(10,2),
  referencia      VARCHAR(100),
  usuario_id      INT,
  created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_mov_repuesto  FOREIGN KEY (repuesto_id) REFERENCES repuestos(id),
  CONSTRAINT fk_mov_usuario   FOREIGN KEY (usuario_id)  REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Órdenes de Trabajo ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ordenes_trabajo (
  id            INT          NOT NULL AUTO_INCREMENT,
  numero_ot     VARCHAR(20)  NOT NULL,
  vehiculo_id   INT          NOT NULL,
  mecanico_id   INT,
  descripcion   TEXT         NOT NULL,
  estado        ENUM('recibido','diagnostico','en_reparacion',
                     'esperando_repuestos','terminado','entregado')
                NOT NULL DEFAULT 'recibido',
  prioridad     ENUM('baja','normal','urgente') NOT NULL DEFAULT 'normal',
  km_ingreso    INT,
  fecha_ingreso DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fecha_entrega DATETIME,
  observaciones TEXT,
  created_by    INT,
  updated_at    DATETIME     ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_numero_ot (numero_ot),
  CONSTRAINT fk_ot_vehiculo  FOREIGN KEY (vehiculo_id) REFERENCES vehiculos(id),
  CONSTRAINT fk_ot_mecanico  FOREIGN KEY (mecanico_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  CONSTRAINT fk_ot_creator   FOREIGN KEY (created_by)  REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Historial de estados OT ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ot_estados_historial (
  id               INT         NOT NULL AUTO_INCREMENT,
  orden_id         INT         NOT NULL,
  estado_anterior  VARCHAR(30),
  estado_nuevo     VARCHAR(30) NOT NULL,
  usuario_id       INT,
  nota             TEXT,
  created_at       DATETIME    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_hist_orden   FOREIGN KEY (orden_id)   REFERENCES ordenes_trabajo(id) ON DELETE CASCADE,
  CONSTRAINT fk_hist_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Repuestos usados en OT ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ot_repuestos (
  id              INT           NOT NULL AUTO_INCREMENT,
  orden_id        INT           NOT NULL,
  repuesto_id     INT           NOT NULL,
  cantidad        INT           NOT NULL,
  precio_unitario DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_otr_orden    FOREIGN KEY (orden_id)    REFERENCES ordenes_trabajo(id) ON DELETE CASCADE,
  CONSTRAINT fk_otr_repuesto FOREIGN KEY (repuesto_id) REFERENCES repuestos(id)
) ENGINE=InnoDB;

-- ─── Mano de obra en OT ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ot_mano_obra (
  id          INT           NOT NULL AUTO_INCREMENT,
  orden_id    INT           NOT NULL,
  descripcion VARCHAR(200)  NOT NULL,
  horas       DECIMAL(5,2),
  costo       DECIMAL(10,2) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT fk_mo_orden FOREIGN KEY (orden_id) REFERENCES ordenes_trabajo(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ─── Presupuestos ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS presupuestos (
  id          INT           NOT NULL AUTO_INCREMENT,
  orden_id    INT,
  cliente_id  INT           NOT NULL,
  estado      ENUM('borrador','enviado','aprobado','rechazado') NOT NULL DEFAULT 'borrador',
  total       DECIMAL(10,2),
  nota        TEXT,
  created_by  INT,
  created_at  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT fk_pres_orden   FOREIGN KEY (orden_id)   REFERENCES ordenes_trabajo(id) ON DELETE SET NULL,
  CONSTRAINT fk_pres_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id),
  CONSTRAINT fk_pres_creator FOREIGN KEY (created_by) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ─── Facturas ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS facturas (
  id              INT           NOT NULL AUTO_INCREMENT,
  orden_id        INT           NOT NULL,
  numero          VARCHAR(20)   NOT NULL,
  subtotal        DECIMAL(10,2) NOT NULL,
  impuesto_pct    DECIMAL(5,2)  NOT NULL DEFAULT 16.00,
  impuesto_monto  DECIMAL(10,2) NOT NULL,
  total           DECIMAL(10,2) NOT NULL,
  estado_pago     ENUM('pendiente','pagado','cancelado') NOT NULL DEFAULT 'pendiente',
  metodo_pago     ENUM('efectivo','tarjeta','transferencia'),
  created_by      INT,
  created_at      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_numero_factura (numero),
  CONSTRAINT fk_fact_orden   FOREIGN KEY (orden_id)   REFERENCES ordenes_trabajo(id),
  CONSTRAINT fk_fact_creator FOREIGN KEY (created_by) REFERENCES usuarios(id) ON DELETE SET NULL
) ENGINE=InnoDB;
