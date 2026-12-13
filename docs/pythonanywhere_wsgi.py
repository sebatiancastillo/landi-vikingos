"""Contenido para el archivo WSGI de la web app en PythonAnywhere.

Pasos:
1. En la pestaña Web, abre "WSGI configuration file".
2. Borra el contenido de ejemplo y pega TODO este archivo.
3. Reemplaza TU-USUARIO por tu usuario real de PythonAnywhere.
4. Guarda y pulsa Reload.

La app Flask carga `.env`, crea/actualiza la base de datos y siembra el
administrador inicial al importarse (operaciones idempotentes).
"""

import sys

project_home = '/home/TU-USUARIO/landi-vikingos'
if project_home not in sys.path:
    sys.path.insert(0, project_home)

from backend.main import app as application  # noqa: E402,F401
