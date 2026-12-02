/* Vikingos Admin — Banner */
async function loadBanner() {
  const res = await fetch(API_BASE + '/api/config/banner', { credentials: 'include' });
  const data = res.ok ? await res.json() : {};
  document.getElementById('bTitulo').value = data.banner_titulo || '';
  document.getElementById('bTexto').value = data.banner_texto || '';
  document.getElementById('bBoton').value = data.banner_boton || '';
  document.getElementById('bDestino').value = data.banner_destino || '';
  document.getElementById('bImagenUrl').value = data.banner_imagen || '';
  document.getElementById('bActivo').checked = data.banner_activo === '1' || data.banner_activo === true;
  const preview = document.getElementById('bPreview');
  if (data.banner_imagen) { preview.src = assetUrl(data.banner_imagen); preview.style.display = 'block'; }
}

async function saveBanner() {
  const fileInput = document.getElementById('bImagenFile');
  let imagenUrl = document.getElementById('bImagenUrl').value.trim() || null;
  if (fileInput.files && fileInput.files[0]) {
    try {
      imagenUrl = await uploadImage(fileInput.files[0]);
      document.getElementById('bImagenUrl').value = imagenUrl;
    } catch (err) { showToast(err.message); return; }
  }
  const payload = {
    banner_titulo: document.getElementById('bTitulo').value.trim() || null,
    banner_texto: document.getElementById('bTexto').value.trim() || null,
    banner_boton: document.getElementById('bBoton').value.trim() || null,
    banner_destino: document.getElementById('bDestino').value.trim() || null,
    banner_imagen: imagenUrl,
    banner_activo: document.getElementById('bActivo').checked
  };
  const res = await fetch(API_BASE + '/api/config/banner', {
    method: 'PUT', credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (res.ok) {
    showToast('Banner guardado ✓');
    const preview = document.getElementById('bPreview');
    if (imagenUrl) { preview.src = assetUrl(imagenUrl); preview.style.display = 'block'; }
  } else {
    const err = await res.json().catch(() => ({}));
    showToast(err.error || 'Error al guardar');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const fi = document.getElementById('bImagenFile');
  if (fi) {
    fi.addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const preview = document.getElementById('bPreview');
      preview.src = URL.createObjectURL(f);
      preview.style.display = 'block';
    });
  }
});

(async () => {
  const user = await checkAuth();
  if (!user) return;
  await loadBanner();
})();