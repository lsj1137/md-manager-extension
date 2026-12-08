---
title: Markdown Viewer 機能サンプル
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Markdown Viewer 機能サンプル

ブラウザーで `.md` ファイルを開くと、**自動的に**レンダリングされます。目次・テーマ・文字サイズは上部バーで変更でき、`?` を押すとショートカット一覧が表示されます。

> [!NOTE]
> GitHub スタイルのアラートボックスに対応しています。

> [!TIP]
> ダイアグラムにマウスを重ねると、**コード表示 / コピー / SVG 保存 / 拡大表示** ボタンが表示されます。

> [!WARNING]
> ローカルファイルを開くには、拡張機能の設定で「ファイルの URL へのアクセスを許可する」をオンにする必要があります。

## Mermaid ダイアグラム

### フローチャート

```mermaid
flowchart LR
    A[注文受付] --> B{支払い方法}
    B -->|カード| C[カード承認]
    B -->|銀行振込| D[入金確認]
    B -->|ポイント| E[ポイント差引]
    C --> F[(注文 DB)]
    D --> F
    E --> F
```

### シーケンス

```mermaid
sequenceDiagram
    participant U as ユーザー
    participant W as Web サーバー
    participant A as 認証サーバー
    U->>W: ログイン要求
    W->>A: トークン検証
    A-->>W: 検証完了
    W-->>U: メイン画面
```

### ガント / パイ

```mermaid
gantt
    title アプリ リリーススケジュール
    dateFormat YYYY-MM-DD
    section 開発
    機能実装 :a1, 2026-01-05, 10d
    テスト   :after a1, 5d
    section リリース
    ストア審査 :2026-01-26, 7d
```

```mermaid
pie title ブラウザーのシェア (例)
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "その他" : 8
```

## コードハイライト

```java
/**
 * カート合計の計算
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // 数量 × 単価を合算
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

インラインコード: `Array.prototype.map` とショートカット <kbd>Ctrl</kbd>+<kbd>P</kbd>。

## 表

| テーマ | 背景 | 用途 |
|:--|:--:|--:|
| ライト | 白 | 標準 |
| ダーク | 黒 | 夜間 |
| アイボリー | アイボリー色 | 長文読み |

## チェックリスト

- [x] Mermaid レンダリング
- [x] KaTeX 数式
- [ ] 次の機能を検討中

## 数式

インライン数式 $E = mc^2$ とブロック数式:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## 脚注とその他

解の公式[^1]は二次方程式の解を求めます。

<details>
<summary>折りたたむ/展開する</summary>

隠されたコンテンツです。

</details>

---

[^1]: $ax^2 + bx + c = 0$ の形の方程式。
