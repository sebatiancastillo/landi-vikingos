# Changelog - Artemadera

All notable changes to this project will be documented in this file.

## [1.0.0] - 2026-04-19

### Added
- Estructura del proyecto organizada (frontend/backend/database/admin)
- Catálogo de productos con JavaScript vanilla
- Sistema de carrito de compras
- Cotizador personalizado con cálculo de precios
- Integración con WhatsApp para pedidos
- Panel de administración básico
- Documentación API (docs/api.md)
- Documentación de base de datos (docs/base-de-datos.md)
- Especificación del proyecto (SPEC.md)

### Frontend
- index.html - Página principal con hero, cómo funciona, catálogo, cotizador, reseñas
- productos.html - Catálogo completo de productos
- carrito.html - Carrito de compras
- contacto.html - Página de contacto
- Componentes reutilizables (navbar, footer)

### Backend
- API REST con Flask
- Endpoints para productos y pedidos
- Conexión a SQLite

### Database
- Schema con tablas: productos, pedidos, pedido_items
- Datos de ejemplo precargados

---

## [0.1.0] - Antes de reorganización

### Original
- Archivo único: catalogo.html
- Estilos en línea: estilos.css, catalogo.css
- JavaScript en: catalogo.js
- Ubicación original: vikingos/
