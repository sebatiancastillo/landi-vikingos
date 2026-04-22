import sys
import os

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from flask import Flask, jsonify
from backend.config.database import init_db
from backend.app.controllers.productos import productos_bp
from backend.app.controllers.pedidos import pedidos_bp

app = Flask(__name__)
app.config['SECRET_KEY'] = 'artemadera-secret-key-2026'

@app.route('/')
def index():
    return jsonify({
        'name': 'Artemadera API',
        'version': '1.0.0',
        'status': 'running'
    })

app.register_blueprint(productos_bp, url_prefix='/api/productos')
app.register_blueprint(pedidos_bp, url_prefix='/api/pedidos')

if __name__ == '__main__':
    init_db()
    app.run(debug=True, host='0.0.0.0', port=5000)