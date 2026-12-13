import io
import os

import pytest

os.environ['FLASK_DEBUG'] = '1'
os.environ['SECRET_KEY'] = 'test-secret-key'
os.environ['ADMIN_USER'] = 'admin'
os.environ['ADMIN_PASSWORD'] = 'test-admin-password'

from backend.main import app  # noqa: E402
from backend.app.services.auth import create_admin  # noqa: E402
from backend.app.services.rate_limit import limiter  # noqa: E402


@pytest.fixture
def client():
    app.config['TESTING'] = True
    with app.test_client() as test_client:
        yield test_client


@pytest.fixture(autouse=True)
def _ensure_admin():
    limiter.reset()
    create_admin('test-admin-user', 'test-admin-password', 'admin')
    return None


def test_security_headers(client):
    res = client.get('/api')
    assert res.status_code == 200
    assert res.headers.get('X-Frame-Options') == 'DENY'
    assert res.headers.get('X-Content-Type-Options') == 'nosniff'
    assert res.headers.get('Referrer-Policy') == 'strict-origin-when-cross-origin'


def test_auth_me_requires_auth(client):
    res = client.get('/api/auth/me')
    assert res.status_code == 401


def test_login_rate_limit(client):
    for _ in range(5):
        res = client.post('/api/auth/login', json={'username': 'admin', 'password': 'wrong'})
        assert res.status_code == 401
    res = client.post('/api/auth/login', json={'username': 'admin', 'password': 'wrong'})
    assert res.status_code == 429


def test_upload_requires_auth(client):
    res = client.post(
        '/api/upload/',
        data={'file': (io.BytesIO(b'not-an-image'), 'test.txt')},
        content_type='multipart/form-data',
    )
    assert res.status_code == 401


def test_upload_editor_rejects_invalid_image(client):
    login = client.post('/api/auth/login', json={'username': 'test-admin-user', 'password': 'test-admin-password'})
    assert login.status_code == 200

    res = client.post(
        '/api/upload/',
        data={'file': (io.BytesIO(b'not-an-image'), 'test.png')},
        content_type='multipart/form-data',
    )
    assert res.status_code == 400


def test_product_status_requires_auth(client):
    res = client.get('/api/productos/?estado=draft')
    assert res.status_code == 401


def test_pedidos_endpoint_removed(client):
    res = client.get('/api/pedidos/')
    assert res.status_code == 404
