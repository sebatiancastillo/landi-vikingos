"""Abstracción de almacenamiento de imágenes: local o Cloudinary."""
import os
import uuid
from io import BytesIO
from pathlib import Path

from PIL import Image

ALLOWED_EXT = {'.jpg', '.jpeg', '.png', '.webp'}
MAX_SIZE = 6 * 1024 * 1024  # 6MB
MAX_DIMENSION = 1200


def _allowed(filename):
    return Path(filename).suffix.lower() in ALLOWED_EXT


def _process_image(file_storage):
    """Valida que el archivo sea imagen real, redimensiona y convierte a WebP."""
    if not file_storage or not file_storage.filename:
        return None
    if not _allowed(file_storage.filename):
        return None
    file_storage.seek(0, 2)
    size = file_storage.tell()
    file_storage.seek(0)
    if size > MAX_SIZE:
        return None
    file_storage.seek(0)
    try:
        with Image.open(file_storage) as image:
            image.verify()
        file_storage.seek(0)
        with Image.open(file_storage) as image:
            image = image.convert('RGB')
            image.thumbnail((MAX_DIMENSION, MAX_DIMENSION))
            buffer = BytesIO()
            image.save(buffer, format='WEBP', quality=80)
            buffer.seek(0)
            return buffer
    except Exception:
        return None


def save_local(file_storage):
    """Guarda en backend/uploads/ como WebP y devuelve URL servida por Flask."""
    buffer = _process_image(file_storage)
    if buffer is None:
        return None
    name = f"{uuid.uuid4().hex}.webp"
    upload_dir = Path(__file__).resolve().parent.parent.parent / 'uploads'
    upload_dir.mkdir(parents=True, exist_ok=True)
    dest = upload_dir / name
    buffer.seek(0)
    dest.write_bytes(buffer.read())
    return f"/api/upload/uploads/{name}"


def save_cloudinary(file_storage):
    """Sube a Cloudinary y devuelve URL segura. Si falla, no se guarda local."""
    buffer = _process_image(file_storage)
    if buffer is None:
        return None
    try:
        import cloudinary
        import cloudinary.uploader
    except ImportError:
        return None
    cloudinary.config(
        cloud_name=os.environ.get('CLOUDINARY_CLOUD_NAME'),
        api_key=os.environ.get('CLOUDINARY_API_KEY'),
        api_secret=os.environ.get('CLOUDINARY_API_SECRET'),
    )
    if not os.environ.get('CLOUDINARY_CLOUD_NAME') or not os.environ.get('CLOUDINARY_API_KEY') or not os.environ.get('CLOUDINARY_API_SECRET'):
        return None
    try:
        result = cloudinary.uploader.upload(buffer, folder='vikingos')
        return result.get('secure_url')
    except Exception:
        return None


def save_image(file_storage):
    backend = (os.environ.get('STORAGE_BACKEND') or 'local').lower()
    if backend == 'cloudinary':
        return save_cloudinary(file_storage)
    return save_local(file_storage)
