/* ============================================
   Vikingos — JavaScript Principal
   ============================================ */

// CONFIGURACIÓN (desde data.js)
const SITE = (window.SITE_CONFIG || {});
const CONFIG = {
  whatsappNumber: SITE.whatsappNumber || window.WHATSAPP_NUMBER,
  storeName: SITE.storeName || 'Vikingos',
  currency: SITE.currency || 'COP',
  hideDemo: !!SITE.hideDemo,
  showDemoBadge: SITE.showDemoBadge !== false,
};

// DATOS DE PRODUCTOS (fuente: API, fallback a data.js)
let products = (window.PRODUCTS || []).map(p => window.normalizeProduct ? window.normalizeProduct(p) : p);

async function loadProductsFromApi() {
  const API_BASE = window.API_BASE || '';
  try {
    const res = await fetch(API_BASE + '/api/productos/?_t=' + Date.now(), { credentials: 'include' });
    if (!res.ok) throw new Error('API no disponible');
    const data = await res.json();
    if (Array.isArray(data) && data.length >= 0) {
      products = data.map(p => window.normalizeProduct ? window.normalizeProduct(p) : p);
      return true;
    }
  } catch (e) {
    // fallback a data.js (ya cargado)
  }
  return false;
}

// CATEGORÍAS (nombres actualizados desde el admin)
async function loadCategoriesFromApi() {
  try {
    const res = await fetch((window.API_BASE || '') + '/api/categorias/?activo=1&_t=' + Date.now());
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data) && data.length) {
      window.CATEGORIES = data.map(c => ({ id: c.slug, name: c.nombre }));
    }
  } catch (e) {
    // Se conservan las categorías de data.js
  }
}

// BANNER EDITABLE (desde el admin)
async function loadBannerFromApi() {
  const banner = document.getElementById('promoBanner');
  if (!banner) return;
  try {
    const res = await fetch((window.API_BASE || '') + '/api/config/banner?_t=' + Date.now());
    if (!res.ok) return;
    const data = await res.json();
    const activo = data.banner_activo === '1' || data.banner_activo === true;
    if (!activo) { banner.hidden = true; return; }

    const titulo = (data.banner_titulo || '').trim();
    const texto = (data.banner_texto || '').trim();
    const imagen = (data.banner_imagen || '').trim();
    if (!titulo && !texto && !imagen) { banner.hidden = true; return; }

    const titleEl = document.getElementById('promoBannerTitle');
    const textEl = document.getElementById('promoBannerText');
    const btn = document.getElementById('promoBannerBtn');
    const bg = document.getElementById('promoBannerBg');
    titleEl.textContent = titulo;
    textEl.textContent = texto;
    titleEl.style.display = titulo ? '' : 'none';
    textEl.style.display = texto ? '' : 'none';
    if (imagen) {
      bg.style.backgroundImage = `url("${window.resolveAssetUrl ? window.resolveAssetUrl(imagen) : imagen}")`;
    }
    const boton = (data.banner_boton || '').trim();
    const destino = (data.banner_destino || '').trim() || '#catalogo';
    btn.textContent = boton || 'Ver catálogo';
    btn.href = destino;
    btn.style.display = boton || destino ? '' : 'none';
    banner.hidden = false;
  } catch (e) {
    banner.hidden = true;
  }
}

// MENÚ MÓVIL
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  const btn = document.getElementById('menuToggle');
  if (nav) nav.classList.toggle('open');
  if (btn) btn.classList.toggle('open');
}

// RESEÑAS
const reviews = [
  { name:'Carlos M.', initials:'CM', date:'Hace 2 días', text:'"El escritorio flotante quedó perfecto. Exactamente como lo imaginaba."', product:'Escritorio Flotante', stars:5 },
  { name:'María L.', initials:'ML', date:'Hace 5 días', text:'"Excelente calidad, llegó súper bien empacado. 100% recomendado."', product:'Espejo Decorativo', stars:5 },
  { name:'Andrés R.', initials:'AR', date:'Hace 1 semana', text:'"La consola de entrada es hermosa. Muy bien trabajada."', product:'Consola de Entrada', stars:5 },
];

