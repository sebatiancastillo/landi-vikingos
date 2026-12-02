"""Modelo de administrador para Flask-Login."""
from flask_login import UserMixin


class Admin(UserMixin):
    def __init__(self, id, username, password_hash, role='editor'):
        self.id = id
        self.username = username
        self.password_hash = password_hash
        self.role = role

    def is_admin(self):
        return self.role == 'admin'

    def to_dict(self):
        return {'id': self.id, 'username': self.username, 'role': self.role}