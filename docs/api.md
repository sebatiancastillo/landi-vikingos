# Documentación de API — Vikingos

## Base URL

```text
http://localhost:5000/api   (desarrollo)
https://tu-dominio.com/api  (producción)
```

## Autenticación (panel admin)

- `POST /api/auth/login` — Body: `{ "username", "password" }`. Devuelve cookie de sesión.
- `POST /api/auth/logout` — Cierra sesión (requiere auth).
- `GET /api/auth/me` — Devuelve el usuario actual o 401.

## Productos

- `GET /api/productos/` — Lista productos publicados, activos y con precio.
  Ordena destacados primero. Query: `?estado=draft|published|archived` requiere autenticación.
- `GET /api/productos/<id>` — Detalle de un producto. Los estados `draft` y `archived` requieren autenticación.
- `POST /api/productos/` — Crear (requiere auth editor). Body: `{ nombre, categoria, descripcion, precio, materiales[], dimensiones, acabados[], imagen, galeria[], estado, destacado, demo, subcategoria, sku }`.
- `PUT /api/productos/<id>` — Actualizar (requiere auth editor).
- `DELETE /api/productos/<id>` — Eliminar (requiere auth admin).
- `PATCH /api/productos/<id>/estado` — Body: `{ "estado": "draft|published|archived" }`. Para publicar se requiere precio e imagen.

## Categorías

- `GET /api/categorias/` — Lista. Query: `?activo=1`.
- `POST /api/categorias/` — Crear (requiere auth editor). Body: `{ slug, nombre, orden, activo, parent_id }`.
- `PUT /api/categorias/<id>` — Actualizar (requiere auth editor).
- `DELETE /api/categorias/<id>` — Eliminar (requiere auth admin).

## Configuración (banner)

- `GET /api/config/banner` — Devuelve `{ banner_titulo, banner_texto, banner_boton, banner_destino, banner_imagen, banner_activo }`.
- `PUT /api/config/banner` — Actualizar (requiere auth editor). Body: campos del banner.

## Subida de imágenes

- `POST /api/upload/` — Multipart `file`. Devuelve `{ "url": "..." }`. Requiere auth editor. Máximo 6 MB; imagen real, redimensionada a máx. 1200 px y convertida a WebP calidad 80. Formatos: jpg, png y webp.
- `GET /api/upload/uploads/<filename>` — Sirve la imagen (solo almacenamiento local).

## Códigos de estado

`200` correcto · `201` creado · `400` datos inválidos · `401` no autenticado · `403` sin permisos · `404` no encontrado.
