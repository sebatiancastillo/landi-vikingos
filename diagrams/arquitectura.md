# Arquitectura del Sistema - Artemadera

```mermaid
graph TD
    subgraph Cliente
        Browser[ Navegador / Móvil ]
    end

    subgraph Frontend
        HTML[ HTML/CSS/JS ]
        WA[ WhatsApp ]
    end

    subgraph Backend
        API[ Flask API ]
        DB[ SQLite ]
    end

    Browser --> HTML
    HTML --> WA
    WA --> API
    API --> DB
```

---

## Flujo de Datos

```mermaid
flowchart LR
    A[Usuario] --> B[Catálogo]
    B --> C[Carrito]
    C --> D[WhatsApp]
    D --> E[Pedido]
    E --> F[Base de Datos]
```

---

## Modelo Entidad-Relación

```mermaid
erDiagram
    PEDIDOS ||--o{ PEDIDO_ITEMS : contains
    PRODUCTOS ||--o{ PEDIDO_ITEMS : included_in
    
    PEDIDOS {
        int id PK
        string cliente_nombre
        string cliente_telefono
        int total
        string estado
        datetime created_at
    }
    
    PRODUCTOS {
        int id PK
        string nombre
        string categoria
        int precio
        int stock
    }
    
    PEDIDO_ITEMS {
        int id PK
        int pedido_id FK
        int producto_id FK
        int cantidad
        int precio_unitario
    }
```