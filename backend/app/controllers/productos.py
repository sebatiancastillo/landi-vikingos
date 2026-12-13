"""Blueprint de productos: lectura pública + CRUD administrativo."""
import json
from flask import Blueprint, jsonify, request
from flask_login import current_user, login_required

from backend.config.database import get_db_connection
from backend.app.services.auth import role_required

productos_bp = Blueprint('productos', __name__)

CAMPOS = ['sku', 'nombre', 'descripcion', 'categoria', 'subcategoria', 'precio',
          'moneda', 'materiales', 'dimensiones', 'acabados', 'imagen', 'galeria',
          'estado', 'destacado', 'demo', 'activo']


def _row_to_dict(row):
    d = dict(row)
    for k in ('materiales', 'acabados', 'galeria'):
        if d.get(k):
            try:
                d[k] = json.loads(d[k])
            except (json.JSONDecodeError, TypeError):
                pass
    return d


@productos_bp.route('/', methods=['GET'])
def get_productos():
    conn = get_db_connection()
    estado = request.args.get('estado')
    if estado:
        if estado not in ('draft', 'published', 'archived'):
            conn.close()
            return jsonify({'error': 'Estado inválido'}), 400
        if not current_user.is_authenticated or current_user.role not in ('admin', 'editor'):
            conn.close()
            return jsonify({'error': 'No autenticado'}), 401
        rows = conn.execute('SELECT * FROM productos WHERE estado = ? ORDER BY id DESC', (estado,)).fetchall()
    else:
        rows = conn.execute(
            "SELECT * FROM productos WHERE activo = 1 AND estado = 'published' "
            "AND precio IS NOT NULL AND precio > 0 "
            "ORDER BY destacado DESC, id ASC"
        ).fetchall()
    productos = [_row_to_dict(r) for r in rows]
    conn.close()
    return jsonify(productos)


@productos_bp.route('/<int:pid>', methods=['GET'])
def get_producto(pid):
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    if not row:
        conn.close()
        return jsonify({'error': 'Producto no encontrado'}), 404
    if row['estado'] in ('draft', 'archived') and not (
        current_user.is_authenticated and current_user.role in ('admin', 'editor')
    ):
        conn.close()
        return jsonify({'error': 'Producto no encontrado'}), 404
    conn.close()
    return jsonify(_row_to_dict(row))


@productos_bp.route('/', methods=['POST'])
@login_required
@role_required('editor')
def create_producto():
    data = request.get_json(silent=True) or {}
    nombre = (data.get('nombre') or '').strip()
    categoria = (data.get('categoria') or '').strip()
    if not nombre or not categoria:
        return jsonify({'error': 'Nombre y categoría son obligatorios'}), 400
    estado = data.get('estado', 'draft')
    if estado not in ('draft', 'published', 'archived'):
        estado = 'draft'
    if estado == 'published':
        if data.get('precio') is None:
            return jsonify({'error': 'Un producto publicado requiere precio'}), 400
        if not data.get('imagen'):
            return jsonify({'error': 'Un producto publicado requiere imagen'}), 400

    conn = get_db_connection()
    cur = conn.execute(
        """INSERT INTO productos (sku, nombre, descripcion, categoria, subcategoria, precio, moneda,
           materiales, dimensiones, acabados, imagen, galeria, estado, destacado, demo, activo)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
        (
            data.get('sku'), nombre, data.get('descripcion'), categoria, data.get('subcategoria'),
            data.get('precio'), data.get('moneda', 'COP'),
            json.dumps(data.get('materiales')) if data.get('materiales') is not None else None,
            data.get('dimensiones'),
            json.dumps(data.get('acabados')) if data.get('acabados') is not None else None,
            data.get('imagen'),
            json.dumps(data.get('galeria')) if data.get('galeria') is not None else None,
            estado, 1 if data.get('destacado') else 0, 1 if data.get('demo') else 0,
            0 if data.get('activo') is False else 1,
        )
    )
    conn.commit()
    pid = cur.lastrowid
    row = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    conn.close()
    return jsonify(_row_to_dict(row)), 201


@productos_bp.route('/<int:pid>', methods=['PUT'])
@login_required
@role_required('editor')
def update_producto(pid):
    data = request.get_json(silent=True) or {}
    conn = get_db_connection()
    existing = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Producto no encontrado'}), 404

    fields = []
    values = []
    for col in CAMPOS:
        if col in data:
            val = data[col]
            if col in ('materiales', 'acabados', 'galeria') and val is not None:
                val = json.dumps(val)
            if col in ('destacado', 'demo', 'activo'):
                val = 1 if val else 0
            fields.append(f'{col} = ?')
            values.append(val)
    if not fields:
        conn.close()
        return jsonify({'error': 'Nada que actualizar'}), 400

    # Validar publicación
    new_estado = data.get('estado', existing['estado'])
    if new_estado == 'published':
        precio = data.get('precio', existing['precio'])
        imagen = data.get('imagen', existing['imagen'])
        if not precio or not imagen:
            conn.close()
            return jsonify({'error': 'Para publicar se requiere precio e imagen'}), 400
    fields.append('updated_at = CURRENT_TIMESTAMP')
    values.append(pid)
    conn.execute(f"UPDATE productos SET {', '.join(fields)} WHERE id = ?", values)
    conn.commit()
    row = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    conn.close()
    return jsonify(_row_to_dict(row))


@productos_bp.route('/<int:pid>', methods=['DELETE'])
@login_required
@role_required('admin')
def delete_producto(pid):
    conn = get_db_connection()
    existing = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Producto no encontrado'}), 404
    conn.execute('DELETE FROM productos WHERE id = ?', (pid,))
    conn.commit()
    conn.close()
    return jsonify({'status': 'deleted'}), 200


@productos_bp.route('/<int:pid>/estado', methods=['PATCH'])
@login_required
@role_required('editor')
def change_estado(pid):
    data = request.get_json(silent=True) or {}
    estado = data.get('estado')
    if estado not in ('draft', 'published', 'archived'):
        return jsonify({'error': 'Estado inválido'}), 400
    conn = get_db_connection()
    existing = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Producto no encontrado'}), 404
    if estado == 'published':
        row = conn.execute('SELECT precio, imagen FROM productos WHERE id = ?', (pid,)).fetchone()
        if not row['precio'] or not row['imagen']:
            conn.close()
            return jsonify({'error': 'Para publicar se requiere precio e imagen'}), 400
    conn.execute("UPDATE productos SET estado = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", (estado, pid))
    conn.commit()
    row = conn.execute('SELECT * FROM productos WHERE id = ?', (pid,)).fetchone()
    conn.close()
    return jsonify(_row_to_dict(row))