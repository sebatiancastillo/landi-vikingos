import sys
import os
import re

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
from dotenv import load_dotenv
load_dotenv(os.path.join(BASE_DIR, '.env'))

from flask import Flask, jsonify
from flask_login import LoginManager
from flask_cors import CORS

from backend.config.database import init_db, get_db_connection
from backend.app.services.auth import get_admin_by_id, ensure_default_admin
from backend.app.services.seed import seed_catalog
from backend.app.controllers.productos import productos_bp
from backend.app.controllers.pedidos import pedidos_bp
from backend.app.controllers.auth import auth_bp
from backend.app.controllers.upload import upload_bp
from backend.app.controllers.categorias import categorias_bp
from backend.app.controllers.config import config_bp

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'change-me-in-production')
app.config['SESSION_COOKIE_HTTPONLY'] = True
app.config['SESSION_COOKIE_SAMESITE'] = os.environ.get('SESSION_COOKIE_SAMESITE', 'Lax')
app.config['SESSION_COOKIE_SECURE'] = os.environ.get('SESSION_COOKIE_SECURE', '0') == '1'

# CORS: en desarrollo permite localhost y equipos de la red local (incluye el
# frontend servido en :8010 desde otra IP). En producción define ALLOWED_ORIGINS.
allowed_env = os.environ.get('ALLOWED_ORIGINS')
if allowed_env:
    allowed_origins = [o.strip() for o in allowed_env.split(',') if o.strip()]
else:
    allowed_origins = [
        re.compile(
            r'^http://(localhost|127\.0\.0\.1|192\.168\.\d{1,3}\.\d{1,3}|'
            r'10\.\d{1,3}\.\d{1,3}\.\d{1,3}|'
            r'172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})(?::\d+)?$',
            re.IGNORECASE
        )
    ]
CORS(app, supports_credentials=True, origins=allowed_origins)

# Flask-Login
login_manager = LoginManager()
login_manager.init_app(app)


@login_manager.user_loader
def load_user(user_id):
    return get_admin_by_id(int(user_id))


@app.route('/')
def index():
    return jsonify({
        'name': 'Vikingos API',
        'version': '1.0.0',
        'status': 'running'
    })


app.register_blueprint(productos_bp, url_prefix='/api/productos')
app.register_blueprint(pedidos_bp, url_prefix='/api/pedidos')
app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(upload_bp, url_prefix='/api/upload')
app.register_blueprint(categorias_bp, url_prefix='/api/categorias')
app.register_blueprint(config_bp, url_prefix='/api/config')


if __name__ == '__main__':
    init_db()
    ensure_default_admin()
    seed_catalog()
    debug = os.environ.get('FLASK_DEBUG', '0') == '1'
    app.run(debug=debug, host='0.0.0.0', port=5000)