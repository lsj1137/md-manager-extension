---
title: Markdown Viewer Funktionsbeispiel
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Markdown Viewer Funktionsbeispiel

Wenn du im Browser eine `.md`-Datei öffnest, wird sie **automatisch** gerendert. Inhaltsverzeichnis, Design und Schriftgröße lassen sich in der oberen Leiste ändern, und mit `?` werden die Tastenkürzel angezeigt.

> [!NOTE]
> Hinweisboxen im GitHub-Stil werden unterstützt.

> [!TIP]
> Fährst du mit der Maus über ein Diagramm, erscheinen die Schaltflächen **Code anzeigen / Kopieren / SVG speichern / Vergrößern**.

> [!WARNING]
> Lokale Dateien lassen sich nur öffnen, wenn in den Erweiterungseinstellungen „Zugriff auf Datei-URLs zulassen“ aktiviert ist.

## Mermaid-Diagramme

### Flussdiagramm

```mermaid
flowchart LR
    A[Bestelleingang] --> B{Zahlungsart}
    B -->|Karte| C[Kartenfreigabe]
    B -->|Überweisung| D[Zahlungseingang]
    B -->|Punkte| E[Punkteabzug]
    C --> F[(Bestell-DB)]
    D --> F
    E --> F
```

### Sequenz

```mermaid
sequenceDiagram
    participant U as Nutzer
    participant W as Webserver
    participant A as Auth-Server
    U->>W: Anmeldeanfrage
    W->>A: Token prüfen
    A-->>W: Prüfung abgeschlossen
    W-->>U: Startseite
```

### Gantt / Kreis

```mermaid
gantt
    title Zeitplan für den App-Release
    dateFormat YYYY-MM-DD
    section Entwicklung
    Funktionen umsetzen :a1, 2026-01-05, 10d
    Tests    :after a1, 5d
    section Release
    Store-Prüfung :2026-01-26, 7d
```

```mermaid
pie title Browser-Marktanteile (Beispiel)
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "Sonstige" : 8
```

## Code-Hervorhebung

```java
/**
 * Warenkorbsumme berechnen
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // Menge × Einzelpreis aufsummieren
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

Inline-Code: `Array.prototype.map` und das Tastenkürzel <kbd>Ctrl</kbd>+<kbd>P</kbd>.

## Tabelle

| Design | Hintergrund | Verwendung |
|:--|:--:|--:|
| Hell | Weiß | Standard |
| Dunkel | Schwarz | Nachts |
| Elfenbein | Elfenbeinfarben | Lange Texte |

## Checkliste

- [x] Mermaid-Rendering
- [x] KaTeX-Formeln
- [ ] Über die nächste Funktion nachdenken

## Formeln

Inline-Formel $E = mc^2$ und Blockformel:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## Fußnoten und mehr

Die Lösungsformel[^1] liefert die Lösungen einer quadratischen Gleichung.

<details>
<summary>Ein-/Ausklappen</summary>

Dies ist ein verborgener Inhalt.

</details>

---

[^1]: Gleichung der Form $ax^2 + bx + c = 0$.
