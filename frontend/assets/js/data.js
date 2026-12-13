/* ============================================
   Vikingos — Fuente única de datos
   ============================================
   Modelo de producto + categorías + configuración del sitio.
   app.js y catalogo.js leen de window.PRODUCTS / window.CATEGORIES / window.SITE_CONFIG.
*/
(function () {
  // ---------- API ----------
  // En desarrollo el frontend vive en :8010 y la API en :5000.
  // En producción, si no se define window.API_BASE, se usan rutas relativas.
  if (!window.API_BASE) {
    const devPorts = ['8010', '5501', '3000'];
    window.API_BASE = (location.protocol === 'http:' || location.protocol === 'https:') && devPorts.includes(location.port)
      ? `${location.protocol}//${location.hostname}:5000`
      : '';
  }

  // Convierte URLs relativas de la API (ej. /api/upload/uploads/foto.jpg)
  // en URLs absolutas que funcionan desde localhost o desde la red local.
  window.resolveAssetUrl = function (url) {
    if (!url || typeof url !== 'string') return '';
    if (/^(https?:)?\/\//i.test(url) || url.startsWith('data:')) return url;
    if (url.startsWith('/api/')) return (window.API_BASE || '') + url;
    return url;
  };

  window.escapeHtml = function (value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;'
    }[c] || c));
  };

  // ---------- Configuración del sitio ----------
  const WHATSAPP_NUMBER = '573224502005';
  window.WHATSAPP_NUMBER = WHATSAPP_NUMBER;
  window.SITE_CONFIG = {
    storeName: 'Vikingos',
    whatsappNumber: WHATSAPP_NUMBER,
    currency: 'COP',
    // true = oculta productos demo en el catálogo público
    hideDemo: true,
    // true = muestra una etiqueta "Demo" en las tarjetas demo
    showDemoBadge: true
  };

  // ---------- Categorías (editables desde el admin en etapa 2) ----------
  window.CATEGORIES = [
    {
      id: 'muebles-flotantes', name: 'Muebles flotantes', order: 1,
      subcategories: [
        { id: 'escritorios', name: 'Escritorios' },
        { id: 'repisas', name: 'Repisas' },
        { id: 'estantes', name: 'Estantes' },
        { id: 'consolas', name: 'Consolas' }
      ]
    },
    {
      id: 'muebles-personalizados', name: 'Muebles personalizados', order: 2,
      subcategories: [
        { id: 'mesas', name: 'Mesas' },
        { id: 'bancas', name: 'Bancas' },
        { id: 'gabinetes', name: 'Gabinetes' }
      ]
    },
    {
      id: 'servicios', name: 'Servicios', order: 3,
      subcategories: [
        { id: 'instalacion', name: 'Instalación' },
        { id: 'diseno', name: 'Diseño a medida' },
        { id: 'restauracion', name: 'Restauración' }
      ]
    },
    {
      id: 'decoracion', name: 'Decoración', order: 4,
      subcategories: [
        { id: 'espejos', name: 'Espejos' },
        { id: 'cuadros', name: 'Cuadros' },
        { id: 'accesorios', name: 'Accesorios' }
      ]
    }
  ];

  // ---------- Productos ----------
  // Los 12 productos existentes se migran al nuevo modelo y se marcan demo:true.
  // status:'published' para que el catálogo siga funcionando; demo:true los identifica.
  const products = [
    { id:1, sku:'P001', name:'Escritorio Flotante Minimalista', category:'muebles-flotantes', subcategory:'escritorios', description:'Escritorio flotante con soporte oculto, acabado en roble. Diseño minimalista para tu home office.', price:280000, currency:'COP', materials:['Roble'], dimensions:'120x60cm', finishes:['Roble','Cedro','Nogal'], image:'', gallery:[], status:'published', featured:true, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:2, sku:'P002', name:'Soporte Elevador para Monitor', category:'muebles-flotantes', subcategory:'estantes', description:'Soporte elevador regulable para monitor hasta 32". Acabado en madera de pino.', price:85000, currency:'COP', materials:['Pino'], dimensions:'50x25cm', finishes:['Pino','Roble'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:3, sku:'P003', name:'Organizador de Escritorio', category:'muebles-flotantes', subcategory:'accesorios', description:'Desk caddy con compartimentos para lápices y documentos. Madera de cedro.', price:65000, currency:'COP', materials:['Cedro'], dimensions:'30x20cm', finishes:['Cedro','Pino'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:4, sku:'P004', name:'Estante de Pared para Libros', category:'muebles-flotantes', subcategory:'estantes', description:'Estante flotante para libros, capacidad 15kg. Roble macizo.', price:120000, currency:'COP', materials:['Roble'], dimensions:'80x25cm', finishes:['Roble'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:5, sku:'P005', name:'Consola de Entrada Esbelta', category:'muebles-flotantes', subcategory:'consolas', description:'Consola slim para recibidor, 30cm de profundidad. Diseño elegante.', price:180000, currency:'COP', materials:['Nogal'], dimensions:'90x30x80cm', finishes:['Nogal','Roble'], image:'', gallery:[], status:'published', featured:true, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:6, sku:'P006', name:'Organizador Mudroom Compacto', category:'muebles-personalizados', subcategory:'gabinetes', description:'Organizador con ganchos y repisa para llaves. Perfecto para entradas.', price:95000, currency:'COP', materials:['Cedro'], dimensions:'40x15cm', finishes:['Cedro','Nogal'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:7, sku:'P007', name:'Banca de Entrada con Almacenaje', category:'muebles-personalizados', subcategory:'bancas', description:'Banca con cajón interno para zapatos. Roble con acabado en cera.', price:220000, currency:'COP', materials:['Roble'], dimensions:'80x40x45cm', finishes:['Roble'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:8, sku:'P008', name:'Llavero de Pared con Repisa', category:'decoracion', subcategory:'accesorios', description:'Llavero con repisa pequeña, ganchos ocultos. Pino seleccionado.', price:45000, currency:'COP', materials:['Pino'], dimensions:'25x10cm', finishes:['Pino','Roble'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:9, sku:'P009', name:'Espejos Decorativos', category:'decoracion', subcategory:'espejos', description:'Marco de madera con espejo biselado. Diseño moderno.', price:150000, currency:'COP', materials:['Nogal'], dimensions:'60x80cm', finishes:['Nogal','Roble','Cedro'], image:'', gallery:[], status:'published', featured:true, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:10, sku:'P010', name:'Cuadros Artesanales', category:'decoracion', subcategory:'cuadros', description:'Retazos de madera formando arte abstracto. Pieza única.', price:85000, currency:'COP', materials:['Varios'], dimensions:'40x40cm', finishes:['Varios'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:11, sku:'P011', name:'Repisas Híbridas de Diseño', category:'muebles-flotantes', subcategory:'repisas', description:'Repisa con diseño geométrico. Cedro con acabado natural.', price:95000, currency:'COP', materials:['Cedro'], dimensions:'60x20cm', finishes:['Cedro'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' },
    { id:12, sku:'P012', name:'Set de Portavasos Geométricos', category:'decoracion', subcategory:'accesorios', description:'Set de 4 portavasos con patrón geométrico. Nogal pulido.', price:45000, currency:'COP', materials:['Nogal'], dimensions:'10x10x5cm', finishes:['Nogal','Roble'], image:'', gallery:[], status:'published', featured:false, demo:true, createdAt:'2026-11-30', updatedAt:'2026-11-30' }
  ];
  window.PRODUCTS = products;

  // Normaliza un producto (formato data.js o formato API) al esquema interno del frontend
  window.normalizeProduct = function (p) {
    if (!p) return p;
    const parseArr = (v) => {
      if (Array.isArray(v)) return v;
      if (typeof v === 'string') { try { const r = JSON.parse(v); return Array.isArray(r) ? r : []; } catch (e) { return v.split(',').map(s=>s.trim()).filter(Boolean); } }
      return [];
    };
    const isApi = (p.nombre !== undefined || p.precio !== undefined || p.categoria !== undefined && p.category === undefined);
    if (isApi) {
      return {
        id: p.id,
        sku: p.sku || ('P' + String(p.id).padStart(3, '0')),
        name: p.nombre || '',
        category: p.categoria || '',
        subcategory: p.subcategoria || '',
        description: p.descripcion || '',
        desc: p.descripcion || '',
        price: (p.precio != null) ? p.precio : null,
        currency: p.moneda || 'COP',
        materials: parseArr(p.materiales),
        dimensions: p.dimensiones || '',
        finishes: parseArr(p.acabados),
        image: window.resolveAssetUrl(p.imagen || ''),
        gallery: parseArr(p.galeria).map(window.resolveAssetUrl),
        status: p.estado || 'draft',
        featured: p.destacado === 1 || p.destacado === true,
        demo: p.demo === 1 || p.demo === true,
        emoji: p.emoji || '🪑',
        badge: p.badge || null,
        rating: p.rating || 0,
        reviews: p.reviews || 0,
        colors: p.colors || [],
        variants: p.variants || (Array.isArray(p.acabados) ? p.acabados.join(' · ') : ''),
        sizes: p.sizes || (p.dimensiones ? [p.dimensiones] : []),
        wood: p.wood || '',
        createdAt: p.created_at || '',
        updatedAt: p.updated_at || ''
      };
    }
    return {
      id: p.id,
      sku: p.sku || ('P' + String(p.id).padStart(3, '0')),
      name: p.name || '',
      category: p.category || '',
      subcategory: p.subcategory || '',
      description: p.description || p.desc || '',
      desc: p.desc || p.description || '',
      price: (p.price != null) ? p.price : null,
      currency: p.currency || 'COP',
      materials: p.materials || [],
      dimensions: p.dimensions || (p.sizes && p.sizes[0]) || '',
      finishes: p.finishes || (p.variants ? p.variants.split('·').map(s=>s.trim()).filter(Boolean) : []),
      image: window.resolveAssetUrl(p.image || ''),
      gallery: (p.gallery || []).map(window.resolveAssetUrl),
      status: p.status || 'draft',
      featured: p.featured !== undefined ? !!p.featured : !!p.new,
      demo: !!p.demo,
      emoji: p.emoji || '🪑',
      badge: p.badge || null,
      rating: p.rating || 0,
      reviews: p.reviews || 0,
      colors: p.colors || [],
      variants: p.variants || (p.finishes || []).join(' · '),
      sizes: p.sizes || (p.dimensions ? [p.dimensions] : []),
      wood: p.wood || '',
      createdAt: p.createdAt || p.created_at || '',
      updatedAt: p.updatedAt || p.updated_at || ''
    };
  };
})();
