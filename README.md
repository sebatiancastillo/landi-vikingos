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
pip install -r requirements.txt

# 3. (Opcional) Cargar datos de ejemplo en la BD
# python -c "import sqlite3,pathlib; c=sqlite3.connect('database/artemadera.db'); c.executescript(pathlib.Path('database/seed.sql').read_text()); c.commit(); c.close()"

# 4. Ejecutar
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
## Despliegue (catalogo estatico)

El catalogo no necesita backend. Publica solo la carpeta rontend/:

### Netlify (recomendado, gratis)
1. Crea cuenta en https://netlify.com
2. Add new site -> Deploy manually -> arrastra la carpeta rontend/.
3. Obtienes una URL publica en segundos. 
etlify.toml ya configura el directorio.

### Vercel (gratis)
1. Crea cuenta en https://vercel.com
2. New Project -> importa el repo o sube la carpeta rontend/.
3. ercel.json ya configura el directorio de salida.

### GitHub Pages (gratis)
1. Crea una rama gh-pages con solo el contenido de rontend/.
2. Settings -> Pages -> Source: gh-pages branch.
