"""Blueprint de subida de imágenes."""
from flask import Blueprint, request, jsonify, send_from_directory
from flask_login import login_required
import os

from backend.app.services.auth import role_required
from backend.app.services.storage import save_image

upload_bp = Blueprint('upload', __name__)


@upload_bp.route('/', methods=['POST'])
@login_required
@role_required('editor')
def upload():
    if 'file' not in request.files:
        return jsonify({'error': 'No se envió archivo'}), 400
    file = request.files['file']
    if not file or not file.filename:
        return jsonify({'error': 'Archivo vacío'}), 400
    url = save_image(file)
    if not url:
        return jsonify({'error': 'Tipo de archivo no permitido o muy grande (máx 5MB)'}), 400
    return jsonify({'url': url}), 201


@upload_bp.route('/uploads/<path:filename>', methods=['GET'])
def serve_upload(filename):
    upload_dir = os.path.join(os.path.dirname(__file__), '..', '..', 'uploads')
    upload_dir = os.path.abspath(upload_dir)
    return send_from_directory(upload_dir, filename)