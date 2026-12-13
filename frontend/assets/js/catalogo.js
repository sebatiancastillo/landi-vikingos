/* ============================================
   Vikingos — Catálogo público
   Productos, filtros, modal, carrito y WhatsApp.
   ============================================ */

let productos = [];
let categorias = [];
let filtroCategoria = 'todos';
let busqueda = '';
let cart = [];

const CART_KEY = 'vikingos_cart';

const CAT_ICONS = {
  'muebles-flotantes': '🪑',
  'muebles-personalizados': '🛠️',
  'servicios': '🔧',
  'decoracion': '🎨'
};

const DB = {
  getCart: () => {
    try {
      const data = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
      return Array.isArray(data) ? data.map(_normalizarItem) : [];
    } catch (e) {
      return [];
    }
  },
  saveCart: (data) => localStorage.setItem(CART_KEY, JSON.stringify(data))
};

function _normalizarItem(item) {
  return {
    id: item.id != null ? item.id : item.producto_id,
    name: item.name || item.nombre || 'Producto',
    price: Number(item.price != null ? item.price : (item.precio || 0)),
    sku: item.sku || '',
    image: item.image || item.imagen || '',
    emoji: item.emoji || '🪑',
    qty: Number(item.qty || item.cantidad || 1)
  };
}

function _normalizarProducto(p) {
  const np = window.normalizeProduct ? window.normalizeProduct(p) : p;
  return {
    id: np.id,
    sku: np.sku || ('VK-' + String(np.id).padStart(3, '0')),
    nombre: np.name || '',
    precio: np.price,
    imagen: np.image || '',
    galeria: np.gallery || [],
    descripcion: np.description || np.desc || '',
    dimensiones: np.dimensions || '',
    madera: (np.materials && np.materials[0]) || '',
    materiales: np.materials || [],
    acabados: np.finishes || [],
    categoria: np.category || '',
    categoriaNombre: '',
    demo: !!np.demo,
    status: np.status || 'draft'
  };
}

function _esPublico(p) {
  if (!p || p.status !== 'published') return false;
  if (p.precio == null) return false;
  if ((window.SITE_CONFIG || {}).hideDemo && p.demo) return false;
  return true;
}

async function _cargarCategoriasAsync() {
  const API_BASE = window.API_BASE || '';
  try {
    const res = await fetch(API_BASE + '/api/categorias/?activo=1&_t=' + Date.now());
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) {
        categorias = data.map(c => ({
          id: c.slug,
          nombre: c.nombre,
          icono: CAT_ICONS[c.slug] || '📦'
        }));
        return;
      }
    }
  } catch (e) { /* fallback */ }

  categorias = (window.CATEGORIES || []).map(c => ({
    id: c.id,
    nombre: c.name,
    icono: CAT_ICONS[c.id] || '📦'
  }));
}

async function _cargarProductosAsync() {
  const API_BASE = window.API_BASE || '';
  try {
    const res = await fetch(API_BASE + '/api/productos/?_t=' + Date.now(), { credentials: 'include' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) {
        productos = data.map(_normalizarProducto).filter(_esPublico);
        _completarCategorias();
        return;
      }
    }
  } catch (e) { /* fallback a data.js */ }

  productos = (window.PRODUCTS || []).map(_normalizarProducto).filter(_esPublico);
  _completarCategorias();
}

function _completarCategorias() {
  productos.forEach(p => {
    let cat = categorias.find(c => c.id === p.categoria);
    if (!cat) {
      cat = { id: p.categoria, nombre: p.categoria || 'Sin categoría', icono: '📦' };
      categorias.push(cat);
    }
    p.categoriaNombre = cat.nombre;
  });
}

function _icono(catId) {
  const cat = categorias.find(c => c.id === catId);
  return cat ? cat.icono : '📦';
}

function _nombreCategoria(catId) {
  const cat = categorias.find(c => c.id === catId);
  return cat ? cat.nombre : (catId || 'Sin categoría');
}

