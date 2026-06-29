# 四升五暑期学习计划

> 明早继续 Electron 分发前，先读：`01-morning-handoff.md`。当前所有分发产物已被用户删除，桌面壳尚未稳定交付。

适合家庭自用的本地学习打卡项目，面向小学四年级升五年级暑期场景。

当前版本已调整为：
- 默认免登录
- 单用户家庭模式
- 内置 6 周语文 / 数学 / 英语 / 习惯培养学习骨架
- 支持每日任务打卡、积分累计、连续打卡、成就激励

## 技术栈

- **前端**: React 19 + React Router v7 + shadcn/ui + Tailwind CSS 3.4
- **后端**: Hono + tRPC
- **数据库**: SQLite（better-sqlite3 + Drizzle ORM）
- **构建工具**: Vite 7 + esbuild
- **测试**: Vitest

## 这个版本有什么

- 首页直接展示 6 周暑期学习安排
- 首次使用可一键生成每日任务
- 每日任务包含：晨读、语文、数学、英语、运动、阅读整理
- 打卡后自动累计积分
- 可查看成就页与个人页

## 当前定位

这不是一个完整题库系统，也不是完整教材平台。

它更适合做：
- 家庭暑期计划执行板
- 每天打卡与复盘入口
- 学习节奏维持工具

## 本地启动

### 1. 环境要求

- Node.js >= 20
- 无需安装 MySQL，项目使用 SQLite

### 2. 安装依赖

```bash
pnpm install
```

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，至少确认：

```env
LOCAL_MODE=true
DATABASE_URL=./data/study.db
```

默认不需要填写任何 Kimi OAuth 变量。

### 4. 推送数据库结构

```bash
pnpm db:push
```

数据库文件会生成在 `data/study.db`。

### 5. 启动开发环境

```bash
pnpm dev
```

打开 `http://localhost:3000`

## 可用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发环境（端口 3000） |
| `pnpm build` | 生产构建 |
| `pnpm start` | 生产模式启动 |
| `pnpm check` | TypeScript 类型检查 |
| `pnpm lint` | ESLint 检查 |
| `pnpm format` | Prettier 格式化 |
| `pnpm test` | 运行 Vitest 测试 |
| `pnpm db:push` | 推送 schema 到 SQLite |
| `pnpm db:generate` | 生成 Drizzle 迁移文件 |
| `pnpm db:migrate` | 执行迁移 |

## 后续建议

如果继续完善，优先建议补这几项：
- 家长编辑任务页
- 每周内容可编辑
- 错题与复盘区
- 周测记录
- 语数英资源链接区
