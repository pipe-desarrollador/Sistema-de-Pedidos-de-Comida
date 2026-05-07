-- Actualiza un proyecto existente donde `productos` no tenía categorías.
-- Hacer backup antes de ejecutar. Si algún paso falla (p. ej. columna ya creada), omitir ese paso.
USE qr_orders;

CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(80) NOT NULL,
    UNIQUE KEY uq_categorias_nombre (nombre)
);

-- Fila provisional para migrar productos sin categoría
INSERT IGNORE INTO categorias (id, nombre) VALUES (99, 'Sin categoría');

-- Agregar FK hacia categorías (solo si la columna no existe aún):
ALTER TABLE productos ADD COLUMN categoria_id INT NULL;

UPDATE productos SET categoria_id = 99 WHERE categoria_id IS NULL;

ALTER TABLE productos MODIFY COLUMN categoria_id INT NOT NULL;

-- Evitar datos duplicados por categoría antes de crear el índice único:
-- SELECT nombre, categoria_id, COUNT(*) c FROM productos GROUP BY nombre, categoria_id HAVING c > 1;

ALTER TABLE productos ADD UNIQUE KEY uq_productos_nombre_categoria (nombre, categoria_id);

ALTER TABLE productos
    ADD CONSTRAINT fk_productos_categoria
        FOREIGN KEY (categoria_id) REFERENCES categorias (id)
        ON UPDATE CASCADE ON DELETE RESTRICT;