/* ── Inicializar ── */
document.addEventListener('DOMContentLoaded', async () => {
  cart = DB.getCart();
  await _cargarCategoriasAsync();
  await _cargarProductosAsync();
  _construirCategorias();
  _actualizarBadge();
  render();
  renderCarrito();

  const params = new URLSearchParams(location.search);
  const pid = params.get('product') || params.get('p');
  if (pid) {
    const id = parseInt(pid, 10);
    if (!isNaN(id) && productos.some(x => x.id === id)) {
      setTimeout(() => verDetalle(id), 250);
    }
  }
});

/* ── Filtros de categoría ── */
function _construirCategorias() {
  const cont = document.getElementById('cats');
  if (!cont) return;
  const activas = categorias.filter(c => productos.some(p => p.categoria === c.id));
  cont.innerHTML = `
    <button class="cat-btn active" onclick="setFiltro('todos', event)">Todos</button>
    ${activas.map(c => `
      <button class="cat-btn" onclick="setFiltro('${escapeHtml(c.id)}', event)">${escapeHtml(c.icono)} ${escapeHtml(c.nombre)}</button>
    `).join('')}
  `;
}

function setFiltro(cat, ev) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const btn = ev ? ev.target.closest('.cat-btn') : null;
  if (btn) btn.classList.add('active');
  filtroCategoria = cat;
  render();
}

function buscarProducto(query) {
  busqueda = (query || '').toLowerCase().trim();
  render();
}

function _filtrados() {
  let lista = [...productos];
  if (filtroCategoria !== 'todos') {
    lista = lista.filter(p => p.categoria === filtroCategoria);
  }
  if (busqueda) {
    lista = lista.filter(p =>
      (p.nombre || '').toLowerCase().includes(busqueda) ||
      (p.descripcion || '').toLowerCase().includes(busqueda) ||
      (p.madera || '').toLowerCase().includes(busqueda) ||
      (p.sku || '').toLowerCase().includes(busqueda)
    );
  }
  return lista;
}

function _formatearPrecio(n) {
  return '$' + Number(n || 0).toLocaleString('es-CO');
}

/* ── Render del catálogo ── */
function render() {
  _renderGrid(_filtrados());
  _actualizarBadge();
}

