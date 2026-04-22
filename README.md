# Artemadera — Tienda Virtual

Tienda virtual de piezas artesanales en madera, desarrollada con una arquitectura moderna para facilitar el crecimiento y escalabilidad del proyecto.

## Estructura del Proyecto

```
tienda-virtual/
├── frontend/               # Interfaz visual (HTML/CSS/JS)
│   ├── assets/
│   │   ├── css/         # Estilos
│   │   ├── js/         # Scripts
│   │   ├── img/        # Imágenes
│   │   └── icons/      # Iconos
│   ├── components/     # Componentes reutilizables
│   ├── index.html      # Página principal
│   ├── productos.html # Catálogo
│   ├── carrito.html   # Carrito de compras
│   └── contacto.html # Contacto
│
├── backend/              # API (Flask)
│   ├── app/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── services/
│   │   └── routes/
│   ├── config/
│   │   └── database.py
│   ├── utils/
│   └── main.py         # Punto de entrada
│
├── database/            # Base de datos
│   └── schema.sql
│
├── admin/               # Panel de administración
│   ├── index.html
│   └── productos.html
│
└── docs/
    └── arquitectura.md
```

## Tecnologías

- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Backend**: Flask (Python)
- **Base de datos**: SQLite
- **WhatsApp**: Integración para pedidos

## Instalación

```bash
# 1. Crear entorno virtual
python -m venv venv
source venv/Scripts/activate  # Windows
# source venv/bin/activate   # Linux/Mac

# 2. Instalar dependencias
pip install flask

# 3. Ejecutar
cd backend
python main.py
```

## Características

- Catálogo de productos en madera
- Cotizador personalizado
- Carrito de compras
- Pedidos por WhatsApp
- Panel de administración
- Diseño responsive

## Contacto

- WhatsApp: +57 300 735 4244
- Email: hola@artemadera.co
- Medellín, Colombia