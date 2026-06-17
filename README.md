# 望江哲学疗愈 · 哲学倾向图谱

望江哲学疗愈旗下的模块化哲学倾向测评：价值、认知、生命、社会四个层面，可单层、组合或完整 60 题测试。不打分，不诊断，只呈现倾向结构。

## 内容配置（CSV）

题库、画像、张力规则等可在 `data/csv/` 用表格编辑，构建为 `lib/generated/content.json`。

```bash
npm run content:build    # CSV → JSON（改 CSV 后执行，日常用这个）
npm run content:export   # 从 lib/legacy 重新导出 CSV（⚠️ 会覆盖 data/csv/brand.csv 等文件，慎用）
npm run content:sync     # export + build（同上警告，不推荐日常使用）
```

说明见 [data/README.md](data/README.md)。

## 开发

```bash
npm install
npm run content:build   # 首次或更新 CSV 后
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

## 构建

```bash
npm run build
npm start
```

## 功能概览

- 首页 `/`：产品介绍与引导（Stitch 配色统一版落地页）
- 选择页 `/start`：选择 1–4 个层面，或一键完整测试
- 测试页：Likert 量表、进度保存（localStorage）、断点续答
- 报告页：单层 / 组合 / 完整报告，倾向光谱、张力、资源与受阻、哲学视角、行动练习
- 说明页：产品介绍与免责声明

## 目录

- `data/csv/` — 可编辑内容源（题库、画像、张力、维度文案等）
- `lib/generated/content.json` — 构建产物（运行时加载）
- `lib/content/` — 内容加载与规则求值
- `lib/scoring.ts` — 计分与等级
- `lib/reportRules.ts` / `lib/reportGenerator.ts` — 报告规则引擎
- `app/` — 页面路由
