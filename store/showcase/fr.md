---
title: Démonstration des fonctionnalités de Markdown Viewer
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Démonstration des fonctionnalités de Markdown Viewer

Lorsque vous ouvrez un fichier `.md` dans le navigateur, il est rendu **automatiquement**. La table des matières, le thème et la taille de police se modifient depuis la barre supérieure, et la touche `?` affiche les raccourcis clavier.

> [!NOTE]
> Les encadrés d'alerte de style GitHub sont pris en charge.

> [!TIP]
> Lorsque vous survolez un diagramme avec la souris, les boutons **Voir le code / Copier / Enregistrer en SVG / Agrandir** apparaissent.

> [!WARNING]
> Pour ouvrir des fichiers locaux, vous devez activer « Autoriser l'accès aux URL de fichier » dans les paramètres de l'extension.

## Diagrammes Mermaid

### Diagramme de flux

```mermaid
flowchart LR
    A[Réception commande] --> B{Moyen de paiement}
    B -->|Carte| C[Autorisation carte]
    B -->|Virement| D[Vérif. du virement]
    B -->|Points| E[Déduction de points]
    C --> F[(BD commandes)]
    D --> F
    E --> F
```

### Séquence

```mermaid
sequenceDiagram
    participant U as Utilisateur
    participant W as Serveur web
    participant A as Serveur d'auth.
    U->>W: Demande de connexion
    W->>A: Vérification du jeton
    A-->>W: Vérification terminée
    W-->>U: Écran principal
```

### Gantt / Camembert

```mermaid
gantt
    title Calendrier de lancement de l'app
    dateFormat YYYY-MM-DD
    section Développement
    Développer les fonctions :a1, 2026-01-05, 10d
    Tests    :after a1, 5d
    section Lancement
    Validation du store :2026-01-26, 7d
```

```mermaid
pie title Parts de marché des navigateurs (exemple)
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "Autres" : 8
```

## Coloration syntaxique

```java
/**
 * Calcul du total du panier
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // somme quantité × prix unitaire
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

Code en ligne : `Array.prototype.map` et le raccourci <kbd>Ctrl</kbd>+<kbd>P</kbd>.

## Tableau

| Thème | Arrière-plan | Usage |
|:--|:--:|--:|
| Clair | Blanc | Par défaut |
| Sombre | Noir | Nocturne |
| Ivoire | Couleur ivoire | Lecture longue |

## Liste de contrôle

- [x] Rendu Mermaid
- [x] Formules KaTeX
- [ ] Réfléchir à la prochaine fonctionnalité

## Formules

Formule en ligne $E = mc^2$ et formule en bloc :

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## Notes de bas de page et divers

La formule quadratique[^1] permet de trouver les solutions d'une équation du second degré.

<details>
<summary>Réduire/Développer</summary>

Ceci est un contenu masqué.

</details>

---

[^1]: Équation de la forme $ax^2 + bx + c = 0$.
