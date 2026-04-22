# Especificación del Proyecto - Artemadera

## 1. Información General

- **Nombre del proyecto:** Artemadera
- **Tipo:** Tienda virtual de artesanías en madera
- **Descripción:** E-commerce de piezas de madera artesanales feitas a mano en Medellín, Colombia
- **Target:** Usuarios que buscan productos artesanales en madera en Colombia
- **WhatsApp:** +57 300 735 4244

---

## 2. Funcionalidades Principales

### 2.1 Catálogo de Productos
- Lista de productos por categoría
- Filtros por tipo de madera
- Detalle de producto con imágenes
- Stock disponible

### 2.2 Cotizador Personalizado
- Selección de tipo de pieza
- Elección de madera
- Dimensiones personalizadas
- Cálculo de precio estimado
- Envío por WhatsApp

### 2.3 Carrito de Compras
- Agregar/eliminar productos
- Modificar cantidades
- Total estimado
- Checkout por WhatsApp

### 2.4 Panel de Administración
- Dashboard con estadísticas
- Gestión de productos
- Gestión de pedidos

---

## 3. Stack Tecnológico

| Capa | Tecnología |
|------|-------------|
| Frontend | HTML5, CSS3, JavaScript vanilla |
| Backend | Flask (Python) |
| Base de datos | SQLite |
| Despliegue | Local / Servidor compartido |

---

## 4. Flujo de Compra

```
1. Usuario visita el sitio
2. Explora el catálogo o usa el cotizador
3. Agrega productos al carrito
4. Finaliza pedido
5. recibe mensaje por WhatsApp con los detalles
6. El vendedor confirma y procesa el pedido
```

---

## 5. Categorías de Productos

- Marcos decorativos
- Repisas
- Bandejas
- Porta llaves
- Mesas auxiliares
- Personalizados

---

## 6. Tipos de Madera

- Pino (económico)
- Cedro (intermedio)
- Nogal (premium)
- Roble (premium+)

---

## 7. Integraciones

- **WhatsApp API:** Mensajes de pedido
- **Google Fonts:** Tipografías
- **Font Awesome:** Iconos

---

## 8. Requisitos No Funcionales

- Responsive design (móvil y desktop)
- Carga rápida (< 3 segundos)
- Navegadores soportados: Chrome, Firefox, Safari, Edge
- Accesibilidad básica