/* ============================================
   Artemadera — Catalogo.js
   Portafolio de productos por categoría
   ============================================ */

/* ── Estado ── */
let productos = [];
let filtroCategoria = 'todos';
let busqueda = '';
let detalleProducto = null;
let cart = [];

/* ── Base de datos local ── */
const DB = {
  getProductos: () => {
    const data = localStorage.getItem('artemadera_productos');
    return data ? JSON.parse(data) : [];
  },
  saveProductos: (data) => {
    localStorage.setItem('artemadera_productos', JSON.stringify(data));
  },
  getCart: () => {
    const data = localStorage.getItem('artemadera_cart');
    return data ? JSON.parse(data) : [];
  },
  saveCart: (cartData) => {
    localStorage.setItem('artemadera_cart', JSON.stringify(cartData));
  }
};

/* ── Categorías ── */
const CATEGORIAS = {
  'muebles': {
    nombre: 'Muebles y Home Office',
    descripcion: 'Productividad',
    icono: '💼',
    productos: [
      { id: 1, nombre: 'Escritorio Flotante Minimalista', precio: 280000, imagen: '', descripcion: 'Escritorio flotante con soporte oculto, acabado en roble.', dimensiones: '120x60cm', madera: 'roble' },
      { id: 2, nombre: 'Soporte Elevador para Monitor', precio: 85000, imagen: '', descripcion: 'Soporte elevador regulable para monitor hasta 32"', dimensiones: '50x25cm', madera: 'pino' },
      { id: 3, nombre: 'Organizador de Escritorio', precio: 65000, imagen: '', descripcion: 'Desk caddy con compartimentos para lápices y documentos.', dimensiones: '30x20cm', madera: 'cedro' },
      { id: 4, nombre: 'Estante de Pared para Libros', precio: 120000, imagen: '', descripcion: 'Estante flotante para libros, capacidad 15kg.', dimensiones: '80x25cm', madera: 'roble' },
      { id: 5, nombre: 'Base para Laptop Ventilada', precio: 55000, imagen: '', descripcion: 'Base ventilada con patas de madera.', dimensiones: '45x30cm', madera: 'pino' }
    ]
  },
  'organizacion': {
    nombre: 'Organización y Entrada',
    descripcion: 'Bienvenida',
    icono: '🚪',
    productos: [
      { id: 6, nombre: 'Consola de Entrada Esbelta', precio: 180000, imagen: '', descripcion: 'Consola slim para recibidor, 30cm de profundidad.', dimensiones: '90x30x80cm', madera: 'nogal' },
      { id: 7, nombre: 'Organizador Mudroom Compacto', precio: 95000, imagen: '', descripcion: 'Organizador con ganchos y repisa para llaves.', dimensiones: '40x15cm', madera: 'cedro' },
      { id: 8, nombre: 'Banca de Entrada con Almacenaje', precio: 220000, imagen: '', descripcion: 'Banca con cajón interno para zapatos.', dimensiones: '80x40x45cm', madera: 'roble' },
      { id: 9, nombre: 'Llavero de Pared con Repisa', precio: 45000, imagen: '', descripcion: 'Llavero con repisa pequeña, ganchos ocultos.', dimensiones: '25x10cm', madera: 'pino' },
      { id: 10, nombre: 'Perchero de Pared de Listones', precio: 75000, imagen: '', descripcion: 'Perchero con 5 ganchos de listón.', dimensiones: '60x10cm', madera: 'pino' }
    ]
  },
  'decoracion': {
    nombre: 'Decoración y Arte',
    descripcion: 'El Detalle',
    icono: '🎨',
    productos: [
      { id: 11, nombre: 'Espejos Decorativos', precio: 150000, imagen: '', descripcion: 'Marco de madera con espejo biselado.', dimensiones: '60x80cm', madera: 'nogal' },
      { id: 12, nombre: 'Cuadros Artesanales', precio: 85000, imagen: '', descripcion: 'Retazos de madera formando arte abstracto.', dimensiones: '40x40cm', madera: 'varios' },
      { id: 13, nombre: 'Repisas Híbridas de Diseño', precio: 95000, imagen: '', descripcion: 'Repisa con diseño geométrico.', dimensiones: '60x20cm', madera: 'cedro' },
      { id: 14, nombre: 'Reloj de Pared en Madera Sólida', precio: 110000, imagen: '', descripcion: 'Reloj con números tallados.', dimensiones: '40cm diam', madera: 'roble' },
      { id: 15, nombre: 'Set de Portavasos Geométricos', precio: 45000, imagen: '', descripcion: 'Set de 4 portavasos con patrón.', dimensiones: '10x10x5cm', madera: 'nogal' }
    ]
  }
};