// ESTADO
let cart = JSON.parse(localStorage.getItem('vikingos_cart') || '[]');
let currentFilter = 'Todos';
let currentSearch = '';
let selectedSize = null;

// FUNCIONES DE FORMATO
function formatPrice(n) {
  return '$' + n.toLocaleString('es-CO');
}

function starsHTML(n, count) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    s += `<span class="star">${i <= Math.round(n) ? '★' : '☆'}</span>`;
  }
  return s + `<span class="star-count">(${count})</span>`;
}

// RENDER PRODUCTOS
function isPublic(p) {
  if (!p || p.status !== 'published') return false;
  if (p.price == null) return false;
  if (CONFIG.hideDemo && p.demo) return false;
  return true;
}

function categoryName(id) {
  const c = (window.CATEGORIES || []).find(x => x.id === id);
  return c ? c.name : id;
}

function renderProducts() {
  let list = products.filter(isPublic);

  if (currentFilter !== 'Todos') {
    list = list.filter(p => p.category === currentFilter);
  }

  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || categoryName(p.category).toLowerCase().includes(q) || (p.description || '').toLowerCase().includes(q));
  }

  const countEl = document.getElementById('productCount');
  if (countEl) countEl.textContent = `${list.length} producto${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}`;

  const grid = document.getElementById('productGrid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Estamos preparando nuevas piezas</h3>
        <p>Muy pronto encontrarás aquí nuestros muebles y detalles en madera. Mientras tanto, escríbenos para cotizar algo a medida.</p>
        <button class="btn-primary" onclick="openWhatsApp('Hola Vikingos! Quiero cotizar un mueble a medida.')">Cotizar por WhatsApp</button>
      </div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const imgHtml = p.image
      ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">`
      : `<div class="product-placeholder"><span class="ph-mark">V</span><span>Foto próximamente</span></div>`;
    const demoBadge = (p.demo && CONFIG.showDemoBadge) ? '<span class="badge badge-demo">Demo</span>' : '';
    return `
    <article class="product-card" onclick="openModal(${p.id})">
      <div class="product-img-wrap">${imgHtml}${demoBadge}</div>
      <div class="card-body">
        <p class="card-category">${escapeHtml(categoryName(p.category))}</p>
        <h3 class="card-name">${escapeHtml(p.name)}</h3>
        <p class="card-code">Código: ${escapeHtml(p.sku)}</p>
        <div class="card-price-row">
          <span class="price-current">${escapeHtml(formatPrice(p.price))}</span>
        </div>
        ${p.finishes && p.finishes.length ? `<div class="card-variants">${p.finishes.slice(0, 3).map(f => `<span>${escapeHtml(f)}</span>`).join('')}</div>` : ''}
        <button class="btn-add-card" onclick="addToCart(event,${p.id})">+ Añadir al carrito</button>
      </div>
    </article>
  `;
  }).join('');
}

