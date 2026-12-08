---
title: Markdown Viewer Feature Sample
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Markdown Viewer Feature Sample

Open a `.md` file in your browser and it is rendered **automatically**. You can change the table of contents, theme, and font size from the top bar, and press `?` to see the keyboard shortcuts.

> [!NOTE]
> GitHub-style alert boxes are supported.

> [!TIP]
> Hover over a diagram to reveal the **View code / Copy / Save SVG / Enlarge** buttons.

> [!WARNING]
> To open local files, you need to turn on "Allow access to file URLs" in the extension settings.

## Mermaid Diagrams

### Flowchart

```mermaid
flowchart LR
    A[Order received] --> B{Payment method}
    B -->|Card| C[Card approval]
    B -->|Bank transfer| D[Deposit check]
    B -->|Points| E[Deduct points]
    C --> F[(Order DB)]
    D --> F
    E --> F
```

### Sequence

```mermaid
sequenceDiagram
    participant U as User
    participant W as Web server
    participant A as Auth server
    U->>W: Login request
    W->>A: Verify token
    A-->>W: Verified
    W-->>U: Main screen
```

### Gantt / Pie

```mermaid
gantt
    title App Release Schedule
    dateFormat YYYY-MM-DD
    section Development
    Implement features :a1, 2026-01-05, 10d
    Testing            :after a1, 5d
    section Release
    Store review :2026-01-26, 7d
```

```mermaid
pie title Browser Market Share (Example)
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "Other" : 8
```

## Code Highlighting

```java
/**
 * Calculate the cart total
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // Sum of quantity × unit price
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

Inline code: `Array.prototype.map` and the shortcut <kbd>Ctrl</kbd>+<kbd>P</kbd>.

## Tables

| Theme | Background | Use |
|:--|:--:|--:|
| Light | White | Default |
| Dark | Black | Night |
| Ivory | Ivory | Long reads |

## Checklist

- [x] Mermaid rendering
- [x] KaTeX math
- [ ] Think about the next feature

## Math

Inline math $E = mc^2$ and a block equation:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## Footnotes and More

The quadratic formula[^1] gives the solutions of a quadratic equation.

<details>
<summary>Collapse/Expand</summary>

This is hidden content.

</details>

---

[^1]: An equation of the form $ax^2 + bx + c = 0$.
