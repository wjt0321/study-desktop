# 四升五暑期学习

> 一个面向小学四年级升五年级暑期的家庭本地学习打卡工具。
> 默认免登录、单用户、数据保存在本地，适合小朋友每天自主打卡与家长复盘。

[![Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-yellow?logo=github)](./docs/)

![四升五暑期学习首页预览](./docs/github-homepage-preview.png)

---

## 🌟 项目简介

四升五暑期学习是一款轻量级的暑期计划执行板，帮助家庭把 6 周暑期安排拆成每日任务，通过打卡、积分、连续天数和成就徽章维持学习节奏。

它**不是题库，也不是在线课程平台**，而是：

- 每天打开就能看到的任务清单
- 打卡后自动累计积分的小激励
- 家长可以在「家长配置页」调整任务与起止时间
- 所有数据保存在本地 SQLite，无需注册账号

## 🚀 在线 Demo

项目内置了一个纯静态 Demo 页面（无后端、无数据库），展示 6 周学习计划和样例数据：

👉 **[点击预览在线 Demo](https://wjt0321.github.io/study-desktop/)**

> 仓库内也保留了一份静态页面源码：[`docs/index.html`](./docs/index.html)。如果点开仍是 GitHub 的 404 提示，通常说明 GitHub Pages 正在首次构建或部署尚未完成，稍等几分钟再刷新即可；在此之前可先直接查看 `docs/` 目录内容。

## 🖼️ 功能一览

- [x] 首页 6 周暑期学习骨架，自动生成每日任务
- [x] 每日任务打卡（晨读、语文、数学、英语、运动、阅读整理）
- [x] 积分累计与连续打卡天数
- [x] 成就徽章系统
- [x] 家长配置页：调整起止日期、任务开关
- [x] 打卡复盘页：查看历史记录
- [x] 本地 SQLite 存储，无需网络
- [x] Electron 桌面壳：小朋友双击即可运行

## 🛠️ 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + React Router 7 + Tailwind CSS 3.4 + shadcn/ui |
| 状态与请求 | tRPC 11 + TanStack Query + SuperJSON |
| 后端 | Hono 4 + Node.js |
| 数据库 | SQLite（better-sqlite3 + Drizzle ORM）|
| 构建 | Vite 7 + esbuild |
| 测试 | Vitest |
| 桌面壳 | Electron + electron-builder |

## 📁 项目结构

```
.
├── api/                 # Hono 后端与 tRPC routers
├── contracts/           # 共享常量与类型
├── db/                  # Drizzle schema、迁移与种子
├── docs/                # GitHub Pages 静态 Demo
├── electron/            # Electron 桌面壳主进程
├── public/              # 静态资源（图标、头像、logo）
├── src/                 # React 前端源码
├── tools/               # 开发辅助脚本
├── README.md            # 本文件
├── DISTRIBUTION.md      # 桌面分发原理说明
└── README-release.md    # 分发、打包与交付说明
```

## 🖥️ 本地开发

### 环境要求

- Node.js >= 20
- pnpm（推荐）或 npm

### 安装依赖

```bash
pnpm install
```

### 配置环境变量

复制示例配置文件：

```bash
cp .env.example .env
```

默认内容已开启本地家庭模式：

```env
LOCAL_MODE=true
DATABASE_URL=./data/study.db
```

无需配置任何 OAuth/Kimi 相关变量。

### 推送数据库结构

```bash
pnpm db:push
```

执行后会在 `data/study.db` 生成 SQLite 数据库文件。

### 启动开发服务器

```bash
pnpm dev
```

开发服务器会从 `3000` 开始自动寻找可用端口，打开浏览器访问控制台输出的地址即可。

### 常用命令

| 命令 | 说明 |
|------|------|
| `pnpm dev` | 启动开发环境（自动避免端口冲突） |
| `pnpm build` | 生产构建前端 + 后端 bundle |
| `pnpm start` | 以生产模式运行后端服务 |
| `pnpm check` | TypeScript 类型检查 |
| `pnpm lint` | ESLint 检查 |
| `pnpm test` | 运行 Vitest 测试 |
| `pnpm db:push` | 推送 schema 到 SQLite |
| `pnpm electron:serve` | 构建后启动 Electron 未打包态 |
| `pnpm electron:build` | 构建 Electron 分发包 |

## 🪟 桌面分发

为了方便小朋友使用，项目提供了 Electron 桌面壳，可打包成 **Windows 便携版（双击即用）** 和安装包。

桌面分发完全是为了「让小朋友不用安装 Node.js、不用懂命令行、双击图标就能打卡」。详细说明请见：

👉 **[README-release.md](./README-release.md)**  
补充原理说明见：**[DISTRIBUTION.md](./DISTRIBUTION.md)**

### 直接下载

最新版本：**[v0.2.0 下载](https://github.com/wjt0321/study-desktop/releases/tag/v0.2.0)**

- `四升五暑期学习 0.2.0.exe` —— 便携版，双击运行
- `四升五暑期学习 Setup 0.2.0.exe` —— Windows 安装包

### 自行打包

```bash
pnpm electron:build
```

产物位于 `release-builds-4/`。

## 🤝 参与贡献

本项目是「为爱发电」的家庭自用项目，欢迎提 Issue 或 PR 改进：

- 完善家长配置功能
- 增加周测/错题本模块
- 优化小朋友的使用引导
- 补充更多学科材料

## 📜 License

MIT License —— 自由使用、自由修改，但请保留原作者声明。

---

> 祝小朋友们暑假快乐，学习有节奏，成长有收获！🎉