/* ── Cargar productos desde la fuente única (data.js) ── */
function _cargarProductos() {
  if (window.PRODUCTS && window.PRODUCTS.length) {
    const catMap = { 'Muebles':'muebles', 'Organización':'organizacion', 'Organizacion':'organizacion', 'Decoración':'decoracion', 'Decoracion':'decoracion' };
    const catNames = { 'muebles':'Muebles y Home Office', 'organizacion':'Organización y Entrada', 'decoracion':'Decoración y Arte' };
    const catIcons = { 'muebles':'💼', 'organizacion':'🚪', 'decoracion':'🎨' };
    Object.keys(catNames).forEach(k => {
      if (!CATEGORIAS[k]) CATEGORIAS[k] = { nombre: catNames[k], descripcion: '', icono: catIcons[k], productos: [] };
      else CATEGORIAS[k].productos = [];
    });
    const todos = [];
    window.PRODUCTS.forEach(prod => {
      const key = catMap[prod.category] || 'muebles';
      const p = {
        id: prod.id,
        nombre: prod.name,
        precio: prod.price,
        imagen: prod.image || '',
        descripcion: prod.desc,
        dimensiones: (prod.sizes && prod.sizes[0]) || '',
        madera: prod.wood || '',
        categoria: key,
        categoriaNombre: CATEGORIAS[key].nombre,
        activo: true
      };
      CATEGORIAS[key].productos.push(p);
      todos.push(p);
    });
    return todos;
  }
  const todos = [];
  Object.keys(CATEGORIAS).forEach(catKey => {
    const cat = CATEGORIAS[catKey];
    cat.productos.forEach(prod => {
      todos.push({
        ...prod,
        categoria: catKey,
        categoriaNombre: cat.nombre,
        activo: true
      });
    });
  });
  return todos;
}

/* ── Inicializar ── */
document.addEventListener('DOMContentLoaded', () => {
  productos = _cargarProductos();
  cart = DB.getCart();
  _construirCategorias();
  _actualizarCarrito();
  render();
});

/* ── Construir filtros de categoría ── */
function _construirCategorias() {
  const cont = document.getElementById('cats');
  if (!cont) return;

  const cats = Object.keys(CATEGORIAS);
  cont.innerHTML = `
    <button class="cat-btn active" onclick="setFiltro('todos', event)">Todos</button>
    ${cats.map(c => `
      <button class="cat-btn" onclick="setFiltro('${c}', event)">
        ${CATEGORIAS[c].icono} ${CATEGORIAS[c].nombre}
      </button>
    `).join('')}
  `;
}

/* ── Filtrar por categoría ── */
function setFiltro(cat, ev) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  const btn = ev ? ev.target : (window.event ? window.event.target : null);
  if (btn) btn.classList.add('active');
  filtroCategoria = cat;
  render();
}

/* ── Buscador ── */
function buscarProducto(query) {
  busqueda = query.toLowerCase().trim();
  render();
}

/* ── Filtrar productos ── */
function _filtrados() {
  let lista = [...productos];

  if (filtroCategoria !== 'todos') {
    lista = lista.filter(p => p.categoria === filtroCategoria);
  }

  if (busqueda) {
    lista = lista.filter(p =>
      p.nombre.toLowerCase().includes(busqueda) ||
      p.descripcion.toLowerCase().includes(busqueda) ||
      p.madera.toLowerCase().includes(busqueda)
    );
  }

  return lista;
}

/* ── Render ── */
function render() {
  const lista = _filtrados();
  _renderGrid(lista);
  _actualizarBadge();
}