function _renderGrid(lista) {
  const cont = document.getElementById('grid');
  if (!cont) return;

  if (lista.length === 0) {
    cont.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>Estamos preparando nuevas piezas</h3>
        <p>Muy pronto encontrarás aquí nuestros muebles y detalles en madera. Escríbenos para cotizar algo a medida.</p>
        <button class="btn-primary" onclick="openWhatsApp('Hola Vikingos! Quiero cotizar un mueble a medida.')">Cotizar por WhatsApp</button>
      </div>
    `;
    return;
  }

  cont.innerHTML = lista.map(p => `
    <article class="prod-card" onclick="verDetalle(${p.id})">
      <div class="prod-img">
        ${p.imagen
          ? `<img src="${escapeHtml(p.imagen)}" alt="${escapeHtml(p.nombre)}" loading="lazy">`
          : `<span class="prod-ph">${escapeHtml(_icono(p.categoria))}</span>`}
        ${p.demo && (window.SITE_CONFIG || {}).showDemoBadge !== false
          ? '<span class="badge badge-demo" style="position:absolute;top:10px;left:10px;">Demo</span>' : ''}
      </div>
      <div class="prod-body">
        <div class="prod-cat">${escapeHtml(_icono(p.categoria))} ${escapeHtml(p.categoriaNombre)}</div>
        <div class="prod-name">${escapeHtml(p.nombre)}</div>
        <div class="prod-madera">${escapeHtml(p.madera || 'Madera seleccionada')} · ${escapeHtml(p.sku)}</div>
        <div class="prod-price">${escapeHtml(_formatearPrecio(p.precio))}</div>
        <button class="prod-btn" onclick="event.stopPropagation();agregarCarrito(${p.id})">
          <i class="fas fa-shopping-bag"></i> Agregar al carrito
        </button>
      </div>
    </article>
  `).join('');
}

/* ── Modal de producto ── */
function verDetalle(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  const modal = document.getElementById('productModal');
  if (!modal) return;

  const waNumber = window.WHATSAPP_NUMBER || (window.SITE_CONFIG && window.SITE_CONFIG.whatsappNumber) || '573224502005';
  const storeName = (window.SITE_CONFIG && window.SITE_CONFIG.storeName) || 'Vikingos';
  const waMsg = encodeURIComponent(`Hola ${storeName}! 👋 Me interesa el producto: ${prod.nombre} (Código: ${prod.sku}). ¿Me pueden dar más información?`);
  const imgHtml = prod.imagen
    ? `<img src="${escapeHtml(prod.imagen)}" alt="${escapeHtml(prod.nombre)}">`
    : `<span style="font-size:64px;">${escapeHtml(_icono(prod.categoria))}</span>`;
  const demoBadge = (prod.demo && (window.SITE_CONFIG || {}).showDemoBadge !== false)
    ? '<span class="badge badge-demo" style="position:static;display:inline-block;margin-bottom:8px;">Demo</span>'
    : '';
  const materiales = prod.materiales && prod.materiales.length
    ? `<p class="prod-madera"><strong>Materiales:</strong> ${prod.materiales.map(m => escapeHtml(m)).join(', ')}</p>` : '';
  const acabados = prod.acabados && prod.acabados.length
    ? `<p class="prod-madera"><strong>Acabados:</strong> ${prod.acabados.map(a => escapeHtml(a)).join(', ')}</p>` : '';
  const dimensiones = prod.dimensiones
    ? `<p class="prod-dim"><strong>Medidas:</strong> ${escapeHtml(prod.dimensiones)}</p>` : '';

  modal.innerHTML = `
    <div class="modal-bg open" id="pmOverlay" style="display:flex;" onclick="if(event.target===this) closeProductModal();">
      <div class="pmodal" style="position:relative;">
        <button class="pm-close" onclick="closeProductModal()" aria-label="Cerrar">×</button>
        <div class="pm-img">${imgHtml}</div>
        <div class="pm-body">
          ${demoBadge}
          <p class="pm-cat">${escapeHtml(_icono(prod.categoria))} ${escapeHtml(prod.categoriaNombre)}</p>
          <h2 class="pm-name">${escapeHtml(prod.nombre)}</h2>
          <p class="pm-code">Código: ${escapeHtml(prod.sku)}</p>
          <p class="pm-price">${escapeHtml(_formatearPrecio(prod.precio))}</p>
          ${prod.descripcion ? `<p class="pm-desc">${escapeHtml(prod.descripcion)}</p>` : ''}
          ${materiales}
          ${dimensiones}
          ${acabados}
          <div class="pm-actions">
            <a class="btn-wa-full" href="https://wa.me/${waNumber}?text=${waMsg}" target="_blank" rel="noopener">
              <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
            </a>
            <button class="btn-addcart-full" onclick="agregarCarrito(${prod.id}); closeProductModal();">
              <i class="fas fa-shopping-bag"></i> Agregar al carrito
            </button>
          </div>
          <div style="margin-top:10px;">
            <button class="btn-share-full" onclick="shareCatalogoProduct(${prod.id})">
              🔗 Compartir enlace
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  modal.style.display = 'block';
  try { history.replaceState(null, '', `?product=${prod.id}`); } catch (e) {}
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (modal) { modal.innerHTML = ''; modal.style.display = 'none'; }
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
}

function shareCatalogoProduct(id) {
  const prod = productos.find(x => x.id === id);
  const url = `${location.origin}${location.pathname}?product=${id}`;
  if (navigator.share) {
    navigator.share({ title: (prod && prod.nombre) || 'Vikingos', url }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url)
      .then(() => mostrarToast('Enlace copiado al portapapeles ✓'))
      .catch(() => mostrarToast('No se pudo copiar el enlace'));
  } else {
    window.prompt('Copia este enlace:', url);
  }
}

/* ── Carrito ── */
function _guardarCarrito() {
  DB.saveCart(cart);
  _actualizarBadge();
  try { window.dispatchEvent(new CustomEvent('vikingos:cart-updated')); } catch (e) {}
}

function _actualizarBadge() {
  const total = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.textContent = total;
    badge.classList.toggle('visible', total > 0);
    badge.classList.toggle('vis', total > 0);
  }
}

