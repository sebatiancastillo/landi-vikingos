from flask import Blueprint, jsonify

productos_bp = Blueprint('productos', __name__)

@productos_bp.route('/', methods=['GET'])
def get_productos():
    from backend.config.database import get_db_connection
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM productos WHERE activo = 1")
    productos = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return jsonify(productos)

@productos_bp.route('/<int:id>', methods=['GET'])
def get_producto(id):
    from backend.config.database import get_db_connection
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM productos WHERE id = ?", (id,))
    row = cursor.fetchone()
    conn.close()
    if row:
        return jsonify(dict(row))
    return jsonify({'error': 'Producto no encontrado'}), 404