function _renderGrid(lista) {
  const cont = document.getElementById('grid');
  if (!cont) return;

  if (lista.length === 0) {
    cont.innerHTML = '<div class="empty">No se encontraron productos</div>';
    return;
  }

  cont.innerHTML = lista.map(p => `
    <div class="prod-card" onclick="verDetalle(${p.id})">
      <div class="prod-img">
        ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}"/>` : `<span class="prod-ph">${CATEGORIAS[p.categoria].icono}</span>`}
      </div>
      <div class="prod-body">
        <div class="prod-cat">${CATEGORIAS[p.categoria].icono}</div>
        <div class="prod-name">${p.nombre}</div>
        <div class="prod-madera">${p.madera}</div>
        <div class="prod-price">$${p.precio.toLocaleString()}</div>
        <button class="prod-btn" onclick="event.stopPropagation();agregarCarrito(${p.id})">
          <i class="fas fa-shopping-bag"></i> Agregar
        </button>
      </div>
    </div>
  `).join('');
}

function _actualizarBadge() {
  const badge = document.getElementById('cartBadge');
  if (badge) badge.textContent = cart.length;
}

/* ── Ver detalle ── */
function verDetalle(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  const modal = document.getElementById('productModal');
  const pmImg = document.getElementById('pmImg');
  const pmBody = document.getElementById('pmBody');

  if (modal && pmImg && pmBody) {
    pmImg.innerHTML = prod.imagen ? `<img src="${prod.imagen}"/>` : `<span style="font-size:60px;">${CATEGORIAS[prod.categoria].icono}</span>`;
    pmBody.innerHTML = `
      <h2>${prod.nombre}</h2>
      <p class="prod-cat">${CATEGORIAS[prod.categoria].icono} ${prod.categoriaNombre}</p>
      <p class="prod-madera">Madera: ${prod.madera}</p>
      <p class="prod-dim">Dimensiones: ${prod.dimensiones}</p>
      <p class="prod-desc">${prod.descripcion}</p>
      <div class="prod-price-lg">$${prod.precio.toLocaleString()}</div>
      <button class="btn-quote-wa" onclick="agregarCarrito(${prod.id}); closeProductModal();">
        <i class="fas fa-shopping-bag"></i> Agregar al carrito
      </button>
    `;
    modal.style.display = 'flex';
  }
}

function closeProductModal() {
  const modal = document.getElementById('productModal');
  if (modal) modal.style.display = 'none';
}

/* ── Carrito ── */
function agregarCarrito(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  cart.push(prod);
  DB.saveCart(cart);
  _actualizarBadge();
  mostrarToast(`${prod.nombre} agregado al carrito`);
}

function eliminarDelCarrito(index) {
  cart.splice(index, 1);
  DB.saveCart(cart);
  _actualizarBadge();
  renderCarrito();
}

function renderCarrito() {
  const cont = document.getElementById('cpBody');
  if (!cont) return;

  if (cart.length === 0) {
    cont.innerHTML = '<div class="empty">Tu carrito está vacío</div>';
    return;
  }

  let total = 0;
  cont.innerHTML = cart.map((p, i) => {
    total += p.precio;
    return `
      <div class="cp-item">
        <div class="cp-item-info">
          <div class="cp-item-name">${p.nombre}</div>
          <div class="cp-item-detail">${p.madera} · ${p.dimensiones}</div>
        </div>
        <div class="cp-item-price">$${p.precio.toLocaleString()}</div>
        <button class="cp-remove" onclick="eliminarDelCarrito(${i})">✕</button>
      </div>
    `;
  }).join('');

  const totalEl = document.getElementById('cpTotal');
  if (totalEl) totalEl.textContent = `$${total.toLocaleString()}`;
}

function _actualizarCarrito() {
  renderCarrito();
}

/* ── Checkout por WhatsApp ── */
function checkout() {
  if (cart.length === 0) {
    mostrarToast('El carrito está vacío');
    return;
  }

  let msg = 'Hola, quiero comprar los siguientes productos:%0A';
  let total = 0;
  cart.forEach(p => {
    msg += `- ${p.nombre} (${p.madera}): $${p.precio.toLocaleString()}%0A`;
    total += p.precio;
  });
  msg += `%0ATotal: $${total.toLocaleString()}`;

  window.open(`https://wa.me/573007354244?text=${msg}`, '_blank');
}

/* ── Toast ── */
function mostrarToast(mensaje) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = mensaje;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

/* ── Abrir/cerrar carrito ── */
function openCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (panel && overlay) {
    panel.classList.add('open');
    overlay.classList.add('open');
  }
}

function closeCart() {
  const panel = document.getElementById('cartPanel');
  const overlay = document.getElementById('cartOverlay');
  if (panel && overlay) {
    panel.classList.remove('open');
    overlay.classList.remove('open');
  }
}

/* ── Toggle menú mobile ── */
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

/* ── Cotizador ── */
function calcQuote() {
  const pieza = document.getElementById('qPieza')?.value;
  const madera = document.getElementById('qMadera')?.value;
  const ancho = parseInt(document.getElementById('qAncho')?.value) || 0;
  const alto = parseInt(document.getElementById('qAlto')?.value) || 0;

  if (!pieza || !madera || !ancho || !alto) return;

  let basePrice = 0;
  const preciosBase = {
    'marco': 45000,
    'repisa': 65000,
    'bandeja': 35000,
    'portallaves': 25000,
    'mesa': 150000,
    'personalizado': 80000
  };
  basePrice = preciosBase[pieza] || 50000;

  const multiplicadoresMadera = { 'pino': 1, 'cedro': 1.4, 'nogal': 1.8, 'roble': 2.2 };
  const multMadera = multiplicadoresMadera[madera] || 1;

  const area = (ancho * alto) / 10000;
  const precio = Math.round(basePrice * multMadera * area);

  const priceEl = document.getElementById('qrPrice');
  if (priceEl) priceEl.textContent = `$${precio.toLocaleString()}`;
}

function sendQuoteWa() {
  const pieza = document.getElementById('qPieza')?.value || '';
  const madera = document.getElementById('qMadera')?.value || '';
  const ancho = document.getElementById('qAncho')?.value || '';
  const alto = document.getElementById('qAlto')?.value || '';
  const precio = document.getElementById('qrPrice')?.textContent || '';

  const msg = `Hola, quiero cotizar:%0A- Pieza: ${pieza}%0A- Madera: ${madera}%0A- Dimensiones: ${ancho}x${alto}cm%0A- Precio estimado: ${precio}`;

  window.open(`https://wa.me/573007354244?text=${msg}`, '_blank');
}