// RENDER RESEÑAS
function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar">${r.initials}</div>
        <div>
          <div class="review-name">${escapeHtml(r.name)}</div>
          <div class="review-date">${escapeHtml(r.date)}</div>
        </div>
        <div class="card-stars" style="margin-left:auto">${'★'.repeat(r.stars)}</div>
      </div>
      <p class="review-text">${escapeHtml(r.text)}</p>
      <p class="review-product">Producto: ${escapeHtml(r.product)}</p>
      <span class="verified-badge">✓ Compra verificada</span>
    </div>
  `).join('');
}

// FILTROS
function filterProducts(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll('.filter-chip').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts();
  document.querySelector('.catalog-section').scrollIntoView({behavior:'smooth'});
}

function handleSearch(val) {
  currentSearch = val;
  renderProducts();
}

// CARRITO
function saveCart() {
  localStorage.setItem('vikingos_cart', JSON.stringify(cart));
}

function addToCart(event, id) {
  if (event) event.stopPropagation();
  const p = products.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty = (existing.qty || 1) + 1;
  } else {
    cart.push({
      id,
      name: p.name,
      price: p.price,
      sku: p.sku,
      image: p.image || '',
      emoji: p.emoji || '🪑',
      qty: 1
    });
  }
  saveCart();
  updateCartUI();
  showToast(`"${p.name}" añadido al carrito ✓`);
}

function updateCartUI() {
  const total = cart.reduce((s, x) => s + (x.qty || 1), 0);
  const cc = document.getElementById('cartCount');
  if (cc) {
    cc.textContent = total;
    cc.classList.toggle('visible', total > 0);
  }
  renderCartItems();
  try { window.dispatchEvent(new CustomEvent('vikingos:cart-updated')); } catch (e) {}
}

function renderCartItems() {
  const wrap = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!wrap || !footer) return;

  if (cart.length === 0) {
    wrap.innerHTML = `<div class="cart-empty"><p>Tu carrito está vacío</p></div>`;
    footer.style.display = 'none';
    return;
  }

  footer.style.display = 'block';
  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.image ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">` : (item.emoji || '🪑')}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(item.name)}</div>
        <div class="cart-item-code">Código: ${escapeHtml(item.sku || item.id)}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          <button class="btn-remove" onclick="removeItem(${item.id})">✕</button>
        </div>
      </div>
      <div class="cart-item-price">${escapeHtml(formatPrice(item.price * item.qty))}</div>
    </div>
  `).join('');

  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const subtotalEl = document.getElementById('subtotalVal');
  const totalEl = document.getElementById('totalVal');
  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);
}

function changeQty(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty = (item.qty || 1) + delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }
  saveCart();
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(x => x.id !== id);
  saveCart();
  updateCartUI();
}

// WHATSAPP
function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  let msg = `Hola ${CONFIG.storeName}! 👋 Quiero hacer el siguiente pedido:\n\n`;
  cart.forEach(item => {
    const code = item.sku ? ` (Código: ${item.sku})` : '';
    msg += `▪ ${item.name}${code} x${item.qty} = ${formatPrice(item.price * item.qty)}\n`;
  });
  msg += `\n💰 *Total: ${formatPrice(total)}*`;
  openWhatsApp(msg);
}

function openWhatsApp(msg) {
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
}

function askWhatsApp(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const msg = `Hola ${CONFIG.storeName}! 👋 Me interesa el producto: ${p.name} (Código: ${p.sku}). ¿Me pueden dar más información?`;
  openWhatsApp(msg);
}

function shareProduct(id) {
  const url = `${location.origin}${location.pathname}?product=${id}`;
  if (navigator.share) {
    navigator.share({ title: (products.find(x=>x.id===id)||{}).name || CONFIG.storeName, url }).catch(()=>{});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => showToast('Enlace copiado al portapapeles ✓')).catch(() => showToast('No se pudo copiar el enlace'));
  } else {
    window.prompt('Copia este enlace:', url);
  }
}

// CARRITO DRAWER
function openCart() {
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// MODAL
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const imgHtml = p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" style="width:100%;height:100%;object-fit:cover;">` : `<div style="font-size:80px">${escapeHtml(p.emoji || '🪑')}</div>`;
  const galleryHtml = (p.gallery && p.gallery.length) ? `<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">${p.gallery.map(g => `<img src="${escapeHtml(g)}" alt="${escapeHtml(p.name)}" style="width:60px;height:60px;object-fit:cover;border-radius:6px;">`).join('')}</div>` : '';
  const materialsHtml = (p.materials && p.materials.length) ? `<p style="font-size:13px;color:var(--muted);margin:4px 0;"><strong>Materiales:</strong> ${p.materials.map(m => escapeHtml(m)).join(', ')}</p>` : '';
  const dimsHtml = p.dimensions ? `<p style="font-size:13px;color:var(--muted);margin:4px 0;"><strong>Medidas:</strong> ${escapeHtml(p.dimensions)}</p>` : '';
  const finishesHtml = (p.finishes && p.finishes.length) ? `<p style="font-size:13px;color:var(--muted);margin:4px 0;"><strong>Acabados:</strong> ${p.finishes.map(f => escapeHtml(f)).join(', ')}</p>` : '';
  const demoBadge = (p.demo && CONFIG.showDemoBadge) ? '<span class="badge badge-demo" style="position:static;display:inline-block;margin-bottom:8px;">Demo</span>' : '';
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-gallery">${imgHtml}${galleryHtml}</div>
    <div class="modal-body">
      ${demoBadge}
      <p class="modal-category">${escapeHtml(categoryName(p.category))}${p.subcategory ? ' · ' + escapeHtml(p.subcategory) : ''}</p>
      <h2 class="modal-name">${escapeHtml(p.name)}</h2>
      <p style="font-size:12px;color:var(--muted);margin-bottom:8px;">Código: ${escapeHtml(p.sku)}</p>
      <div class="modal-price">
        <span class="modal-price-main">${escapeHtml(formatPrice(p.price))}</span>
      </div>
      <p class="modal-desc">${escapeHtml(p.description || p.desc || '')}</p>
      ${materialsHtml}${dimsHtml}${finishesHtml}
      <div class="modal-actions">
        <button class="btn-add-modal" onclick="addToCart(null,${p.id})">🛒 Añadir al carrito</button>
        <button class="btn-wa-modal" onclick="askWhatsApp(${p.id})">Consultar por WhatsApp</button>
      </div>
      <div style="margin-top:10px;">
        <button class="btn-continue" onclick="shareProduct(${p.id})" style="width:100%;">🔗 Compartir enlace</button>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  // Update URL for shareability
  try { history.replaceState(null, '', `?product=${p.id}`); } catch (e) {}
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
  try { history.replaceState(null, '', location.pathname); } catch (e) {}
}

