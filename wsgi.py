"""Punto de entrada WSGI para producción (PythonAnywhere, Render, etc.).

Uso local:
    gunicorn backend.main:app

En PythonAnywhere, el archivo WSGI del web app puede importar:
    from backend.main import app as application
"""

import os
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
if BASE_DIR not in sys.path:
    sys.path.insert(0, BASE_DIR)

from backend.main import app as application  # noqa: E402,F401
