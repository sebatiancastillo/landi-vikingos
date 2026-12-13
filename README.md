# Vikingos — Tienda virtual

Catálogo de carpintería, diseño y funcionalidad. Incluye sitio público, carrito
con cotización por WhatsApp y panel de administración con autenticación.

## Stack

- **Frontend:** HTML, CSS y JavaScript vanilla.
- **Backend:** Flask + Flask-Login + Flask-CORS.
- **Base de datos:** SQLite en desarrollo. La estructura está preparada para
  migrar a PostgreSQL/Supabase o Neon.
- **Imágenes:** archivos locales en `backend/uploads/` (Cloudinary opcional).
- **Tests:** pytest para endpoints de seguridad, auth y subida.

## Inicio rápido (Windows)

Se necesitan **dos terminales**.

### 1. Backend

```powershell
cd backend
python -m pip install -r ..\requirements.txt
python main.py
```

Antes de arrancar, crea `.env` en la raíz con `SECRET_KEY` y `ADMIN_PASSWORD`.
En producción, `backend/main.py` exige ambos valores y no usa `admin123` por defecto.

La API queda en `http://localhost:5000`.

### 2. Frontend

Desde la raíz del proyecto:

```powershell
python -m http.server 8010
```

Abre:

- Tienda: `http://localhost:8010/frontend/index.html`
- Catálogo: `http://localhost:8010/frontend/pages/productos.html`
- Admin: `http://localhost:8010/admin/login.html`

Credenciales iniciales del panel:

- Usuario: `admin`
- Contraseña: la definida en `ADMIN_PASSWORD` del `.env`.

> Cambia la contraseña antes de publicar el sitio en internet.

## Qué incluye

- Catálogo público con productos publicados, filtros por categoría, búsqueda,
  modal de detalle y enlaces compartibles (`?product=ID`).
- Carrito persistente en `localStorage`; el pedido se envía por WhatsApp con
  nombre, código y precio de cada producto.
- Panel admin con login, dashboard, CRUD de productos, categorías, banner
  editable y subida de imágenes.
- Productos demo ocultos del catálogo público mediante `hideDemo`.
- Identidad visual Vikingos: azul `#0F172A`, ámbar `#D97706`, dorado `#F59E0B`.
- Datos iniciales: 4 categorías y 12 productos publicados, cargados una sola vez.

## Cómo funciona la conexión con la API

`frontend/assets/js/data.js` y `admin/assets/js/admin.js` detectan el entorno:

- En desarrollo (`:8010`, `:5501` o `:3000`) llaman a
  `http://<mismo-host>:5000`.
- En producción usan rutas relativas, salvo que se defina `window.API_BASE`.

Si abres el sitio desde otro equipo de la red local, usa la IP del equipo que
ejecuta el backend. Por ejemplo:

```text
http://192.168.0.122:8010/frontend/index.html
```

La API responderá en `http://192.168.0.122:5000`. En desarrollo, CORS permite
`localhost`, `127.0.0.1` y rangos de red privada (`192.168.x.x`, `10.x.x.x`,
`172.16.x.x`–`172.31.x.x`).

## Variables de entorno

Copia `.env.example` a `.env` en la raíz si necesitas cambiar valores:

```powershell
Copy-Item .env.example .env
```

- `SECRET_KEY`: clave de sesión de Flask. Obligatoria en producción.
- `ADMIN_USER` / `ADMIN_PASSWORD`: credenciales del administrador inicial.
- `ALLOWED_ORIGINS`: orígenes permitidos por CORS, separados por coma.
- `FLASK_DEBUG`: `1` para desarrollo, `0` para producción.
- `STORAGE_BACKEND`: `local` (por defecto) o `cloudinary`.
- `CLOUDINARY_*`: credenciales si se usa Cloudinary.
- `SESSION_COOKIE_SAMESITE` y `SESSION_COOKIE_SECURE`: ajustes de cookie para
  producción con frontend y API en dominios distintos.

## Tests

```powershell
cd backend
python -m pytest tests -q
```

## Despliegue

Guía paso a paso para publicar en **PythonAnywhere** (plan gratuito):
[`docs/pythonanywhere.md`](docs/pythonanywhere.md).

Incluye: clonado del repo, virtualenv, `.env` de producción, configuración del
WSGI, archivos estáticos, verificación, backups y solución de problemas.
Plantilla WSGI lista para copiar: [`docs/pythonanywhere_wsgi.py`](docs/pythonanywhere_wsgi.py).

> El despliegue se ejecuta únicamente con aprobación explícita del dueño.

## Estructura

```text
frontend/         Sitio público
  assets/         CSS, JS, logos e imágenes
  components/     Header y footer compartidos
  pages/          Catálogo, carrito y contacto
admin/            Panel de administración
backend/          API Flask
  app/            Controladores, modelos y servicios
  uploads/        Imágenes subidas (no se versionan)
database/         schema.sql y base SQLite local
docs/             Documentación técnica
```

## Notas

- La base de datos se crea y actualiza al iniciar `backend/main.py`.
- Los productos solo aparecen en el catálogo público si están `published`,
  activos y tienen precio. Para publicar desde el admin también se exige imagen.
- El sitio **no procesa pagos**: el checkout abre una conversación de WhatsApp.
- Despliegue preparado para PythonAnywhere: ver
  [`docs/pythonanywhere.md`](docs/pythonanywhere.md). Aún no publicado.
