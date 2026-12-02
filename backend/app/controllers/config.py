"""Blueprint de configuración (banner de bienvenida, textos)."""
from flask import Blueprint, jsonify, request
from flask_login import login_required

from backend.config.database import get_db_connection
from backend.app.services.auth import role_required

config_bp = Blueprint('config', __name__)

BANNER_KEYS = ['banner_imagen', 'banner_titulo', 'banner_texto', 'banner_boton', 'banner_destino', 'banner_activo']


@config_bp.route('/banner', methods=['GET'])
def get_banner():
    conn = get_db_connection()
    rows = conn.execute("SELECT key, value FROM config WHERE key IN ({})".format(','.join('?' * len(BANNER_KEYS))), BANNER_KEYS).fetchall()
    conn.close()
    data = {r['key']: r['value'] for r in rows}
    return jsonify(data)


@config_bp.route('/banner', methods=['PUT'])
@login_required
@role_required('editor')
def update_banner():
    data = request.get_json(silent=True) or {}
    conn = get_db_connection()
    for key in BANNER_KEYS:
        if key in data:
            val = data[key]
            if key == 'banner_activo':
                val = '1' if val else '0'
            conn.execute(
                "INSERT INTO config (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = ?, updated_at = CURRENT_TIMESTAMP",
                (key, str(val) if val is not None else None, str(val) if val is not None else None)
            )
    conn.commit()
    conn.close()
    return jsonify({'status': 'ok'})