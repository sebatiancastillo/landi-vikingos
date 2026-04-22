# Diagramas de Flujo - Artemadera

## Flujo de Usuario: Compra

```mermaid
flowchart TD
    A[Usuario entra al sitio] --> B{¿Ya sabe lo que quiere?}
    
    B -->|Sí| C[Busca en catálogo]
    B -->|No| D[Explora productos]
    B -->|Personalizado| E[Usa cotizador]
    
    C --> F[Ve producto]
    D --> F
    E --> G[Calcula precio]
    
    F --> H[Agrega al carrito]
    G --> H
    
    H --> I{¿Más productos?}
    I -->|Sí| B
    I -->|No| J[Va al carrito]
    
    J --> K[Finaliza pedido]
    K --> L[Mensaje por WhatsApp]
    L --> M[Pedido confirmado]
```

---

## Flujo de Pedido

```mermaid
stateDiagram-v2
    [*] --> Pendiente
    Pendiente --> Confirmado: Vendedor confirma
    Confirmado --> EnProduccion: Inicia fabricación
    EnProduccion --> Listo: Terminado
    Listo --> Entregado: Cliente recibe
    Entregado --> [*]
    
    Confirmado --> Cancelado: Cliente cancela
    Cancelado --> [*]
```

---

## Flujo de Admin

```mermaid
flowchart LR
    A[Admin entra] --> B[Dashboard]
    B --> C{¿Qué necesita?}
    C -->|Ver pedidos| D[Lista pedidos]
    C -->|Gestionar productos| E[CRUD productos]
    C -->|Estadísticas| F[Métricas]
    D --> G[Actualiza estado]
    E --> H[Guarda cambios]
    F --> I[Visualiza datos]
```