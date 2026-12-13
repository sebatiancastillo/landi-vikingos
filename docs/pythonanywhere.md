# Despliegue en PythonAnywhere (plan gratuito)

Esta guía publica la tienda pública, el panel de administración y la API en un
solo servicio Flask. No necesitas dominio propio ni servicios adicionales.

> **Estado:** preparación completa. La publicación real se hace cuando tengas la
> cuenta creada y pulses **Reload** en la pestaña Web de PythonAnywhere. Nada de
> esto se ejecuta automáticamente.

---

## 0. Antes de empezar (checklist local)

- [ ] Los últimos cambios están **commiteados y subidos** a `main` en GitHub.
      El despliegue clona el repositorio, así que si hay cambios sin subir, la
      versión publicada no los tendrá.
- [ ] Los tests pasan en local:

      ```powershell
      cd backend
      python -m pytest tests -q
      ```

      Resultado esperado: `7 passed`.
- [ ] Tienes una cuenta en <https://www.pythonanywhere.com/> (plan Beginner).

> **Importante — contenido:** `database/vikingos.db` y `backend/uploads/` están
> ignorados por Git. La producción arranca con los datos de demostración y sin
> las fotos que subiste en local. El banner y las imágenes se vuelven a cargar
> desde el panel de producción (o se migran manualmente, ver sección 8).

---

## 1. Crear la cuenta

Registro: <https://www.pythonanywhere.com/registration/register/beginner/>.

Si usas la región europea, entra por `https://eu.pythonanywhere.com/`; tu URL
será `https://vikingos.eu.pythonanywhere.com/`.

Anota tu **usuario**: lo necesitarás en todas las rutas (`vikingos`).

> Esta guía usa `vikingos` como usuario de ejemplo. Si al registrarte eliges
> otro, reemplaza `vikingos` por el tuyo en **todas** las rutas y URLs.

---

## 2. Clonar el código e instalar dependencias

Abre un **Bash console** desde la pestaña *Consoles* y ejecuta:

```bash
cd ~
git clone https://github.com/sebatiancastillo/landi-vikingos.git landi-vikingos
cd landi-vikingos
```

Crea el entorno virtual con la versión de Python disponible. Comprueba cuáles
hay con `ls /usr/bin/python3*` y usa la más reciente (3.13, 3.12 o 3.11):

```bash
mkvirtualenv --python=/usr/bin/python3.13 vikingos
pip install -r requirements.txt
```

Verifica que las dependencias cargan:

```bash
python -c "import flask, flask_login, flask_cors, flask_limiter, PIL, dotenv; print('dependencias OK')"
```

> Si `python3.13` no existe, usa la versión que sí aparezca y selecciona **esa
> misma versión** al crear la web app en el paso 4.

---

## 3. Crear el archivo `.env`

En la raíz de `~/landi-vikingos`, crea `.env` (pestaña *Files* → *New file*, o
con `nano .env` en la consola). **Nunca** lo subas a Git.

Genera una `SECRET_KEY` segura:

```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```

Contenido de `.env` (sustituye los valores):

```env
FLASK_DEBUG=0
SECRET_KEY=PEGA_AQUI_LA_CLAVE_GENERADA
ADMIN_USER=admin
ADMIN_PASSWORD=UNA_CONTRASENA_LARGA_Y_UNICA
ALLOWED_ORIGINS=https://vikingos.pythonanywhere.com
SESSION_COOKIE_SAMESITE=Lax
SESSION_COOKIE_SECURE=1
STORAGE_BACKEND=local
```

Notas:

- `ADMIN_PASSWORD` se usa **solo la primera vez**, cuando la tabla `admins` está
  vacía. Cambiarla después no modifica una contraseña ya creada.
- `ALLOWED_ORIGINS` debe ser el origen exacto (con `https://` y sin barra final).
- `SESSION_COOKIE_SECURE=1` exige HTTPS; PythonAnywhere lo proporciona.
- No definas `CLOUDINARY_*` si usas almacenamiento local.

---

## 4. Configurar la web app

En la pestaña **Web**:

1. **Add a new web app**.
2. Elegir **Manual configuration** (no "Flask" automático).
3. Elegir la **misma versión de Python** del virtualenv.
4. Dominio: `vikingos.pythonanywhere.com`.
5. En **Virtualenv**, poner:

   ```text
   /home/vikingos/.virtualenvs/vikingos
   ```

6. Abrir el archivo WSGI (enlace *WSGI configuration file*) y dejar exactamente:

   ```python
   import sys

   project_home = '/home/vikingos/landi-vikingos'
   if project_home not in sys.path:
       sys.path.insert(0, project_home)

   from backend.main import app as application
   ```

   > Plantilla lista para copiar: [`docs/pythonanywhere_wsgi.py`](pythonanywhere_wsgi.py).
   > `backend.main` carga `.env` y crea/actualiza la base de datos y el
   > administrador inicial al importarse.

7. **Opcional — Static files** (descarga trabajo del worker). Añade:

   | URL       | Directory                                        |
   |-----------|--------------------------------------------------|
   | `/assets/`| `/home/vikingos/landi-vikingos/frontend/assets` |
   | `/admin/assets/` | `/home/vikingos/landi-vikingos/admin/assets` |

   No es obligatorio: Flask ya sirve esos archivos correctamente.

