"""Servicio de autenticación: carga de usuarios y verificación de credenciales."""
import os
from werkzeug.security import generate_password_hash, check_password_hash

from backend.config.database import get_db_connection
from backend.app.models.admin import Admin


def get_admin_by_id(admin_id):
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM admins WHERE id = ?', (admin_id,)).fetchone()
    conn.close()
    if row:
        return Admin(row['id'], row['username'], row['password_hash'], row['role'])
    return None


def get_admin_by_username(username):
    conn = get_db_connection()
    row = conn.execute('SELECT * FROM admins WHERE username = ?', (username,)).fetchone()
    conn.close()
    if row:
        return Admin(row['id'], row['username'], row['password_hash'], row['role'])
    return None


def authenticate(username, password):
    admin = get_admin_by_username(username)
    if admin and check_password_hash(admin.password_hash, password):
        return admin
    return None


def create_admin(username, password, role='admin'):
    conn = get_db_connection()
    try:
        conn.execute(
            'INSERT INTO admins (username, password_hash, role) VALUES (?, ?, ?)',
            (username, generate_password_hash(password), role)
        )
        conn.commit()
    except Exception:
        conn.close()
        return None
    row = conn.execute('SELECT * FROM admins WHERE username = ?', (username,)).fetchone()
    conn.close()
    if row:
        return Admin(row['id'], row['username'], row['password_hash'], row['role'])
    return None


def ensure_default_admin():
    """Crea un admin inicial si no existe ninguno."""
    conn = get_db_connection()
    count = conn.execute('SELECT COUNT(*) FROM admins').fetchone()[0]
    conn.close()
    if count == 0:
        username = os.environ.get('ADMIN_USER', 'admin')
        password = os.environ.get('ADMIN_PASSWORD')
        if not password:
            return None
        return create_admin(username, password, 'admin')
    return None


from functools import wraps
from flask import jsonify
from flask_login import current_user


def role_required(role):
    def decorator(f):
        @wraps(f)
        def wrapped(*args, **kwargs):
            if not current_user.is_authenticated:
                return jsonify({'error': 'No autenticado'}), 401
            if current_user.role != role and current_user.role != 'admin':
                return jsonify({'error': 'Sin permisos'}), 403
            return f(*args, **kwargs)
        return wrapped
    return decorator