function handleModalClick(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    closeModal();
  }
}

// TOAST
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// === CAROUSEL ===
let carouselIndex = 0;
const carousel = document.getElementById('heroCarousel');
const track = document.getElementById('carouselTrack');
const dotsContainer = document.getElementById('carouselDots');
const totalSlides = document.querySelectorAll('.carousel-slide').length;

function initCarousel() {
  if (totalSlides <= 1) {
    document.querySelector('.carousel-arrow').style.display = 'none';
    document.querySelector('.carousel-arrow:last-child').style.display = 'none';
    return;
  }
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  }
  setInterval(nextSlideAuto, 5000);
}

function updateCarousel() {
  if (totalSlides <= 1) return;
  track.style.transform = `translateX(-${carouselIndex * 100}%)`;
  document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === carouselIndex);
  });
}

function nextSlideAuto() {
  if (totalSlides <= 1) return;
  carouselIndex = (carouselIndex + 1) % totalSlides;
  updateCarousel();
}

function nextSlide() {
  if (totalSlides <= 1) return;
  carouselIndex = (carouselIndex + 1) % totalSlides;
  updateCarousel();
}

function prevSlide() {
  if (totalSlides <= 1) return;
  carouselIndex = (carouselIndex - 1 + totalSlides) % totalSlides;
  updateCarousel();
}

function goToSlide(index) {
  carouselIndex = index;
  updateCarousel();
}

// INIT
initCarousel();
(async () => {
  await Promise.all([loadProductsFromApi(), loadCategoriesFromApi(), loadBannerFromApi()]);
  renderProducts();
  renderReviews();
  updateCartUI();

  // Abrir producto compartido por URL
  const params = new URLSearchParams(location.search);
  const pid = params.get('product') || params.get('p');
  if (pid) {
    const id = parseInt(pid, 10);
    if (!isNaN(id) && products.some(x => x.id === id)) {
      setTimeout(() => openModal(id), 200);
    }
  }
})();
