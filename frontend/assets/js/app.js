/* ============================================
   Vikingos — JavaScript Principal
   ============================================ */

// CONFIGURACIÓN
const CONFIG = {
  whatsappNumber: '573007354244',
  storeName: 'Vikingos',
  currency: 'COP',
};

// DATOS DE PRODUCTOS
const products = [
  { id:1, name:'Escritorio Flotante Minimalista', category:'Muebles', price:280000, emoji:'🪑', badge:'new', rating:4.8, reviews:12, desc:'Escritorio flotante con soporte oculto, acabado en roble. Diseño minimalista para tu home office.', sizes:['120x60cm'], colors:['#8B4513','#D2B48C','#5D4037'], variants:'Roble · Cedro · Nogal', new:true },
  { id:2, name:'Soporte Elevador para Monitor', category:'Muebles', price:85000, emoji:'🖥️', badge:'hot', rating:4.9, reviews:8, desc:'Soporte elevador regulable para monitor hasta 32". Acabado en madera de pino.', sizes:['50x25cm'], colors:['#D2B48C','#8B4513'], variants:'Pino · Roble', new:false },
  { id:3, name:'Organizador de Escritorio', category:'Muebles', price:65000, emoji:'📂', badge:null, rating:4.7, reviews:15, desc:'Desk caddy con compartimentos para lápices y documentos. Madera de cedro.', sizes:['30x20cm'], colors:['#5D4037','#D2B48C'], variants:'Cedro · Pino', new:false },
  { id:4, name:'Estante de Pared para Libros', category:'Muebles', price:120000, emoji:'📚', badge:null, rating:4.6, reviews:20, desc:'Estante flotante para libros, capacidad 15kg. Roble macizo.', sizes:['80x25cm'], colors:['#8B4513','#5D4037'], variants:'Roble', new:false },
  { id:5, name:'Consola de Entrada Esbelta', category:'Organización', price:180000, emoji:'🚪', badge:'new', rating:5.0, reviews:6, desc:'Consola slim para recibidor, 30cm de profundidad. Diseño elegante.', sizes:['90x30x80cm'], colors:['#5D4037','#8B4513'], variants:'Nogal · Roble', new:true },
  { id:6, name:'Organizador Mudroom Compacto', category:'Organización', price:95000, emoji:'🗂️', badge:null, rating:4.5, reviews:18, desc:'Organizador con ganchos y repisa para llaves. Perfecto para entradas.', sizes:['40x15cm'], colors:['#D2B48C','#5D4037'], variants:'Cedro · Nogal', new:false },
  { id:7, name:'Banca de Entrada con Almacenaje', category:'Organización', price:220000, emoji:'🪑', badge:null, rating:4.8, reviews:9, desc:'Banca con cajón interno para zapatos. Roble con acabado en cera.', sizes:['80x40x45cm'], colors:['#8B4513','#5D4037'], variants:'Roble', new:false },
  { id:8, name:'Llavero de Pared con Repisa', category:'Organización', price:45000, emoji:'🔑', badge:null, rating:4.4, reviews:22, desc:'Llavero con repisa pequeña, ganchos ocultos. Pino seleccionado.', sizes:['25x10cm'], colors:['#D2B48C','#8B4513'], variants:'Pino · Roble', new:false },
  { id:9, name:'Espejos Decorativos', category:'Decoración', price:150000, emoji:'🪞', badge:'new', rating:4.9, reviews:11, desc:'Marco de madera con espejo biselado. Diseño moderno.', sizes:['60x80cm'], colors:['#5D4037','#8B4513','#D2B48C'], variants:'Nogal · Roble · Cedro', new:true },
  { id:10, name:'Cuadros Artesanales', category:'Decoración', price:85000, emoji:'🖼️', badge:null, rating:4.7, reviews:14, desc:'Retazos de madera formando arte abstracto. Pieza única.', sizes:['40x40cm'], colors:['#8B4513','#5D4037','#D2B48C'], variants:'Varios', new:false },
  { id:11, name:'Repisas Híbridas de Diseño', category:'Decoración', price:95000, emoji:'🏺', badge:null, rating:4.6, reviews:16, desc:'Repisa con diseño geométrico. Cedro con acabado natural.', sizes:['60x20cm'], colors:['#D2B48C','#8B4513'], variants:'Cedro', new:false },
  { id:12, name:'Set de Portavasos Geométricos', category:'Decoración', price:45000, emoji:'🥛', badge:null, rating:4.8, reviews:25, desc:'Set de 4 portavasos con patrón geométrico. Nogal pulido.', sizes:['10x10x5cm'], colors:['#5D4037','#8B4513'], variants:'Nogal · Roble', new:false },
];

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
function renderProducts() {
  let list = [...products];
  
  if (currentFilter !== 'Todos') {
    list = list.filter(p => p.category === currentFilter);
  }
  
  if (currentSearch) {
    const q = currentSearch.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }
  
  document.getElementById('productCount').textContent = `${list.length} producto${list.length !== 1 ? 's' : ''} encontrado${list.length !== 1 ? 's' : ''}`;
  
  document.getElementById('productGrid').innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="product-img-wrap">${p.emoji}</div>
      ${p.badge ? `<span class="badge badge-${p.badge}">${p.badge === 'new' ? 'Nuevo' : 'Tendencia'}</span>` : ''}
      <div class="card-actions">
        <button class="btn-add-card" onclick="addToCart(event,${p.id})">+ Añadir al carrito</button>
      </div>
      <div class="card-body">
        <p class="card-category">${p.category}</p>
        <h3 class="card-name">${p.name}</h3>
        <div class="card-stars">${starsHTML(p.rating, p.reviews)}</div>
        <div class="card-price-row">
          <span class="price-current">${formatPrice(p.price)}</span>
        </div>
        <div class="card-variants">
          ${p.colors.map(c => `<div class="variant-dot" style="background:${c}"></div>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

// RENDER RESEÑAS
function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-header">
        <div class="review-avatar">${r.initials}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
        <div class="card-stars" style="margin-left:auto">${'★'.repeat(r.stars)}</div>
      </div>
      <p class="review-text">${r.text}</p>
      <p class="review-product">Producto: ${r.product}</p>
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
  const key = `${id}`;
  const existing = cart.find(x => x.key === key);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ key, id, name: p.name, price: p.price, emoji: p.emoji, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${p.name}" añadido al carrito ✓`);
}

function updateCartUI() {
  const total = cart.reduce((s, x) => s + x.qty, 0);
  const cc = document.getElementById('cartCount');
  cc.textContent = total;
  cc.classList.toggle('visible', total > 0);
  renderCartItems();
}

function renderCartItems() {
  const wrap = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  
  if (cart.length === 0) {
    wrap.innerHTML = `<div class="cart-empty"><p>Tu carrito está vacío</p></div>`;
    footer.style.display = 'none';
    return;
  }
  
  footer.style.display = 'block';
  wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-actions">
          <button class="qty-btn" onclick="changeQty('${item.key}',-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}',1)">+</button>
          <button class="btn-remove" onclick="removeItem('${item.key}')">✕</button>
        </div>
      </div>
      <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
    </div>
  `).join('');
  
  const subtotal = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById('subtotalVal').textContent = formatPrice(subtotal);
  document.getElementById('totalVal').textContent = formatPrice(subtotal);
}

function changeQty(key, delta) {
  const item = cart.find(x => x.key === key);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.key !== key);
  }
  saveCart();
  updateCartUI();
}

function removeItem(key) {
  cart = cart.filter(x => x.key !== key);
  saveCart();
  updateCartUI();
}

// WHATSAPP
function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  let msg = `Hola ${CONFIG.storeName}! 👋 Quiero hacer el siguiente pedido:\n\n`;
  cart.forEach(item => {
    msg += `▪ ${item.name} x${item.qty} = ${formatPrice(item.price * item.qty)}\n`;
  });
  msg += `\n💰 *Total: ${formatPrice(total)}*`;
  openWhatsApp(msg);
}

function openWhatsApp(msg) {
  window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`, '_blank');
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
  selectedSize = p.sizes[0];
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-gallery">${p.emoji}</div>
    <div class="modal-body">
      <p class="modal-category">${p.category}</p>
      <h2 class="modal-name">${p.name}</h2>
      <div class="modal-stars">${starsHTML(p.rating, p.reviews)}</div>
      <div class="modal-price">
        <span class="modal-price-main">${formatPrice(p.price)}</span>
      </div>
      <p class="modal-desc">${p.desc}</p>
      <div class="modal-actions">
        <button class="btn-add-modal" onclick="addToCart(null,${p.id})">🛒 Añadir al carrito</button>
        <button class="btn-wa-modal" onclick="openWhatsApp('Hola! Me interesa: ${p.name}')">Preguntar</button>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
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
renderProducts();
renderReviews();
updateCartUI();