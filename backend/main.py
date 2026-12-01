import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Flask, jsonify
from backend.config.database import init_db
from backend.app.controllers.productos import productos_bp
from backend.app.controllers.pedidos import pedidos_bp

app = Flask(__name__)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'change-me-in-production')

@app.route('/')
def index():
    return jsonify({
        'name': 'Vikingos API',
        'version': '1.0.0',
        'status': 'running'
    })

app.register_blueprint(productos_bp, url_prefix='/api/productos')
app.register_blueprint(pedidos_bp, url_prefix='/api/pedidos')

if __name__ == '__main__':
    init_db()
    debug = os.environ.get('FLASK_DEBUG', '0') == '1'
    app.run(debug=debug, host='0.0.0.0', port=5000)