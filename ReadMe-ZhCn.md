<div align="center">

# 研发效能分析工具

### 互联网研发人效分析平台

基于 **DORA 指标** 与 **SPACE 框架** 构建的数据驱动研发效能分析平台，帮助工程团队发现瓶颈、优化流程，实现持续高效的交付。

[English Documentation](./README.md)

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0.1-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.16-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)
![pnpm](https://img.shields.io/badge/pnpm-9.x-F69220?logo=pnpm)

</div>

---

## 目录

- [功能特性](#功能特性)
- [技术栈](#技术栈)
- [环境依赖](#环境依赖)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [开发规范](#开发规范)
- [常见问题排查](#常见问题排查)
- [贡献指南](#贡献指南)

---

## 功能特性

- **DORA 指标计算器** — 计算四大核心 DORA 指标（部署频率、变更前置时间、变更失败率、服务恢复时间），自动评估团队绩效等级（精英 / 高效 / 中等 / 待改进）
- **SPACE 框架评估** — 多维度开发者生产力评估，涵盖满意度、绩效、活动、沟通、效率五大维度
- **行业对标分析** — 可视化展示全球 DORA 2024 基准数据，与行业标准进行对标比较
- **效能仪表板** — 交互式图表（柱状图、雷达图、折线图、饼图），支持跨团队对比与趋势分析
- **实施指南** — 逐步引导建立研发效能实践体系，针对不同公司规模提供定制化建议
- **数据导出** — 将分析报告导出为 JSON 格式，便于后续处理

---

## 技术栈

### 前端框架

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [React](https://react.dev/) | 18.3.1 | 核心 UI 框架，基于组件化的用户界面构建 |
| [React DOM](https://react.dev/) | 18.3.1 | React 的浏览器 DOM 渲染器 |
| [React Router DOM](https://reactrouter.com/) | ^6.0.0 | 客户端路由管理库 |
| [TypeScript](https://www.typescriptlang.org/) | ~5.6.2 | 静态类型检查，增强 IDE 开发体验 |

### UI 组件与样式

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.16 | 原子化 CSS 框架，快速构建响应式 UI |
| [shadcn/ui](https://ui.shadcn.com/) | New York 风格 | 基于 Radix UI 的可复用组件库 |
| [Radix UI](https://www.radix-ui.com/) | ^1.x / ^2.x | 无障碍、无样式的 UI 基础组件（Accordion、Dialog、Dropdown、Tabs 等） |
| [Lucide React](https://lucide.dev/) | 0.364.0 | 提供简洁一致 SVG 图标的图标库 |
| [Framer Motion](https://www.framer.com/motion/) | 12.19.1 | 动画库，实现流畅的 UI 过渡效果 |
| [class-variance-authority](https://cva.style/) | 0.7.1 | 基于变体的组件样式管理工具 |
| [clsx](https://github.com/lukeed/clsx) | 2.1.1 | 条件化 className 拼接工具 |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 2.6.0 | 智能合并 Tailwind 类名，避免样式冲突 |
| [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) | 1.0.7 | Tailwind CSS 动画增强插件 |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.4 | 主题管理（亮色/暗色模式切换） |

### 数据可视化

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [Recharts](https://recharts.org/) | 2.12.4 | 组合式图表库（柱状图、折线图、雷达图、饼图） |
| [Chart.js](https://www.chartjs.org/) | 4.5.0 | 基于 Canvas 的灵活图表库 |
| [react-chartjs-2](https://react-chartjs-2.js.org/) | 5.3.0 | Chart.js 的 React 封装组件 |

### 表单与验证

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [React Hook Form](https://react-hook-form.com/) | 7.54.2 | 高性能表单状态管理 |
| [@hookform/resolvers](https://react-hook-form.com/) | 3.10.0 | React Hook Form 的验证 Schema 解析器 |
| [Zod](https://zod.dev/) | 3.24.1 | TypeScript 优先的 Schema 声明与验证库 |

### 工具库

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [date-fns](https://date-fns.org/) | ^3.0.0 | 现代化日期处理工具库 |
| [Sonner](https://sonner.emilkowal.dev/) | 1.7.2 | Toast 通知组件 |
| [cmdk](https://cmdk.paco.me/) | 1.0.0 | 命令面板组件 |
| [Embla Carousel](https://www.embla-carousel.com/) | 8.5.2 | 轻量级轮播图库 |
| [Vaul](https://vaul.emilkowal.dev/) | 1.1.2 | 抽屉（Drawer）组件 |
| [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) | 2.1.7 | 可调整大小的面板布局组件 |
| [input-otp](https://github.com/emilkowalski/input-otp) | 1.4.2 | OTP 验证码输入组件 |
| [react-day-picker](https://react-day-picker.js.org/) | 8.10.1 | 日期选择器组件 |

### 构建与开发工具链

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [Vite](https://vite.dev/) | 6.0.1 | 下一代前端构建工具，支持 HMR 热更新 |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 4.3.4 | 基于 Babel 的 Vite React Fast Refresh 插件 |
| [PostCSS](https://postcss.org/) | 8.4.49 | CSS 转换与插件框架 |
| [Autoprefixer](https://github.com/postcss/autoprefixer) | 10.4.20 | 自动注入 CSS 浏览器厂商前缀 |
| [pnpm](https://pnpm.io/) | 9.x | 快速、节省磁盘空间的包管理器 |

### 代码质量

| 技术 | 版本 | 核心作用 |
|---|---|---|
| [ESLint](https://eslint.org/) | 9.15.0 | 可插拔的 JavaScript/TypeScript 代码检查工具 |
| [typescript-eslint](https://typescript-eslint.io/) | 8.15.0 | TypeScript 专用 ESLint 规则与解析器 |
| [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) | 5.0.0 | React Hooks 使用规范检查 |
| [eslint-plugin-react-refresh](https://www.npmjs.com/package/eslint-plugin-react-refresh) | 0.4.14 | React Fast Refresh 兼容性检查 |

---

## 环境依赖

| 依赖项 | 最低版本 | 说明 |
|---|---|---|
| **Node.js** | >= 18.0.0 | 推荐使用 LTS 版本（v20+ 优先） |
| **pnpm** | >= 9.0.0 | 必需的包管理器（请勿使用 npm 或 yarn） |
| **Git** | >= 2.30.0 | 版本控制工具 |

> **注意：** 本项目为纯前端项目，不依赖任何后端服务或数据库系统，无需额外的中间件或服务端运行时环境。

---

## 快速开始

### 1. 克隆仓库

```bash
git clone https://github.com/your-org/rd-efficiency-analyzer.git
cd rd-efficiency-analyzer
```

### 2. 安装依赖

```bash
pnpm install
```

### 3. 启动开发服务器

```bash
pnpm dev
```

应用将在 [http://localhost:5173](http://localhost:5173) 启动。

### 4. 生产环境构建

```bash
pnpm build
```

构建产物将输出到 `dist/` 目录。

### 5. 预览生产构建

```bash
pnpm preview
```

### 跨平台命令对照

| 命令 | Windows (PowerShell) | macOS / Linux |
|---|---|---|
| 安装依赖 | `pnpm install` | `pnpm install` |
| 开发模式 | `pnpm dev` | `pnpm dev` |
| 构建 | `pnpm build` | `pnpm build` |
| 代码检查 | `pnpm lint` | `pnpm lint` |
| 预览构建 | `pnpm preview` | `pnpm preview` |

所有命令通过 pnpm 实现跨平台兼容，无需针对不同操作系统进行特殊配置。

---

## 项目结构

```
rd-efficiency-analyzer/
├── public/
│   ├── data/                          # 静态研究文档与参考数据
│   │   ├── final_report.md
│   │   ├── industry_data_and_benchmarks.md
│   │   ├── methodology_draft.md
│   │   ├── research_plan_internet_rd_efficiency.md
│   │   └── tools_and_implementation_guide.md
│   └── images/                        # 静态图片资源
├── src/
│   ├── components/
│   │   ├── ui/                        # shadcn/ui 基础组件（40+ 组件）
│   │   ├── Dashboard.tsx              # 主效能仪表板（含图表展示）
│   │   ├── DoraCalculator.tsx         # DORA 指标计算器
│   │   ├── SpaceAssessment.tsx        # SPACE 框架评估工具
│   │   ├── BenchmarkComparison.tsx    # 行业对标分析
│   │   ├── ImplementationGuide.tsx    # 分步实施指南
│   │   └── ErrorBoundary.tsx          # React 错误边界组件
│   ├── data/
│   │   └── benchmarks.ts             # DORA 基准数据与公司画像
│   ├── hooks/
│   │   ├── use-mobile.tsx            # 移动端视口检测 Hook
│   │   └── use-toast.ts             # Toast 通知 Hook
│   ├── lib/
│   │   └── utils.ts                  # 工具函数（cn 类名合并）
│   ├── types/
│   │   └── index.ts                  # TypeScript 类型定义
│   ├── utils/
│   │   └── calculations.ts           # 核心 DORA/SPACE 计算逻辑
│   ├── App.tsx                       # 应用根组件
│   ├── main.tsx                      # 应用入口文件
│   └── index.css                     # 全局样式与 Tailwind 指令
├── components.json                   # shadcn/ui 配置文件
├── tailwind.config.js                # Tailwind CSS 配置
├── postcss.config.js                 # PostCSS 配置
├── eslint.config.js                  # ESLint flat 配置
├── vite.config.ts                    # Vite 构建配置
├── tsconfig.json                     # TypeScript 项目引用配置
├── tsconfig.app.json                 # 应用代码 TypeScript 配置
├── tsconfig.node.json                # Node.js（Vite）TypeScript 配置
├── package.json                      # 项目清单与脚本定义
└── pnpm-lock.yaml                    # pnpm 依赖锁文件
```

---

## 开发规范

### 代码风格

- **编程语言**：全部使用 TypeScript（`.tsx` / `.ts`），禁止使用 JavaScript
- **样式方案**：使用 Tailwind CSS 工具类，避免内联样式
- **组件模式**：使用函数式组件 + React Hooks
- **类型安全**：在 `src/types/index.ts` 中定义接口，优先使用显式类型，避免 `any`
- **路径别名**：使用 `@/` 前缀进行绝对路径导入（如 `@/components/...`、`@/utils/...`）

### 添加 shadcn/ui 组件

```bash
npx shadcn-ui@latest add <component-name>
```

组件将添加至 `src/components/ui/` 目录，配置文件为 `components.json`。

### 代码检查

```bash
pnpm lint
```

项目使用 ESLint 9 flat 配置，规则集包括：
- TypeScript 推荐规则（通过 `typescript-eslint`）
- React Hooks 使用规则（通过 `eslint-plugin-react-hooks`）
- React Refresh 兼容性规则（通过 `eslint-plugin-react-refresh`）

### 关键约定

- `src/lib/utils.ts` 中的 `cn()` 工具函数用于条件化类名合并
- 图表组件使用 Recharts（同时集成了 `react-chartjs-2` 以支持 Canvas 渲染）
- 所有业务计算逻辑集中管理于 `src/utils/calculations.ts`
- 基准数据与配置常量存放于 `src/data/benchmarks.ts`

---

## 常见问题排查

### 问题：`pnpm install` 安装失败

- 确认 Node.js >= 18.0.0 且 pnpm >= 9.0.0 已安装
- 清理 pnpm 存储缓存：`pnpm store prune`
- 删除 `node_modules` 和 `pnpm-lock.yaml`，重新执行 `pnpm install`

### 问题：端口 5173 被占用

```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS / Linux
lsof -ti:5173 | xargs kill -9
```

或指定其他端口启动：

```bash
pnpm dev -- --port 3000
```

### 问题：TypeScript 编译报错

```bash
pnpm build
```

确认 IDE 中选择的 TypeScript 版本为 5.6.x。

### 问题：生产构建后页面空白

确认构建流程正常完成：

```bash
pnpm build
pnpm preview
```

生产构建产物位于 `dist/` 目录，可使用任意静态文件服务器进行部署。

### 问题：Tailwind 样式未生效

- 检查 `postcss.config.js` 是否包含 `tailwindcss` 和 `autoprefixer` 两个插件
- 确认 `src/index.css` 中包含 Tailwind 指令（`@tailwind base/components/utilities`）
- 修改配置后重启开发服务器

---

## 贡献指南

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/your-feature`
3. 提交变更：`git commit -m "feat: add your feature"`
4. 推送分支：`git push origin feature/your-feature`
5. 创建 Pull Request

提交前请确保所有代码检查通过：

```bash
pnpm lint
```

---

## 许可证

本项目为开源项目，具体许可证信息请参阅仓库。
