<div align="center">

# RD Efficiency Analyzer

### Internet R&D Efficiency Analysis Tool

A data-driven R&D efficiency analysis platform built on the **DORA metrics** and **SPACE framework**, helping engineering teams identify bottlenecks, optimize workflows, and achieve continuous high-value delivery.

[中文文档](./ReadMe-ZhCn.md)

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6.2-3178C6?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.0.1-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.16-06B6D4?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)
![pnpm](https://img.shields.io/badge/pnpm-9.x-F69220?logo=pnpm)

</div>

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Development Guidelines](#development-guidelines)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## Features

- **DORA Metrics Calculator** — Compute the four key DORA metrics (Deployment Frequency, Lead Time for Changes, Change Failure Rate, Time to Restore) and evaluate team performance levels (Elite / High / Medium / Low)
- **SPACE Framework Assessment** — Multi-dimensional developer productivity assessment covering Satisfaction, Performance, Activity, Communication, and Efficiency
- **Industry Benchmark Comparison** — Visualize global DORA 2024 benchmark data and compare your team against industry standards
- **Efficiency Dashboard** — Interactive charts (bar, radar, line, pie) for cross-team comparison and trend analysis
- **Implementation Guide** — Step-by-step guide for establishing engineering efficiency practices, tailored to different company sizes
- **Data Export** — Export analysis reports as JSON for further processing

---

## Tech Stack

### Frontend Framework

| Technology | Version | Role |
|---|---|---|
| [React](https://react.dev/) | 18.3.1 | Core UI framework for building component-based user interfaces |
| [React DOM](https://react.dev/) | 18.3.1 | React renderer for the browser DOM |
| [React Router DOM](https://reactrouter.com/) | ^6.0.0 | Client-side routing library |
| [TypeScript](https://www.typescriptlang.org/) | ~5.6.2 | Static type checking and enhanced IDE support |

### UI & Styling

| Technology | Version | Role |
|---|---|---|
| [Tailwind CSS](https://tailwindcss.com/) | 3.4.16 | Utility-first CSS framework for rapid UI development |
| [shadcn/ui](https://ui.shadcn.com/) | New York Style | Re-usable component library built on Radix UI primitives |
| [Radix UI](https://www.radix-ui.com/) | ^1.x / ^2.x | Accessible, unstyled UI primitives (Accordion, Dialog, Dropdown, Tabs, etc.) |
| [Lucide React](https://lucide.dev/) | 0.364.0 | Icon library providing clean, consistent SVG icons |
| [Framer Motion](https://www.framer.com/motion/) | 12.19.1 | Animation library for fluid UI transitions |
| [class-variance-authority](https://cva.style/) | 0.7.1 | Utility for creating variant-based component styles |
| [clsx](https://github.com/lukeed/clsx) | 2.1.1 | Conditional className joining utility |
| [tailwind-merge](https://github.com/dcastil/tailwind-merge) | 2.6.0 | Intelligent Tailwind class merging without conflicts |
| [tailwindcss-animate](https://github.com/jamiebuilds/tailwindcss-animate) | 1.0.7 | Animation utilities for Tailwind CSS |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4.4 | Theme management (light/dark mode support) |

### Data Visualization

| Technology | Version | Role |
|---|---|---|
| [Recharts](https://recharts.org/) | 2.12.4 | Composable charting library (Bar, Line, Radar, Pie charts) |
| [Chart.js](https://www.chartjs.org/) | 4.5.0 | Flexible charting library for canvas-based visualizations |
| [react-chartjs-2](https://react-chartjs-2.js.org/) | 5.3.0 | React wrapper for Chart.js |

### Form & Validation

| Technology | Version | Role |
|---|---|---|
| [React Hook Form](https://react-hook-form.com/) | 7.54.2 | Performant form state management |
| [@hookform/resolvers](https://react-hook-form.com/) | 3.10.0 | Validation schema resolvers for React Hook Form |
| [Zod](https://zod.dev/) | 3.24.1 | TypeScript-first schema declaration and validation |

### Utility Libraries

| Technology | Version | Role |
|---|---|---|
| [date-fns](https://date-fns.org/) | ^3.0.0 | Modern date utility library |
| [Sonner](https://sonner.emilkowal.dev/) | 1.7.2 | Toast notification component |
| [cmdk](https://cmdk.paco.me/) | 1.0.0 | Command palette component |
| [Embla Carousel](https://www.embla-carousel.com/) | 8.5.2 | Lightweight carousel library |
| [Vaul](https://vaul.emilkowal.dev/) | 1.1.2 | Drawer component |
| [react-resizable-panels](https://github.com/bvaughn/react-resizable-panels) | 2.1.7 | Resizable panel group layouts |
| [input-otp](https://github.com/emilkowalski/input-otp) | 1.4.2 | OTP input component |
| [react-day-picker](https://react-day-picker.js.org/) | 8.10.1 | Date picker component |

### Build & Dev Toolchain

| Technology | Version | Role |
|---|---|---|
| [Vite](https://vite.dev/) | 6.0.1 | Next-generation frontend build tool and dev server with HMR |
| [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) | 4.3.4 | React Fast Refresh support for Vite via Babel |
| [PostCSS](https://postcss.org/) | 8.4.49 | CSS transformation and plugin framework |
| [Autoprefixer](https://github.com/postcss/autoprefixer) | 10.4.20 | Automatic CSS vendor prefix injection |
| [pnpm](https://pnpm.io/) | 9.x | Fast, disk-efficient package manager |

### Code Quality

| Technology | Version | Role |
|---|---|---|
| [ESLint](https://eslint.org/) | 9.15.0 | Pluggable JavaScript/TypeScript linter |
| [typescript-eslint](https://typescript-eslint.io/) | 8.15.0 | TypeScript-specific ESLint rules and parser |
| [eslint-plugin-react-hooks](https://www.npmjs.com/package/eslint-plugin-react-hooks) | 5.0.0 | Lint rules for React Hooks usage |
| [eslint-plugin-react-refresh](https://www.npmjs.com/package/eslint-plugin-react-refresh) | 0.4.14 | Lint rules for React Fast Refresh compatibility |

---

## Prerequisites

| Dependency | Minimum Version | Notes |
|---|---|---|
| **Node.js** | >= 18.0.0 | LTS recommended (v20+ preferred) |
| **pnpm** | >= 9.0.0 | Required package manager (do not use npm or yarn) |
| **Git** | >= 2.30.0 | Version control |

> **Note:** This is a purely frontend project with no backend services or database dependencies. No additional middleware or server-side runtime is required.

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/rd-efficiency-analyzer.git
cd rd-efficiency-analyzer
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Start Development Server

```bash
pnpm dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

### 4. Build for Production

```bash
pnpm build
```

Output will be generated in the `dist/` directory.

### 5. Preview Production Build

```bash
pnpm preview
```

### Cross-Platform Scripts

| Command | Windows (PowerShell) | macOS / Linux |
|---|---|---|
| Install | `pnpm install` | `pnpm install` |
| Dev | `pnpm dev` | `pnpm dev` |
| Build | `pnpm build` | `pnpm build` |
| Lint | `pnpm lint` | `pnpm lint` |
| Preview | `pnpm preview` | `pnpm preview` |

All commands are cross-platform compatible via pnpm. No platform-specific setup is required.

---

## Project Structure

```
rd-efficiency-analyzer/
├── public/
│   ├── data/                          # Static research documents & reference data
│   │   ├── final_report.md
│   │   ├── industry_data_and_benchmarks.md
│   │   ├── methodology_draft.md
│   │   ├── research_plan_internet_rd_efficiency.md
│   │   └── tools_and_implementation_guide.md
│   └── images/                        # Static image assets
├── src/
│   ├── components/
│   │   ├── ui/                        # shadcn/ui base components (40+ components)
│   │   ├── Dashboard.tsx              # Main efficiency dashboard with charts
│   │   ├── DoraCalculator.tsx         # DORA metrics calculator
│   │   ├── SpaceAssessment.tsx        # SPACE framework assessment tool
│   │   ├── BenchmarkComparison.tsx    # Industry benchmark comparison
│   │   ├── ImplementationGuide.tsx    # Step-by-step implementation guide
│   │   └── ErrorBoundary.tsx          # React error boundary component
│   ├── data/
│   │   └── benchmarks.ts             # DORA benchmark data & company profiles
│   ├── hooks/
│   │   ├── use-mobile.tsx            # Mobile viewport detection hook
│   │   └── use-toast.ts             # Toast notification hook
│   ├── lib/
│   │   └── utils.ts                  # Utility functions (cn helper)
│   ├── types/
│   │   └── index.ts                  # TypeScript type definitions
│   ├── utils/
│   │   └── calculations.ts           # Core DORA/SPACE calculation logic
│   ├── App.tsx                       # Root application component
│   ├── main.tsx                      # Application entry point
│   └── index.css                     # Global styles & Tailwind directives
├── components.json                   # shadcn/ui configuration
├── tailwind.config.js                # Tailwind CSS configuration
├── postcss.config.js                 # PostCSS configuration
├── eslint.config.js                  # ESLint flat configuration
├── vite.config.ts                    # Vite build configuration
├── tsconfig.json                     # TypeScript project references
├── tsconfig.app.json                 # TypeScript config for application code
├── tsconfig.node.json                # TypeScript config for Node.js (Vite)
├── package.json                      # Project manifest & scripts
└── pnpm-lock.yaml                    # pnpm dependency lock file
```

---

## Development Guidelines

### Code Style

- **Language**: TypeScript (`.tsx` / `.ts`) for all source code
- **Styling**: Tailwind CSS utility classes; avoid inline styles
- **Component Pattern**: Functional components with React Hooks
- **Type Safety**: Define interfaces in `src/types/index.ts`; prefer explicit types over `any`
- **Path Aliases**: Use `@/` prefix for absolute imports (e.g., `@/components/...`, `@/utils/...`)

### Adding New shadcn/ui Components

```bash
npx shadcn-ui@latest add <component-name>
```

Components are added to `src/components/ui/` and configured via `components.json`.

### Linting

```bash
pnpm lint
```

The project uses ESLint 9 flat config with the following rule sets:
- TypeScript recommended rules (via `typescript-eslint`)
- React Hooks rules (via `eslint-plugin-react-hooks`)
- React Refresh rules (via `eslint-plugin-react-refresh`)

### Key Conventions

- The `cn()` utility from `src/lib/utils.ts` should be used for conditional class merging
- Chart components use Recharts (`react-chartjs-2` is also available for canvas-based charts)
- All business logic calculations are centralized in `src/utils/calculations.ts`
- Benchmark data and configuration constants reside in `src/data/benchmarks.ts`

---

## Troubleshooting

### Issue: `pnpm install` fails

- Ensure Node.js >= 18.0.0 and pnpm >= 9.0.0 are installed
- Clear the pnpm store: `pnpm store prune`
- Delete `node_modules` and `pnpm-lock.yaml`, then re-run `pnpm install`

### Issue: Port 5173 already in use

```bash
# Kill the process occupying the port
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# macOS / Linux
lsof -ti:5173 | xargs kill -9
```

Alternatively, specify a different port:

```bash
pnpm dev -- --port 3000
```

### Issue: TypeScript compilation errors

```bash
# Rebuild the TypeScript project
pnpm build
```

Check that your IDE has the correct TypeScript version (5.6.x) selected.

### Issue: Blank page after build

Ensure the build completed successfully:

```bash
pnpm build
pnpm preview
```

The production build output is in `dist/`. Serve it with any static file server.

### Issue: Tailwind styles not applying

- Verify `postcss.config.js` includes both `tailwindcss` and `autoprefixer` plugins
- Ensure `src/index.css` contains the Tailwind directives (`@tailwind base/components/utilities`)
- Restart the dev server after configuration changes

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "feat: add your feature"`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

Please ensure all lint checks pass before submitting:

```bash
pnpm lint
```

---

## License

This project is open source. Please refer to the repository for license details.
