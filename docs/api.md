# Documentación de API - Artemadera

## Base URL
```
http://localhost:5000/api
```

## Endpoints de Productos

### GET /productos
Lista todos los productos activos.

**Respuesta:**
```json
[
  {
    "id": 1,
    "nombre": "Marco Decorativo Roble",
    "descripcion": "Marco de roble macizo...",
    "categoria": "marcos",
    "precio": 120000,
    "imagen": "...",
    "madera": "roble",
    "dimensiones": "30x40cm",
    "stock": 10,
    "activo": 1
  }
]
```

### GET /productos/{id}
Obtiene un producto específico por ID.

### POST /productos
Crea un nuevo producto (requiere autenticación).

---

## Endpoints de Pedidos

### GET /pedidos
Lista todos los pedidos.

### POST /pedidos
Crea un nuevo pedido.

**Cuerpo de la solicitud:**
```json
{
  "nombre": "Juan Pérez",
  "telefono": "3001234567",
  "email": "juan@email.com",
  "total": 120000,
  "notas": "Entregar en la tarde"
}
```

**Respuesta:**
```json
{
  "id": 1,
  "status": "created"
}
```

---

## Códigos de Estado
- `200` - Éxito
- `201` - Creado
- `404` - No encontrado
- `500` - Error del servidor
