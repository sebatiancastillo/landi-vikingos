/* ============================================
   Vikingos — Fuente única de datos de productos
   ============================================
   Este archivo es la única fuente de verdad para el catálogo.
   app.js y catalogo.js leen de window.PRODUCTS.
*/
(function () {
  const products = [
    { id:1, name:'Escritorio Flotante Minimalista', category:'Muebles', price:280000, emoji:'🪑', badge:'new', rating:4.8, reviews:12, desc:'Escritorio flotante con soporte oculto, acabado en roble. Diseño minimalista para tu home office.', sizes:['120x60cm'], colors:['#8B4513','#D2B48C','#5D4037'], variants:'Roble · Cedro · Nogal', wood:'roble', image:'', new:true },
    { id:2, name:'Soporte Elevador para Monitor', category:'Muebles', price:85000, emoji:'🖥️', badge:'hot', rating:4.9, reviews:8, desc:'Soporte elevador regulable para monitor hasta 32". Acabado en madera de pino.', sizes:['50x25cm'], colors:['#D2B48C','#8B4513'], variants:'Pino · Roble', wood:'pino', image:'', new:false },
    { id:3, name:'Organizador de Escritorio', category:'Muebles', price:65000, emoji:'📂', badge:null, rating:4.7, reviews:15, desc:'Desk caddy con compartimentos para lápices y documentos. Madera de cedro.', sizes:['30x20cm'], colors:['#5D4037','#D2B48C'], variants:'Cedro · Pino', wood:'cedro', image:'', new:false },
    { id:4, name:'Estante de Pared para Libros', category:'Muebles', price:120000, emoji:'📚', badge:null, rating:4.6, reviews:20, desc:'Estante flotante para libros, capacidad 15kg. Roble macizo.', sizes:['80x25cm'], colors:['#8B4513','#5D4037'], variants:'Roble', wood:'roble', image:'', new:false },
    { id:5, name:'Consola de Entrada Esbelta', category:'Organización', price:180000, emoji:'🚪', badge:'new', rating:5.0, reviews:6, desc:'Consola slim para recibidor, 30cm de profundidad. Diseño elegante.', sizes:['90x30x80cm'], colors:['#5D4037','#8B4513'], variants:'Nogal · Roble', wood:'nogal', image:'', new:true },
    { id:6, name:'Organizador Mudroom Compacto', category:'Organización', price:95000, emoji:'🗂️', badge:null, rating:4.5, reviews:18, desc:'Organizador con ganchos y repisa para llaves. Perfecto para entradas.', sizes:['40x15cm'], colors:['#D2B48C','#5D4037'], variants:'Cedro · Nogal', wood:'cedro', image:'', new:false },
    { id:7, name:'Banca de Entrada con Almacenaje', category:'Organización', price:220000, emoji:'🪑', badge:null, rating:4.8, reviews:9, desc:'Banca con cajón interno para zapatos. Roble con acabado en cera.', sizes:['80x40x45cm'], colors:['#8B4513','#5D4037'], variants:'Roble', wood:'roble', image:'', new:false },
    { id:8, name:'Llavero de Pared con Repisa', category:'Organización', price:45000, emoji:'🔑', badge:null, rating:4.4, reviews:22, desc:'Llavero con repisa pequeña, ganchos ocultos. Pino seleccionado.', sizes:['25x10cm'], colors:['#D2B48C','#8B4513'], variants:'Pino · Roble', wood:'pino', image:'', new:false },
    { id:9, name:'Espejos Decorativos', category:'Decoración', price:150000, emoji:'🪞', badge:'new', rating:4.9, reviews:11, desc:'Marco de madera con espejo biselado. Diseño moderno.', sizes:['60x80cm'], colors:['#5D4037','#8B4513','#D2B48C'], variants:'Nogal · Roble · Cedro', wood:'nogal', image:'', new:true },
    { id:10, name:'Cuadros Artesanales', category:'Decoración', price:85000, emoji:'🖼️', badge:null, rating:4.7, reviews:14, desc:'Retazos de madera formando arte abstracto. Pieza única.', sizes:['40x40cm'], colors:['#8B4513','#5D4037','#D2B48C'], variants:'Varios', wood:'varios', image:'', new:false },
    { id:11, name:'Repisas Híbridas de Diseño', category:'Decoración', price:95000, emoji:'🏺', badge:null, rating:4.6, reviews:16, desc:'Repisa con diseño geométrico. Cedro con acabado natural.', sizes:['60x20cm'], colors:['#D2B48C','#8B4513'], variants:'Cedro', wood:'cedro', image:'', new:false },
    { id:12, name:'Set de Portavasos Geométricos', category:'Decoración', price:45000, emoji:'🥛', badge:null, rating:4.8, reviews:25, desc:'Set de 4 portavasos con patrón geométrico. Nogal pulido.', sizes:['10x10x5cm'], colors:['#5D4037','#8B4513'], variants:'Nogal · Roble', wood:'nogal', image:'', new:false }
  ];
  window.PRODUCTS = products;
})();