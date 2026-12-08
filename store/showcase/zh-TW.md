---
title: Markdown Viewer 功能範例
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Markdown Viewer 功能範例

在瀏覽器中開啟 `.md` 檔案，就會**自動**轉譯。目錄、主題與字型大小都可以在頂端列調整，按下 `?` 即可查看快速鍵。

> [!NOTE]
> 支援 GitHub 風格的提示方塊。

> [!TIP]
> 將滑鼠游標移到圖表上，就會出現**檢視程式碼 / 複製 / 儲存 SVG / 放大檢視**按鈕。

> [!WARNING]
> 若要開啟本機檔案，必須在擴充功能設定中開啟「允許存取檔案網址」。

## Mermaid 圖表

### 流程圖

```mermaid
flowchart LR
    A[接收訂單] --> B{付款方式}
    B -->|信用卡| C[信用卡授權]
    B -->|銀行轉帳| D[確認入帳]
    B -->|點數| E[扣除點數]
    C --> F[(訂單資料庫)]
    D --> F
    E --> F
```

### 循序圖

```mermaid
sequenceDiagram
    participant U as 使用者
    participant W as 網頁伺服器
    participant A as 驗證伺服器
    U->>W: 登入請求
    W->>A: 驗證權杖
    A-->>W: 驗證完成
    W-->>U: 主畫面
```

### 甘特圖 / 圓餅圖

```mermaid
gantt
    title 應用程式上架時程
    dateFormat YYYY-MM-DD
    section 開發
    功能實作 :a1, 2026-01-05, 10d
    測試     :after a1, 5d
    section 上架
    商店審核 :2026-01-26, 7d
```

```mermaid
pie title 瀏覽器市占率（範例）
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "其他" : 8
```

## 程式碼醒目提示

```java
/**
 * 計算購物車總額
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // 加總 數量 × 單價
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

行內程式碼：`Array.prototype.map` 與快速鍵 <kbd>Ctrl</kbd>+<kbd>P</kbd>。

## 表格

| 主題 | 背景 | 用途 |
|:--|:--:|--:|
| 淺色 | 白色 | 預設 |
| 深色 | 黑色 | 夜間 |
| 象牙白 | 象牙白色 | 長文閱讀 |

## 核取清單

- [x] Mermaid 轉譯
- [x] KaTeX 數學公式
- [ ] 構思下一個功能

## 數學公式

行內公式 $E = mc^2$ 與區塊公式：

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## 註腳與其他

公式解[^1]可用來求出一元二次方程式的解。

<details>
<summary>摺疊/展開</summary>

這是隱藏的內容。

</details>

---

[^1]: 形如 $ax^2 + bx + c = 0$ 的方程式。
