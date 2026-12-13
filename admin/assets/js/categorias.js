/* Vikingos Admin — Categorías */
let editingCatId = null;

async function loadCats() {
  const tbody = document.getElementById('catTable');
  tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ad-muted)">Cargando...</td></tr>';
  const res = await fetch(API_BASE + '/api/categorias/', { credentials: 'include' });
  const cats = res.ok ? await res.json() : [];
  if (cats.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--ad-muted)">Sin categorías</td></tr>';
    return;
  }
  tbody.innerHTML = cats.map(c => `
    <tr>
      <td>${c.orden}</td>
      <td>${escapeHtml(c.nombre)}</td>
      <td>${escapeHtml(c.slug)}</td>
      <td>${c.activo ? '✅' : '❌'}</td>
      <td>
        <button class="ad-btn ad-btn-secondary ad-btn-sm" onclick="editCat(${c.id})"><i class="fas fa-edit"></i></button>
        <button class="ad-btn ad-btn-danger ad-btn-sm" onclick="deleteCat(${c.id})"><i class="fas fa-trash"></i></button>
      </td>
    </tr>
  `).join('');
}

function openCatModal(cat = null) {
  editingCatId = cat ? cat.id : null;
  document.getElementById('catModalTitle').textContent = cat ? 'Editar categoría' : 'Nueva categoría';
  document.getElementById('catId').value = cat ? cat.id : '';
  document.getElementById('catNombre').value = cat ? cat.nombre : '';
  document.getElementById('catSlug').value = cat ? cat.slug : '';
  document.getElementById('catOrden').value = cat ? cat.orden : 0;
  document.getElementById('catActiva').checked = cat ? !!cat.activo : true;
  openModal('catModal');
}

async function editCat(id) {
  const res = await fetch(API_BASE + '/api/categorias/', { credentials: 'include' });
  const cats = res.ok ? await res.json() : [];
  const cat = cats.find(c => c.id === id);
  if (cat) openCatModal(cat);
}

async function saveCat() {
  const id = document.getElementById('catId').value;
  const payload = {
    nombre: document.getElementById('catNombre').value.trim(),
    slug: document.getElementById('catSlug').value.trim(),
    orden: Number(document.getElementById('catOrden').value) || 0,
    activo: document.getElementById('catActiva').checked
  };
  if (!payload.nombre || !payload.slug) { showToast('Nombre y slug obligatorios'); return; }
  const method = id ? 'PUT' : 'POST';
  const url = id ? API_BASE + '/api/categorias/' + id : API_BASE + '/api/categorias/';
  const res = await fetch(url, { method, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (res.ok) {
    showToast('Categoría guardada ✓');
    closeModal('catModal');
    loadCats();
  } else {
    const err = await res.json().catch(() => ({}));
    showToast(err.error || 'Error al guardar');
  }
}

async function deleteCat(id) {
  if (!confirm('¿Eliminar esta categoría?')) return;
  const res = await fetch(API_BASE + '/api/categorias/' + id, { method: 'DELETE', credentials: 'include' });
  if (res.ok) { showToast('Categoría eliminada'); loadCats(); }
  else { const err = await res.json().catch(()=>({})); showToast(err.error || 'Error'); }
}

(async () => {
  const user = await checkAuth();
  if (!user) return;
  await loadCats();
})();