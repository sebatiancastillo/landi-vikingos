# Base de Datos - Artemadera

## Esquema de Base de Datos

### Tabla: productos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | Identificador único (PK) |
| nombre | TEXT | Nombre del producto |
| descripcion | TEXT | Descripción detallada |
| categoria | TEXT | Categoría (marcos, repisas, etc.) |
| precio | INTEGER | Precio en pesos colombianos |
| imagen | TEXT | URL de la imagen |
| madera | TEXT | Tipo de madera (roble, cedro, pino, nogal) |
| dimensiones | TEXT | Medidas (ej: 30x40cm) |
| stock | INTEGER | Cantidad disponible |
| activo | BOOLEAN | 1 = visible, 0 = oculto |
| created_at | DATETIME | Fecha de creación |

**Índices:** PRIMARY KEY en `id`

---

### Tabla: pedidos

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | Identificador único (PK) |
| cliente_nombre | TEXT | Nombre del cliente |
| cliente_telefono | TEXT | Número de WhatsApp |
| cliente_email | TEXT | Correo electrónico |
| total | INTEGER | Total del pedido |
| estado | TEXT | Estado (pendiente, completado, cancelado) |
| notas | TEXT | Notas adicionales |
| created_at | DATETIME | Fecha de creación |

**Estados posibles:**
- `pendiente` - Esperando confirmación
- `confirmado` - Confirmado por el vendedor
- `completado` - Entregado al cliente
- `cancelado` - Cancelado por el cliente

---

### Tabla: pedido_items

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INTEGER | Identificador único (PK) |
| pedido_id | INTEGER | FK a pedidos |
| producto_id | INTEGER | FK a productos |
| cantidad | INTEGER | Cantidad solicitada |
| precio_unitario | INTEGER | Precio al momento de agregar |

---

## Relaciones

```
pedidos 1 ---- N pedido_items N ---- 1 productos
```

Un pedido puede tener múltiples items, y cada item corresponde a un producto.