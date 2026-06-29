# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在本仓库中工作时提供指引。

## 项目概览

"四升五暑期学习计划"——面向家庭的本地学习打卡工具，默认单用户免登录模式。围绕 6 周结构化暑期计划，提供每日任务打卡、积分累计、连续打卡、成就激励等功能。

## 技术栈

- **前端**: React 19、React Router v7、shadcn/ui (New York 风格，基于 Radix UI)、Tailwind CSS 3.4、Framer Motion、Recharts
- **后端**: Hono 内嵌于 Vite（通过 `@hono/vite-dev-server`），tRPC 提供端到端类型安全 API
- **数据库**: SQLite，通过 `better-sqlite3` + Drizzle ORM 操作
- **测试**: Vitest（仅 API 层，匹配 `api/**/*.test.ts` 和 `api/**/*.spec.ts`）
- **包管理器**: pnpm

## 常用命令

```bash
# 开发环境（启动 Hono + Vite，端口 3000）
pnpm dev

# TypeScript 类型检查
pnpm check              # tsc -b

# Lint 与格式化
pnpm lint               # eslint .
pnpm format             # prettier --write .

# 测试（仅 API 后端）
pnpm test               # vitest run

# 数据库
pnpm db:push            # 将 Drizzle schema 直接推送到 SQLite
pnpm db:generate        # 根据 schema 变更生成迁移文件
pnpm db:migrate         # 执行待处理的迁移

# 生产构建
pnpm build              # vite build（前端）+ esbuild 打包 api/boot.ts
pnpm start              # NODE_ENV=production node dist/boot.js
```

## 架构

### 目录结构

```
src/           React 前端（pages、components/ui、hooks、lib）
api/           Hono 后端 + tRPC 路由与查询
api/queries/   按领域拆分的数据库查询函数
db/            Drizzle ORM schema 与迁移文件
contracts/     前后端共享的类型与常量（src/ 和 api/ 均引用）
```

### 通信方式

前端与后端仅通过 **tRPC** 通信。tRPC 客户端（`src/providers/trpc.tsx`）封装 `@trpc/react-query` 和 `@tanstack/react-query`，请求路径为 `/api/trpc/*`。tRPC 服务端挂载在 `api/boot.ts` 的 Hono 实例上。

Vite 路径别名（配置于 `vite.config.ts`）：
- `@` → `src/`
- `@contracts` → `contracts/`
- `@db` → `db/`

### 认证机制

`api/context.ts` 按以下优先级确定请求用户：
1. 尝试 Kimi OAuth cookie 认证（可选，需配置 `APP_ID`/`APP_SECRET`）
2. 认证失败且 `LOCAL_MODE=true`（默认开启）时，回退到内置 `devUser`（id=1，昵称"小主人"，角色 admin）

本地模式下无需登录页。`Login` 页面保留用于将来可能的 OAuth 重新启用。

### tRPC 中间件（`api/middleware.ts`）

- `publicQuery` — 无需认证
- `authedQuery` — 需要用户身份（本地模式下 devUser 自动满足）
- `adminQuery` — 需要管理员角色

### 数据库表（`db/schema.ts`）

共 6 张 SQLite 表：`users`、`schedule_tasks`、`check_ins`、`points_history`、`achievements`、`user_achievements`。`db/relations.ts` 为预留的关系定义文件，当前为空。

### tRPC 路由（`api/router.ts`）

| 路由 | 功能 |
|------|------|
| `auth` | 获取当前用户 (`me`)、登出 (`logout`) |
| `schedule` | 任务的增删改查 |
| `checkin` | 每日打卡创建、统计、连续天数、按学科计数 |
| `points` | 积分历史与余额 |
| `achievement` | 成就定义与用户解锁状态 |

### 前端路由（`src/App.tsx`）

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | Home | 主页打卡面板，任务列表 + 积分展示 |
| `/achievements` | Achievements | 成就徽章与统计 |
| `/profile` | Profile | 个人信息与数据 |
| `/login` | Login | 可选 OAuth 登录（本地模式下隐藏） |

### 学习计划数据

`src/lib/studyPlanSummer4to5.ts` 包含完整的 30 天 × 4 科目（语文/数学/英语/习惯）课程数据，每条任务包含目标、步骤、资源、时长和家长提示。`src/lib/studyPlan.ts` 提供高层级的每周概览，以及 `buildDefaultTasks()` 用于生成默认的 6 个每日任务槽位。

## 环境变量

复制 `.env.example` 为 `.env`，关键变量：

- `LOCAL_MODE=true` — 启用单用户本地模式（无需 OAuth）
- `DATABASE_URL=./data/study.db` — SQLite 数据库文件路径
- `APP_ID` / `APP_SECRET` — 仅当重新启用 Kimi OAuth 时才需填写

## 重要提示

- 本项目使用 **SQLite**（`better-sqlite3`），而非 MySQL。`drizzle.config.ts` 确认 `dialect: 'sqlite'`。
- `api/queries/connection.ts` 创建的是 **单例** SQLite 连接，不要在运行中途关闭它。
- 生产构建分两步：Vite 将 React 前端构建到 `dist/public`，esbuild 将 `api/boot.ts` 打包到 `dist/boot.js`。
- 开发环境中 `@hono/vite-dev-server` 拦截 `/api/*` 请求；Vite 配置中的 `exclude` 确保非 API 路由走 React dev server。
