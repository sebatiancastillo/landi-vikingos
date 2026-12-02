"""Blueprint de categorías."""
from flask import Blueprint, jsonify, request
from flask_login import login_required

from backend.config.database import get_db_connection
from backend.app.services.auth import role_required

categorias_bp = Blueprint('categorias', __name__)


@categorias_bp.route('/', methods=['GET'])
def get_categorias():
    conn = get_db_connection()
    activo = request.args.get('activo')
    if activo is not None:
        rows = conn.execute('SELECT * FROM categorias WHERE activo = ? ORDER BY orden, id', (1 if activo == '1' else 0,)).fetchall()
    else:
        rows = conn.execute('SELECT * FROM categorias ORDER BY orden, id').fetchall()
    conn.close()
    return jsonify([dict(r) for r in rows])


@categorias_bp.route('/', methods=['POST'])
@login_required
@role_required('editor')
def create_categoria():
    data = request.get_json(silent=True) or {}
    slug = (data.get('slug') or '').strip()
    nombre = (data.get('nombre') or '').strip()
    if not slug or not nombre:
        return jsonify({'error': 'Slug y nombre son obligatorios'}), 400
    conn = get_db_connection()
    try:
        cur = conn.execute(
            'INSERT INTO categorias (slug, nombre, orden, activo, parent_id) VALUES (?, ?, ?, ?, ?)',
            (slug, nombre, data.get('orden', 0), 1 if data.get('activo', True) else 0, data.get('parent_id'))
        )
        conn.commit()
        cid = cur.lastrowid
    except Exception as e:
        conn.close()
        return jsonify({'error': f'No se pudo crear: {e}'}), 400
    row = conn.execute('SELECT * FROM categorias WHERE id = ?', (cid,)).fetchone()
    conn.close()
    return jsonify(dict(row)), 201


@categorias_bp.route('/<int:cid>', methods=['PUT'])
@login_required
@role_required('editor')
def update_categoria(cid):
    data = request.get_json(silent=True) or {}
    conn = get_db_connection()
    existing = conn.execute('SELECT * FROM categorias WHERE id = ?', (cid,)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Categoría no encontrada'}), 404
    fields, values = [], []
    for col in ('slug', 'nombre', 'orden', 'activo', 'parent_id'):
        if col in data:
            val = data[col]
            if col == 'activo':
                val = 1 if val else 0
            fields.append(f'{col} = ?')
            values.append(val)
    if not fields:
        conn.close()
        return jsonify({'error': 'Nada que actualizar'}), 400
    values.append(cid)
    conn.execute(f"UPDATE categorias SET {', '.join(fields)} WHERE id = ?", values)
    conn.commit()
    row = conn.execute('SELECT * FROM categorias WHERE id = ?', (cid,)).fetchone()
    conn.close()
    return jsonify(dict(row))


@categorias_bp.route('/<int:cid>', methods=['DELETE'])
@login_required
@role_required('admin')
def delete_categoria(cid):
    conn = get_db_connection()
    existing = conn.execute('SELECT * FROM categorias WHERE id = ?', (cid,)).fetchone()
    if not existing:
        conn.close()
        return jsonify({'error': 'Categoría no encontrada'}), 404
    conn.execute('DELETE FROM categorias WHERE id = ?', (cid,))
    conn.commit()
    conn.close()
    return jsonify({'status': 'deleted'}), 200