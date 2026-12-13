/* Vikingos Admin — JS compartido */
// En desarrollo el panel vive en :8010 y la API en :5000 (mismo equipo o LAN).
// En producción se usan rutas relativas salvo que se configure window.API_BASE.
if (!window.API_BASE) {
  const devPorts = ['8010', '5501', '3000'];
  window.API_BASE = (location.protocol === 'http:' || location.protocol === 'https:') && devPorts.includes(location.port)
    ? `${location.protocol}//${location.hostname}:5000`
    : '';
}
const API_BASE = window.API_BASE;

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#x27;'
  }[c] || c));
}
window.escapeHtml = escapeHtml;

function assetUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:')) return url;
  if (url.startsWith('/api/')) return API_BASE + url;
  return url;
}

async function api(path, opts = {}) {
  const res = await fetch(API_BASE + path, {
    credentials: 'include',
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(opts.headers || {}) }
  });
  if (res.status === 401) {
    location.href = 'login.html';
    throw new Error('No autenticado');
  }
  return res;
}

async function checkAuth() {
  try {
    const res = await fetch(API_BASE + '/api/auth/me', { credentials: 'include' });
    if (!res.ok) { location.href = 'login.html'; return null; }
    const data = await res.json();
    return data.user;
  } catch (e) {
    location.href = 'login.html';
    return null;
  }
}

function showToast(msg, type = 'info') {
  let t = document.getElementById('adToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'adToast';
    t.className = 'ad-toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3000);
}

function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

async function uploadImage(file) {
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(API_BASE + '/api/upload/', { method: 'POST', credentials: 'include', body: fd });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Error al subir imagen');
  }
  const data = await res.json();
  return data.url;
}

function badgeEstado(estado) {
  const map = { draft: 'ad-badge-draft', published: 'ad-badge-published', archived: 'ad-badge-archived' };
  const label = { draft: 'Borrador', published: 'Publicado', archived: 'Archivado' };
  const value = label[estado] || estado;
  const cls = map[estado] || '';
  const el = document.createElement('span');
  el.className = 'ad-badge ' + cls;
  el.textContent = value;
  return el.outerHTML;
}