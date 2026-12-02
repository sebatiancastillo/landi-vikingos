"""Abstracción de almacenamiento de imágenes: local o Cloudinary."""
import os
import uuid
from pathlib import Path

ALLOWED_EXT = {'.jpg', '.jpeg', '.png', '.webp'}
MAX_SIZE = 5 * 1024 * 1024  # 5MB


def _allowed(filename):
    return Path(filename).suffix.lower() in ALLOWED_EXT


def save_local(file_storage):
    """Guarda en backend/uploads/ y devuelve URL relativa servida por Flask."""
    if not file_storage or not file_storage.filename:
        return None
    if not _allowed(file_storage.filename):
        return None
    file_storage.seek(0, 2)
    size = file_storage.tell()
    file_storage.seek(0)
    if size > MAX_SIZE:
        return None
    ext = Path(file_storage.filename).suffix.lower()
    name = f"{uuid.uuid4().hex}{ext}"
    upload_dir = Path(__file__).resolve().parent.parent.parent / 'uploads'
    upload_dir.mkdir(parents=True, exist_ok=True)
    dest = upload_dir / name
    file_storage.save(str(dest))
    return f"/api/upload/uploads/{name}"


def save_cloudinary(file_storage):
    """Sube a Cloudinary y devuelve URL segura."""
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
    if not _allowed(file_storage.filename):
        return None
    try:
        result = cloudinary.uploader.upload(file_storage, folder='vikingos')
        return result.get('secure_url')
    except Exception:
        return None


def save_image(file_storage):
    backend = os.environ.get('STORAGE_BACKEND', 'local').lower()
    if backend == 'cloudinary':
        url = save_cloudinary(file_storage)
        if url:
            return url
    return save_local(file_storage)