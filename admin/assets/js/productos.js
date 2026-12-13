/* Vikingos Admin — Productos */
let editingId = null;

async function loadCategories() {
  const res = await fetch(API_BASE + '/api/categorias/', { credentials: 'include' });
  const cats = res.ok ? await res.json() : [];
  const sel = document.getElementById('pCategoria');
  sel.innerHTML = cats.map(c => `<option value="${escapeHtml(c.slug)}">${escapeHtml(c.nombre)}</option>`).join('');
  if (cats.length === 0) {
    // fallback: categorías por defecto
    const defaults = ['muebles-flotantes','muebles-personalizados','servicios','decoracion'];
    sel.innerHTML = defaults.map(c => `<option value="${c}">${c}</option>`).join('');
  }
}

async function loadProducts() {
  const tbody = document.getElementById('productTable');
  tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ad-muted)">Cargando...</td></tr>';
  const all = [];
  for (const st of ['draft','published','archived']) {
    const res = await fetch(API_BASE + '/api/productos/?estado=' + st, { credentials: 'include' });
    if (res.ok) all.push(...await res.json());
  }
  if (all.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ad-muted)">Sin productos</td></tr>';
    return;
  }
  tbody.innerHTML = all.map(p => `
    <tr>
      <td>${escapeHtml(p.nombre)}${p.demo ? ' <span class="ad-badge ad-badge-demo">Demo</span>' : ''}</td>
      <td>${escapeHtml(p.categoria)}</td>
      <td>${p.precio != null ? '$' + p.precio.toLocaleString() : '-'}</td>
      <td>${badgeEstado(p.estado)}</td>
      <td>
        <button class="ad-btn ad-btn-secondary ad-btn-sm" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i></button>
        <button class="ad-btn ad-btn-danger ad-btn-sm" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openProductModal(product = null) {
  editingId = product ? product.id : null;
  document.getElementById('modalTitle').textContent = product ? 'Editar producto' : 'Nuevo producto';
  document.getElementById('productId').value = product ? product.id : '';
  document.getElementById('pNombre').value = product ? product.nombre : '';
  document.getElementById('pDescripcion').value = product ? (product.descripcion || '') : '';
  document.getElementById('pPrecio').value = product && product.precio != null ? product.precio : '';
  document.getElementById('pMateriales').value = product && product.materiales ? (Array.isArray(product.materiales) ? product.materiales.join(', ') : product.materiales) : '';
  document.getElementById('pDimensiones').value = product ? (product.dimensiones || '') : '';
  document.getElementById('pAcabados').value = product && product.acabados ? (Array.isArray(product.acabados) ? product.acabados.join(', ') : product.acabados) : '';
  document.getElementById('pImagenUrl').value = product ? (product.imagen || '') : '';
  document.getElementById('pGaleria').value = product && product.galeria ? (Array.isArray(product.galeria) ? product.galeria.join(', ') : product.galeria) : '';
  document.getElementById('pEstado').value = product ? (product.estado || 'draft') : 'draft';
  document.getElementById('pDestacado').checked = product ? !!product.destacado : false;
  document.getElementById('pDemo').checked = product ? !!product.demo : false;
  document.getElementById('pSubcategoria').value = product ? (product.subcategoria || '') : '';
  const preview = document.getElementById('pPreview');
  if (product && product.imagen) { preview.src = assetUrl(product.imagen); preview.style.display = 'block'; }
  else { preview.style.display = 'none'; }
  // set category
  setTimeout(() => {
    if (product) document.getElementById('pCategoria').value = product.categoria;
  }, 0);
  openModal('productModal');
}

async function editProduct(id) {
  const res = await fetch(API_BASE + '/api/productos/' + id, { credentials: 'include' });
  if (!res.ok) { showToast('Error al cargar producto'); return; }
  const product = await res.json();
  openProductModal(product);
}

async function saveProduct() {
  const id = document.getElementById('productId').value;
  const materiales = document.getElementById('pMateriales').value.split(',').map(s=>s.trim()).filter(Boolean);
  const acabados = document.getElementById('pAcabados').value.split(',').map(s=>s.trim()).filter(Boolean);
  const galeria = document.getElementById('pGaleria').value.split(',').map(s=>s.trim()).filter(Boolean);
  const precioRaw = document.getElementById('pPrecio').value;
  const payload = {
    nombre: document.getElementById('pNombre').value.trim(),
    categoria: document.getElementById('pCategoria').value,
    subcategoria: document.getElementById('pSubcategoria').value.trim() || null,
    descripcion: document.getElementById('pDescripcion').value.trim(),
    precio: precioRaw === '' ? null : Number(precioRaw),
    materiales: materiales.length ? materiales : null,
    dimensiones: document.getElementById('pDimensiones').value.trim() || null,
    acabados: acabados.length ? acabados : null,
    imagen: document.getElementById('pImagenUrl').value.trim() || null,
    galeria: galeria.length ? galeria : null,
    estado: document.getElementById('pEstado').value,
    destacado: document.getElementById('pDestacado').checked,
    demo: document.getElementById('pDemo').checked
  };

  // Upload image if file selected
  const fileInput = document.getElementById('pImagenFile');
  if (fileInput.files && fileInput.files[0]) {
    try {
      const url = await uploadImage(fileInput.files[0]);
      payload.imagen = url;
      document.getElementById('pImagenUrl').value = url;
      const preview = document.getElementById('pPreview');
      preview.src = assetUrl(url);
      preview.style.display = 'block';
    } catch (err) {
      showToast(err.message);
      return;
    }
  }

  if (!payload.nombre || !payload.categoria) {
    showToast('Nombre y categoría son obligatorios');
    return;
  }

  const method = id ? 'PUT' : 'POST';
  const url = id ? API_BASE + '/api/productos/' + id : API_BASE + '/api/productos/';
  const res = await fetch(url, {
    method, credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    showToast(err.error || 'Error al guardar');
    return;
  }
  showToast('Producto guardado ✓');
  closeModal('productModal');
  loadProducts();
}

async function deleteProduct(id) {
  if (!confirm('¿Eliminar este producto permanentemente?')) return;
  const res = await fetch(API_BASE + '/api/productos/' + id, { method: 'DELETE', credentials: 'include' });
  if (res.ok) {
    showToast('Producto eliminado');
    loadProducts();
  } else {
    const err = await res.json().catch(() => ({}));
    showToast(err.error || 'Error al eliminar');
  }
}

// Preview image on file select
document.addEventListener('DOMContentLoaded', () => {
  const fi = document.getElementById('pImagenFile');
  if (fi) {
    fi.addEventListener('change', (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const preview = document.getElementById('pPreview');
      preview.src = URL.createObjectURL(f);
      preview.style.display = 'block';
    });
  }
});

// Init
(async () => {
  const user = await checkAuth();
  if (!user) return;
  await loadCategories();
  await loadProducts();
})();