function agregarCarrito(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({
      id: prod.id,
      name: prod.nombre,
      price: prod.precio,
      sku: prod.sku,
      image: prod.imagen,
      emoji: _icono(prod.categoria),
      qty: 1
    });
  }
  _guardarCarrito();
  mostrarToast(`${prod.nombre} agregado al carrito`);
}

function cambiarCantidad(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty = (item.qty || 1) + delta;
  if (item.qty <= 0) cart = cart.filter(x => x.id !== id);
  _guardarCarrito();
  renderCarrito();
}

function eliminarDelCarrito(id) {
  cart = cart.filter(x => x.id !== id);
  _guardarCarrito();
  renderCarrito();
}

function vaciarCarrito() {
  if (!cart.length) return;
  if (!confirm('¿Vaciar el carrito?')) return;
  cart = [];
  _guardarCarrito();
  renderCarrito();
}

function _totalCarrito() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderCarrito() {
  const cont = document.getElementById('cpBody');
  const summary = document.getElementById('cpSummary');
  if (!cont) return;

  if (cart.length === 0) {
    cont.innerHTML = `
      <div class="empty-state">
        <h3>Tu carrito está vacío</h3>
        <p>Explora el catálogo y añade las piezas que te gusten. La cotización se envía por WhatsApp.</p>
        <a class="btn-primary" href="productos.html">Ver productos</a>
      </div>
    `;
    if (summary) summary.innerHTML = '';
    return;
  }

  cont.innerHTML = cart.map(item => `
    <div class="cart-page-item">
      <div class="cart-item-img">${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">` : (item.emoji || '🪑')}</div>
      <div class="cart-page-item-info">
        <div class="cart-page-item-name">${escapeHtml(item.name)}</div>
        <div class="cart-page-item-code">Código: ${escapeHtml(item.sku || item.id)}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="cambiarCantidad(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="cambiarCantidad(${item.id},1)">+</button>
          <button class="btn-remove" onclick="eliminarDelCarrito(${item.id})">Quitar</button>
        </div>
      </div>
      <div class="cart-page-item-price">${escapeHtml(_formatearPrecio(item.price * item.qty))}</div>
    </div>
  `).join('');

  if (summary) {
    const total = _totalCarrito();
    summary.innerHTML = `
      <div class="cart-page-summary">
        <div class="cart-summary">
          <div class="summary-row"><span>Subtotal</span><span>${_formatearPrecio(total)}</span></div>
          <div class="summary-row"><span>Envío</span><span style="color:var(--success);font-weight:500">A coordinar ✓</span></div>
        </div>
        <div class="summary-total"><span>Total</span><span>${_formatearPrecio(total)}</span></div>
        <div class="cart-page-actions">
          <button class="btn-whatsapp" onclick="checkout()">
            <i class="fab fa-whatsapp" style="font-size:20px"></i> Pedir por WhatsApp
          </button>
          <button class="btn-ghost" onclick="vaciarCarrito()">Vaciar carrito</button>
          <a class="btn-ghost" href="productos.html">← Seguir comprando</a>
        </div>
      </div>
    `;
  }
}

/* ── Checkout por WhatsApp ── */
function checkout() {
  if (!cart.length) {
    mostrarToast('El carrito está vacío');
    return;
  }
  const total = _totalCarrito();
  let msg = `Hola Vikingos! 👋 Quiero cotizar el siguiente pedido:\n\n`;
  cart.forEach(item => {
    const code = item.sku ? ` (Código: ${item.sku})` : '';
    msg += `▪ ${item.name}${code} x${item.qty} = ${_formatearPrecio(item.price * item.qty)}\n`;
  });
  msg += `\n💰 *Total: ${_formatearPrecio(total)}*`;
  openWhatsApp(msg);
}

function openWhatsApp(msg) {
  const number = window.WHATSAPP_NUMBER || (window.SITE_CONFIG && window.SITE_CONFIG.whatsappNumber) || '573224502005';
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(msg)}`, '_blank');
}

/* ── Toast ── */
let _toastTimer;
function mostrarToast(mensaje) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = mensaje;
  toast.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ── Carrito desde el header (redirige a la página del carrito) ── */
function openCart() {
  location.href = 'carrito.html';
}
function closeCart() {}
