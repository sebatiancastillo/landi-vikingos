# Despliegue en PythonAnywhere (plan gratuito)

Esta guía publica la tienda pública, el panel de administración y la API en un
solo servicio Flask. No necesitas dominio propio ni servicios adicionales.

> Estado: instrucciones de preparación. La publicación real se hace cuando
> confirmes la cuenta y se pulse **Reload** en la pestaña Web de PythonAnywhere.

## Compatibilidad y límites

Plan **Beginner / gratuito** verificado en documentación oficial:

- 1 web app con 1 worker.
- 512 MiB de disco.
- 100 CPU-seconds/día para consolas y tareas (no cuentan los requests web).
- 2 consolas web, sin SSH, sin MySQL y sin tareas programadas en cuentas nuevas.
- URL: `https://TU-USUARIO.pythonanywhere.com/`. No incluye dominio propio.
- HTTPS gratuito en esa URL.
- Ancho de banda “bajo”, sin garantía: adecuado para prueba o tráfico pequeño.
- La web app se apaga después de **1 mes si no se renueva**. PythonAnywhere envía
  un correo para reactivarla; los archivos no se borran.
- Internet saliente está limitado por una lista de sitios permitidos. GitHub y
  Cloudinary están permitidos. Las fotos de Unsplash las carga el navegador del
  visitante, no el servidor.

Fuentes: [precios](https://www.pythonanywhere.com/pricing/),
[features gratuitas](https://help.pythonanywhere.com/pages/FreeAccountsFeatures/),
[Flask](https://help.pythonanywhere.com/pages/Flask/),
[bases de datos](https://help.pythonanywhere.com/pages/KindsOfDatabases/),
[caducidad](https://blog.pythonanywhere.com/129/).

## Datos persistentes

- `database/artemadera.db`: productos, categorías, banner y usuarios admin.
- `backend/uploads/`: imágenes subidas desde el panel.

Ambas rutas están ignoradas por Git (`git pull` no las sobrescribe). Se conservan
mientras no elimines o vuelvas a crear la carpeta del proyecto. Haz copias de
seguridad de esos dos elementos antes de cambios importantes.

PythonAnywhere desaconseja SQLite para producción de alto tráfico por su
sistema de archivos en red. Con 1 worker y tráfico bajo es suficiente; para
crecer, migrar a Postgres/MySQL sería el siguiente paso.

## 1. Crear la cuenta

Registro: <https://www.pythonanywhere.com/registration/register/beginner/>.

Si usas la región europea, entra por `https://eu.pythonanywhere.com/`; tu URL
será `https://TU-USUARIO.eu.pythonanywhere.com/`.

## 2. Descargar el código e instalar dependencias

Abre un **Bash console** desde la pestaña Consoles y ejecuta:

```bash
cd ~
git clone https://github.com/sebatiancastillo/landi-vikingos.git landi-vikingos
cd landi-vikingos
mkvirtualenv --python=/usr/bin/python3.13 vikingos
pip install -r requirements.txt
```

Si `python3.13` no está disponible, usa otra versión supported y selecciona la
misma en la configuración Web.

## 3. Crear el archivo `.env`

En la raíz de `~/landi-vikingos`, crea `.env` desde la pestaña Files o desde el
Bash console. Sustituye los marcadores por tus propios valores:

```env
FLASK_DEBUG=0
SECRET_KEY=VALOR_LARGO_Y_ALEATORIO
ADMIN_USER=admin
ADMIN_PASSWORD=CONTRASEÑA_LARGA
SESSION_COOKIE_SAMESITE=Lax
SESSION_COOKIE_SECURE=1
STORAGE_BACKEND=local
```

No subas `.env` a Git ni lo compartas. Define `ADMIN_PASSWORD` **antes del
primer arranque**: el administrador solo se crea si la tabla está vacía; cambiar
la variable después no modifica una contraseña ya guardada.

## 4. Configurar la web app

En la pestaña **Web**:

1. **Add a new web app**.
2. Elegir **Manual configuration**.
3. Elegir la misma versión de Python del virtualenv.
4. Dominio: `TU-USUARIO.pythonanywhere.com`.
5. En **Virtualenv**, poner:

```text
/home/TU-USUARIO/.virtualenvs/vikingos
```

6. Abrir el archivo WSGI desde el enlace de la pestaña Web y dejar:

```python
import sys

project_home = '/home/TU-USUARIO/landi-vikingos'
if project_home not in sys.path:
    sys.path.insert(0, project_home)

from backend.main import app as application
```

El módulo `backend.main` carga automáticamente `.env` desde la raíz del
proyecto, por lo que no hace falta repetir `load_dotenv` en el WSGI.

7. Opcional: en **Static files**, mapear:

```text
/assets/  →  /home/TU-USUARIO/landi-vikingos/frontend/assets
```

Esto descarga trabajo del worker. No es obligatorio: Flask ya sirve esos
archivos.

## 5. Publicar y verificar

Solo cuando la configuración esté revisada, pulsa **Reload** en la pestaña Web.

Comprobar:

```text
https://TU-USUARIO.pythonanywhere.com/
https://TU-USUARIO.pythonanywhere.com/pages/productos.html
https://TU-USUARIO.pythonanywhere.com/admin/login.html
https://TU-USUARIO.pythonanywhere.com/api/productos/
```

Lista de verificación:

- El inicio muestra los 12 productos sembrados.
- El panel acepta el usuario/contraseña definidos en `.env`.
- Un cambio de banner aparece en el inicio.
- Tras pulsar **Reload** otra vez, el banner y los productos siguen ahí.
- El enlace de WhatsApp contiene `573224502005`.

## Actualizaciones futuras

```bash
cd ~/landi-vikingos
git pull origin main
```

Después de `git pull`, pulsa **Reload** en la pestaña Web. La base de datos y
`backend/uploads/` no se modifican porque están ignorados por Git.

Renueva la web app cuando llegue el correo mensual de PythonAnywhere; si se
apaga, vuelve a activarla desde la pestaña Web sin perder archivos.
