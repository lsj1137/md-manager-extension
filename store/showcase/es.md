---
title: Muestra de funciones de Markdown Viewer
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Muestra de funciones de Markdown Viewer

Al abrir un archivo `.md` en el navegador, se renderiza **automáticamente**. Puedes cambiar el índice, el tema y el tamaño de fuente desde la barra superior, y al pulsar `?` aparecen los atajos de teclado.

> [!NOTE]
> Admite cuadros de aviso al estilo de GitHub.

> [!TIP]
> Al pasar el ratón sobre un diagrama aparecen los botones **Ver código / Copiar / Guardar SVG / Ampliar**.

> [!WARNING]
> Para abrir archivos locales, debes activar "Permitir el acceso a las URL de archivo" en la configuración de la extensión.

## Diagramas Mermaid

### Diagrama de flujo

```mermaid
flowchart LR
    A[Recepción del pedido] --> B{Método de pago}
    B -->|Tarjeta| C[Autorización de tarjeta]
    B -->|Transferencia| D[Confirmación de ingreso]
    B -->|Puntos| E[Descuento de puntos]
    C --> F[(BD de pedidos)]
    D --> F
    E --> F
```

### Secuencia

```mermaid
sequenceDiagram
    participant U as Usuario
    participant W as Servidor web
    participant A as Servidor de auth.
    U->>W: Solicitud de inicio de sesión
    W->>A: Verificar token
    A-->>W: Verificación completada
    W-->>U: Pantalla principal
```

### Gantt / Circular

```mermaid
gantt
    title Calendario de lanzamiento de la app
    dateFormat YYYY-MM-DD
    section Desarrollo
    Implementar funciones :a1, 2026-01-05, 10d
    Pruebas    :after a1, 5d
    section Lanzamiento
    Revisión de la tienda :2026-01-26, 7d
```

```mermaid
pie title Cuota de navegadores (ejemplo)
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "Otros" : 8
```

## Resaltado de código

```java
/**
 * Calcular el total del carrito
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // suma de cantidad × precio unitario
}
```

```sql
SELECT id, name, price
  FROM products
 WHERE category = 'book'
   AND stock > 0;
```

```diff
- const width = 32;
+ const width = 48;
```

Código en línea: `Array.prototype.map` y el atajo <kbd>Ctrl</kbd>+<kbd>P</kbd>.

## Tabla

| Tema | Fondo | Uso |
|:--|:--:|--:|
| Claro | Blanco | Predeterminado |
| Oscuro | Negro | Nocturno |
| Marfil | Color marfil | Lectura larga |

## Lista de tareas

- [x] Renderizado de Mermaid
- [x] Fórmulas con KaTeX
- [ ] Pensar en la próxima función

## Fórmulas

Fórmula en línea $E = mc^2$ y fórmula en bloque:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## Notas al pie y otros

La fórmula cuadrática[^1] permite hallar las soluciones de una ecuación de segundo grado.

<details>
<summary>Contraer/Expandir</summary>

Este es el contenido oculto.

</details>

---

[^1]: Ecuación de la forma $ax^2 + bx + c = 0$.
