from flask import Blueprint, jsonify, request

pedidos_bp = Blueprint('pedidos', __name__)

@pedidos_bp.route('/', methods=['GET'])
def get_pedidos():
    from backend.config.database import get_db_connection
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM pedidos ORDER BY created_at DESC")
    pedidos = [dict(row) for row in cursor.fetchall()]
    conn.close()
    return jsonify(pedidos)

@pedidos_bp.route('/', methods=['POST'])
def create_pedido():
    from backend.config.database import get_db_connection
    data = request.get_json()
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO pedidos (cliente_nombre, cliente_telefono, cliente_email, total, notas) VALUES (?, ?, ?, ?, ?)",
        (data.get('nombre'), data.get('telefono'), data.get('email'), data.get('total'), data.get('notas'))
    )
    pedido_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return jsonify({'id': pedido_id, 'status': 'created'}), 201