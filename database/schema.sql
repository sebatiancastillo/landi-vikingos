# Base de datos Artemadera

-- Tabla de productos
CREATE TABLE productos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    descripcion TEXT,
    categoria TEXT NOT NULL,
    precio INTEGER NOT NULL,
    imagen TEXT,
    madera TEXT,
    dimensiones TEXT,
    stock INTEGER DEFAULT 0,
    activo BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de pedidos
CREATE TABLE pedidos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_nombre TEXT NOT NULL,
    cliente_telefono TEXT,
    cliente_email TEXT,
    total INTEGER NOT NULL,
    estado TEXT DEFAULT 'pendiente',
    notas TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de items del pedido
CREATE TABLE pedido_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pedido_id INTEGER,
    producto_id INTEGER,
    cantidad INTEGER DEFAULT 1,
    precio_unitario INTEGER,
    FOREIGN KEY (pedido_id) REFERENCES pedidos(id),
    FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- Insertar productos de ejemplo
INSERT INTO productos (nombre, descripcion, categoria, precio, madera, dimensiones, stock) VALUES
('Marco Decorativo Roble', 'Marco de roble macizo con acabado en cera de abejas', 'marcos', 120000, 'roble', '30x40cm', 10),
('Marco Pino Natural', 'Marco de pino con acabado natural', 'marcos', 45000, 'pino', '20x30cm', 25),
('Repisa de Cedro', 'Repisa flotante de cedro con soporte oculto', 'repisas', 85000, 'cedro', '60x20cm', 15),
('Bandeja de Madera', 'Bandeja rectangular multiuso', 'accesorios', 55000, 'nogal', '40x25cm', 8),
('Porta Llaves', 'Porta llaves de pared en nogal', 'accesorios', 35000, 'nogal', '25x15cm', 20),
('Mesa Auxiliar', 'Mesa pequeña auxiliar', 'mesas', 180000, 'roble', '40x40x50cm', 5);