---

## 5. Publicar y verificar

Solo cuando la configuración esté revisada, pulsa **Reload** en la pestaña Web.

Comprueba en el navegador:

```text
https://vikingos.pythonanywhere.com/
https://vikingos.pythonanywhere.com/pages/productos.html
https://vikingos.pythonanywhere.com/admin/login.html
https://vikingos.pythonanywhere.com/api/productos/
```

Prueba rápida de la API desde la consola:

```bash
curl -s https://vikingos.pythonanywhere.com/api/productos/ | head -c 300
```

Lista de verificación:

- [ ] El inicio carga sin errores y muestra los productos publicados.
- [ ] Un producto abre su modal y el enlace `?product=ID` funciona.
- [ ] El carrito envía a WhatsApp con el número `573224502005`.
- [ ] El panel acepta el usuario/contraseña definidos en `.env`.
- [ ] Subir una imagen desde el panel funciona y se ve en el catálogo.
- [ ] Un cambio de banner aparece en el inicio.
- [ ] Tras pulsar **Reload**, el banner, las fotos y los productos siguen ahí.
- [ ] Un producto en borrador **no** aparece en el catálogo público.

---

## 6. Actualizaciones futuras

```bash
cd ~/landi-vikingos
git pull origin main
```

Después de `git pull`, pulsa **Reload** en la pestaña Web. La base de datos y
`backend/uploads/` no se modifican porque están ignorados por Git.

---

## 7. Copias de seguridad

La base de datos y las fotos viven en el disco de PythonAnywhere. Haz copias
periódicas (por ejemplo, antes de cada actualización):

```bash
mkdir -p ~/backups
cp ~/landi-vikingos/database/vikingos.db ~/backups/vikingos-$(date +%F).db
tar -czf ~/backups/uploads-$(date +%F).tar.gz -C ~/landi-vikingos backend/uploads
```

Descarga esos archivos de vez en cuando desde la pestaña *Files*: el plan
gratuito no garantiza respaldos.

---

## 8. (Opcional) Migrar el contenido que ya tienes en local

Si quieres publicar el mismo catálogo, banner y fotos de tu equipo:

1. En local, detén el servidor y comprime `database/vikingos.db` +
   `backend/uploads/`.
2. Súbelos a `~/landi-vikingos` en PythonAnywhere (pestaña *Files* → *Upload*).
3. En la consola:

   ```bash
   cd ~/landi-vikingos
   ls database/ backend/uploads/   # comprobar que llegaron
   ```

4. Pulsa **Reload** y verifica que productos e imágenes coinciden.

> Hazlo justo después del primer despliegue, antes de empezar a editar en
> producción, para no pisar cambios.

---

## 9. Problemas comunes

| Síntoma | Causa probable | Solución |
|---|---|---|
| Error 500 al abrir el sitio | Falta `SECRET_KEY` o `ADMIN_PASSWORD`, o el WSGI no importa | Revisa el **error log** en la pestaña Web; completa `.env` y pulsa Reload |
| `ModuleNotFoundError: backend` | Ruta `project_home` incorrecta | Corrige el WSGI con `/home/vikingos/landi-vikingos` |
| `no such table: productos` | La base no se inicializó | En consola: `cd ~/landi-vikingos && python -c "import backend.main"` y Reload |
| Las fotos subidas dan 404/500 | Falta la carpeta o permisos | `mkdir -p ~/landi-vikingos/backend/uploads && chmod -R u+rwX ~/landi-vikingos/backend/uploads` |
| La sesión no se mantiene | Cookie `Secure` sin HTTPS o dominio distinto | Usa siempre `https://…pythonanywhere.com` y `ALLOWED_ORIGINS` exacto |
| Los cambios no aparecen | El worker no recargó | Pulsa **Reload** |
| La web “expiró” | Plan gratuito sin uso ~1 mes | Reactívala desde el correo o la pestaña Web; los archivos se conservan |

---

## 10. Límites del plan gratuito (resumen)

- 1 web app con 1 worker, 512 MiB de disco.
- 100 CPU-seconds/día para consolas y tareas (los requests web no cuentan).
- Sin SSH ni tareas programadas en cuentas nuevas.
- HTTPS gratuito en `https://vikingos.pythonanywhere.com/` (sin dominio propio).
- Ancho de banda “bajo”, sin garantía: suficiente para tráfico pequeño.
- La web app se apaga tras ~1 mes sin uso; los archivos **no** se borran.
- SQLite funciona con 1 worker y tráfico bajo. Para crecer, migrar a
  PostgreSQL/MySQL sería el siguiente paso.

Fuentes: [precios](https://www.pythonanywhere.com/pricing/),
[features gratuitas](https://help.pythonanywhere.com/pages/FreeAccountsFeatures/),
[Flask](https://help.pythonanywhere.com/pages/Flask/),
[bases de datos](https://help.pythonanywhere.com/pages/KindsOfDatabases/),
[caducidad](https://blog.pythonanywhere.com/129/).
