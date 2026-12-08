---
title: Markdown Viewer 功能示例
author: Markdown Viewer
tags: mermaid, katex, gfm
---

# Markdown Viewer 功能示例

在浏览器中打开 `.md` 文件，即会**自动**渲染。目录、主题和字号可在顶部栏中调整，按 `?` 可查看快捷键。

> [!NOTE]
> 支持 GitHub 风格的提示框。

> [!TIP]
> 将鼠标悬停在图表上，会出现**查看代码 / 复制 / 保存 SVG / 放大查看**按钮。

> [!WARNING]
> 要打开本地文件，需要在扩展程序设置中开启“允许访问文件网址”。

## Mermaid 图表

### 流程图

```mermaid
flowchart LR
    A[接收订单] --> B{支付方式}
    B -->|银行卡| C[银行卡授权]
    B -->|银行转账| D[确认到账]
    B -->|积分| E[扣除积分]
    C --> F[(订单数据库)]
    D --> F
    E --> F
```

### 时序图

```mermaid
sequenceDiagram
    participant U as 用户
    participant W as Web 服务器
    participant A as 认证服务器
    U->>W: 登录请求
    W->>A: 验证令牌
    A-->>W: 验证完成
    W-->>U: 主界面
```

### 甘特图 / 饼图

```mermaid
gantt
    title 应用发布计划
    dateFormat YYYY-MM-DD
    section 开发
    功能实现 :a1, 2026-01-05, 10d
    测试     :after a1, 5d
    section 发布
    应用商店审核 :2026-01-26, 7d
```

```mermaid
pie title 浏览器市场份额（示例）
    "Chrome" : 65
    "Edge" : 15
    "Safari" : 12
    "其他" : 8
```

## 代码高亮

```java
/**
 * 计算购物车合计
 */
public BigDecimal getTotal(List<Item> items) {
    return items.stream()
        .map(i -> i.getPrice().multiply(BigDecimal.valueOf(i.getQty())))
        .reduce(BigDecimal.ZERO, BigDecimal::add); // 汇总 数量 × 单价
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

行内代码：`Array.prototype.map` 与快捷键 <kbd>Ctrl</kbd>+<kbd>P</kbd>。

## 表格

| 主题 | 背景 | 用途 |
|:--|:--:|--:|
| 浅色 | 白色 | 默认 |
| 深色 | 黑色 | 夜间 |
| 象牙白 | 象牙白色 | 长文阅读 |

## 清单

- [x] Mermaid 渲染
- [x] KaTeX 公式
- [ ] 构思下一个功能

## 公式

行内公式 $E = mc^2$ 与块级公式：

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

## 脚注及其他

求根公式[^1]用于求解一元二次方程的根。

<details>
<summary>折叠/展开</summary>

这是隐藏的内容。

</details>

---

[^1]: 形如 $ax^2 + bx + c = 0$ 的方程。
