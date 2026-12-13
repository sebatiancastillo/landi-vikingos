"""Blueprint de autenticación para el panel admin."""
from flask import Blueprint, request, jsonify
from flask_login import login_user, logout_user, login_required, current_user
from backend.app.services.auth import authenticate, ensure_default_admin, get_admin_by_id
from backend.app.services.rate_limit import limiter

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/login', methods=['POST'])
@limiter.limit('5 per minute')
def login():
    data = request.get_json(silent=True) or {}
    username = (data.get('username') or '').strip()
    password = data.get('password') or ''
    if not username or not password:
        return jsonify({'error': 'Usuario y contraseña requeridos'}), 400
    admin = authenticate(username, password)
    if not admin:
        return jsonify({'error': 'Credenciales inválidas'}), 401
    login_user(admin, remember=True)
    return jsonify({'status': 'ok', 'user': admin.to_dict()})


@auth_bp.route('/logout', methods=['POST'])
@login_required
def logout():
    logout_user()
    return jsonify({'status': 'ok'})


@auth_bp.route('/me', methods=['GET'])
def me():
    if current_user.is_authenticated:
        return jsonify({'authenticated': True, 'user': current_user.to_dict()})
    return jsonify({'authenticated': False}), 401