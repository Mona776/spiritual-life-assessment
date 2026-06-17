# 内容配置（CSV）

测评内容通过 CSV 维护，构建时生成 `lib/generated/content.json`。

## 工作流

```bash
# 1. 编辑 data/csv/*.csv（可用 Excel / 飞书表格导出 UTF-8 CSV）

# 2. 构建 JSON
npm run content:build

# 3. 启动或构建站点
npm run dev
npm run build   # 已自动先执行 content:build
```

## ⚠️ 关于 content:sync 的警告

`content:sync`（= `content:export` + `content:build`）会先从 `scripts/export-content.ts` 的**硬编码数据**重新生成 CSV，再构建 JSON。这会**覆盖** `data/csv/brand.csv` 等手动修改的文件。

**日常工作流**：直接编辑 CSV → `npm run content:build`，不要用 `content:sync`。

如果非要用 `content:sync`，需先同步更新 `scripts/export-content.ts` 里对应的硬编码常量（如 `ASSESSMENT_NAME`、`ASSESSMENT_TAGLINE`）。

## CSV 文件说明

| 文件 | 说明 |
|------|------|
| `brand.csv` | 站点名、测评名、标语 |
| `layers.csv` | 四个层面模块文案 |
| `dimensions.csv` | 十二维度标签与五级解读 |
| `questions.csv` | 60 道题目 |
| `layer_portraits.csv` | 16 个单层画像文案 |
| `layer_portrait_rules.csv` | 单层画像匹配规则 |
| `core_portraits.csv` | 16 个跨层核心画像文案 |
| `portrait_match_rules.csv` | 跨层画像匹配规则 |
| `tension_rules.csv` | 张力规则（单层 + 跨层） |
| `philosophy.csv` | 各层面哲学视角 |
| `practices.csv` | 各层面行动练习 |
| `portrait_images.csv` | imageKey → 图片路径 |
| `full_title_suffixes.csv` | 完整报告 fallback 后缀 |

## 匹配规则字段（layer_portrait_rules）

- `high_dimensions` / `low_dimensions`：管道符分隔，须全部满足
- `high_dimensions_any`：至少一个为高
- `exclude_low_dimensions`：这些维度不能为低
- `exclude_high_dimensions`：这些维度不能为高
- `min_low_count`：该层低维数量下限
- `require_no_high`：该层无任何高维时为 true

## 张力规则字段（tension_rules）

- `scope`：`single` 或 `cross`
- `layer_scope`：单层时填 value / cognition / life / social
- `high_dimensions` / `low_dimensions`：维度条件
- `high_layers` / `low_layers`：层面总分条件（如 value 高 + life 低）
