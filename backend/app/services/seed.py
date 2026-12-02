"""Datos iniciales del catálogo.

Se cargan una sola vez (marcados con `seed_catalog_v1` en config) para que el
catálogo público no arranque vacío. Los productos pueden editarse o borrarse
desde el panel sin que reaparezcan al reiniciar el servidor.
"""
import json

from backend.config.database import get_db_connection

SEED_KEY = 'seed_catalog_v1'

CATEGORIAS = [
    ('muebles-flotantes', 'Muebles flotantes', 1),
    ('muebles-personalizados', 'Muebles personalizados', 2),
    ('servicios', 'Servicios', 3),
    ('decoracion', 'Decoración', 4),
]

PRODUCTOS = [
    {
        'sku': 'VK-001',
        'nombre': 'Repisa flotante Roble Oslo',
        'descripcion': 'Repisa flotante en roble con soporte oculto. Una pieza limpia y funcional para libros, plantas o detalles que quieras exhibir.',
        'categoria': 'muebles-flotantes',
        'subcategoria': 'repisas',
        'precio': 145000,
        'materiales': ['Roble'],
        'dimensiones': '80 x 22 x 4 cm',
        'acabados': ['Natural', 'Nogal', 'Blanco'],
        'imagen': 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
        'galeria': [
            'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=900&q=80'
        ],
        'destacado': 1,
    },
    {
        'sku': 'VK-002',
        'nombre': 'Escritorio flotante Nordic',
        'descripcion': 'Escritorio suspendido con estructura metálica oculta. Diseñado para home office, con espacio libre para mantener el piso despejado.',
        'categoria': 'muebles-flotantes',
        'subcategoria': 'escritorios',
        'precio': 620000,
        'materiales': ['Roble', 'Acero'],
        'dimensiones': '120 x 60 x 4 cm',
        'acabados': ['Roble natural', 'Nogal'],
        'imagen': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
        'galeria': [
            'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80'
        ],
        'destacado': 1,
    },
    {
        'sku': 'VK-003',
        'nombre': 'Consola de entrada Valhalla',
        'descripcion': 'Consola de líneas rectas para recibidor. Su profundidad compacta funciona bien en pasillos y espacios pequeños.',
        'categoria': 'muebles-flotantes',
        'subcategoria': 'consolas',
        'precio': 480000,
        'materiales': ['Nogal'],
        'dimensiones': '90 x 30 x 75 cm',
        'acabados': ['Nogal', 'Roble'],
        'imagen': 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=900&q=80',
        'galeria': [
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80'
        ],
        'destacado': 1,
    },
    {
        'sku': 'VK-004',
        'nombre': 'Estante modular Fjord',
        'descripcion': 'Estante de pared con módulos abiertos para libros y objetos. Se adapta a distintos espacios y puede combinarse en varias piezas.',
        'categoria': 'muebles-flotantes',
        'subcategoria': 'estantes',
        'precio': 390000,
        'materiales': ['Pino', 'Roble'],
        'dimensiones': '150 x 25 x 45 cm',
        'acabados': ['Natural', 'Cedro'],
        'imagen': 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-005',
        'nombre': 'Mesa de comedor Yggdrasil',
        'descripcion': 'Mesa de comedor en madera maciza con cantos suavizados. Fabricada a la medida de tu espacio y número de comensales.',
        'categoria': 'muebles-personalizados',
        'subcategoria': 'mesas',
        'precio': 1850000,
        'materiales': ['Roble macizo'],
        'dimensiones': '180 x 90 x 76 cm',
        'acabados': ['Natural', 'Nogal', 'Tinta'],
        'imagen': 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80',
        'galeria': [
            'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80'
        ],
        'destacado': 1,
    },
    {
        'sku': 'VK-006',
        'nombre': 'Banca de entrada Skadi',
        'descripcion': 'Banca con cajón inferior para guardar zapatos o accesorios. Ideal para recibidores, habitaciones y espacios de descanso.',
        'categoria': 'muebles-personalizados',
        'subcategoria': 'bancas',
        'precio': 540000,
        'materiales': ['Roble'],
        'dimensiones': '90 x 40 x 45 cm',
        'acabados': ['Natural', 'Nogal'],
        'imagen': 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-007',
        'nombre': 'Gabinete a medida Runa',
        'descripcion': 'Gabinete diseñado según las medidas de tu espacio. Puertas, entrepaños y acabados se definen contigo antes de fabricar.',
        'categoria': 'muebles-personalizados',
        'subcategoria': 'gabinetes',
        'precio': 980000,
        'materiales': ['Cedro', 'MDF enchapado'],
        'dimensiones': 'A medida',
        'acabados': ['Natural', 'Blanco', 'Nogal'],
        'imagen': 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-008',
        'nombre': 'Instalación de muebles flotantes',
        'descripcion': 'Servicio de medición, nivelación e instalación de muebles flotantes. Incluye revisión del tipo de pared y anclaje adecuado.',
        'categoria': 'servicios',
        'subcategoria': 'instalacion',
        'precio': 120000,
        'materiales': ['Herrajes de alta resistencia'],
        'dimensiones': 'Según la pieza',
        'acabados': [],
        'imagen': 'https://images.unsplash.com/photo-1602872030219-ad2b9a54315c?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-009',
        'nombre': 'Diseño a medida de espacios',
        'descripcion': 'Asesoría de diseño para muebles y espacios en madera. Definimos medidas, materiales, distribución y acabados antes de fabricar.',
        'categoria': 'servicios',
        'subcategoria': 'diseno',
        'precio': 180000,
        'materiales': ['Asesoría'],
        'dimensiones': 'A convenir',
        'acabados': [],
        'imagen': 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-010',
        'nombre': 'Restauración de muebles',
        'descripcion': 'Recuperamos muebles en madera: limpieza, reparación, lijado y nuevo acabado. Evaluamos la pieza antes de cotizar.',
        'categoria': 'servicios',
        'subcategoria': 'restauracion',
        'precio': 250000,
        'materiales': ['Madera existente'],
        'dimensiones': 'Según la pieza',
        'acabados': ['Natural', 'Nogal', 'Barniz'],
        'imagen': 'https://images.unsplash.com/photo-1542621334-a254cf47733d?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
    {
        'sku': 'VK-011',
        'nombre': 'Espejo con marco de roble',
        'descripcion': 'Espejo decorativo con marco en roble. Una pieza cálida para baños, recibidores o dormitorios.',
        'categoria': 'decoracion',
        'subcategoria': 'espejos',
        'precio': 320000,
        'materiales': ['Roble', 'Espejo'],
        'dimensiones': '60 x 80 cm',
        'acabados': ['Natural', 'Nogal'],
        'imagen': 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 1,
    },
    {
        'sku': 'VK-012',
        'nombre': 'Set de cuadros geométricos',
        'descripcion': 'Composición de retazos de madera sobre bastidor. Cada set se arma con tonos y texturas seleccionadas a mano.',
        'categoria': 'decoracion',
        'subcategoria': 'cuadros',
        'precio': 195000,
        'materiales': ['Retazos de roble', 'Pino', 'Nogal'],
        'dimensiones': '40 x 40 cm (cada pieza)',
        'acabados': ['Natural'],
        'imagen': 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
        'galeria': [],
        'destacado': 0,
    },
]


def seed_catalog():
    conn = get_db_connection()
    try:
        seen = conn.execute('SELECT value FROM config WHERE key = ?', (SEED_KEY,)).fetchone()
        if seen:
            return

        for slug, nombre, orden in CATEGORIAS:
            conn.execute(
                'INSERT OR IGNORE INTO categorias (slug, nombre, orden, activo) VALUES (?, ?, ?, 1)',
                (slug, nombre, orden)
            )

        for p in PRODUCTOS:
            conn.execute(
                """INSERT OR IGNORE INTO productos
                   (sku, nombre, descripcion, categoria, subcategoria, precio, moneda,
                    materiales, dimensiones, acabados, imagen, galeria, estado,
                    destacado, demo, activo)
                   VALUES (?, ?, ?, ?, ?, ?, 'COP', ?, ?, ?, ?, ?, 'published', ?, 0, 1)""",
                (
                    p['sku'], p['nombre'], p['descripcion'], p['categoria'], p['subcategoria'],
                    p['precio'], json.dumps(p['materiales'], ensure_ascii=False),
                    p['dimensiones'], json.dumps(p['acabados'], ensure_ascii=False),
                    p['imagen'], json.dumps(p['galeria'], ensure_ascii=False), p['destacado'],
                )
            )

        conn.execute(
            "INSERT INTO config (key, value) VALUES (?, '1') "
            "ON CONFLICT(key) DO UPDATE SET value = '1', updated_at = CURRENT_TIMESTAMP",
            (SEED_KEY,)
        )
        conn.commit()
    finally:
        conn.close()
