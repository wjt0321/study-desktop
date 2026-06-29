# 明早快速识别交接文档

> 更新时间：2026-06-30 凌晨  
> 目的：让明早接手时先快速识别项目状态，不重复今晚 Electron 分发排障的坑。

## 一句话结论

`D:\study` 的学习计划主体功能已经比较完整；但 Electron 桌面分发尚未稳定，用户已删除所有分发产物。明早不要沿用“已交付”的判断，应从源码状态复核、干净环境自测、重新打包三步开始。

## 当前项目定位

- 家庭自用的小学四升五暑期学习计划。
- 默认免登录、单用户、本地 SQLite。
- 已内置 30 天 × 4 类任务，以及语文、数学、英语、习惯材料层。
- 已有家长配置页、打卡复盘页、首页三栏布局、学习材料懒加载等改造。
- 目标分发形态仍是：小朋友/家长无需安装 Node.js，双击桌面应用即可用。

## 当前关键事实

- 项目根目录：`D:\study`
- 用户已删除所有 Electron 分发产物，不要再引用旧的 `release-builds-*` 包。
- 当前源码有大量未提交改动，明早第一步必须看 `git status --short` 和关键 diff。
- 当前 `package.json` 的 electron-builder 输出目录最后曾被改到 `release-builds-4`，但对应产物已被用户删除。
- 当前代码里可能残留最后一轮 Electron 尝试：
  - `src/main.tsx` 使用 `HashRouter`
  - `vite.config.ts` 使用 `base: './'`
  - `src/providers/trpc.tsx` 在 `file:` 协议下写死 `http://localhost:3000/api/trpc`
  - `api/boot.ts` 增加了 CORS 头
  - `electron/main.js` 使用 `loadFile()` 加载 `dist/public/index.html`
  - `electron/main.js` 内嵌 Hono 服务，不再外部 spawn node

## 今晚已出现过的问题

- 打包后找不到 `dist/boot.js`。
- 曾误把 GUI exe / 系统 node 当后端服务解释器。
- 3000 端口冲突和旧 Electron 进程/文件锁干扰。
- 静态根路由 404。
- 打包后误找源码 helper：`api/lib/vite.js`。
- `BrowserRouter` + `file://` 导致 React Router 404。
- `loadFile` 后仍有闪退反馈。
- 用户反馈 logo 也像是没了。
- 旧 `win-unpacked` exe 被 Windows 锁住，导致覆盖失败。

## 明早禁止事项

- 不要说“包已经修好了”。当前没有稳定分发包。
- 不要让用户继续盲测半成品。
- 不要复用已删除或历史 `release-builds-*` 目录作为结论依据。
- 不要只看构建成功就判断 Electron 可用。
- 不要继续在被旧进程污染的环境里反复得出不可靠结论。

## 明早第一轮检查顺序

1. 查看源码状态：

```cmd
git status --short
```

2. 查看最近提交与未提交 diff：

```cmd
git log --oneline -5
git diff -- package.json electron/main.js vite.config.ts src/main.tsx src/providers/trpc.tsx api/boot.ts
```

3. 确认分发目录是否真的不存在：

```cmd
dir release*
```

4. 先做普通 Web 版构建验证：

```cmd
pnpm exec tsc -b
pnpm exec vite build
```

5. 再决定 Electron 是否继续沿用当前方案。

## 如果继续 Electron，优先验证这些点

- `electron/main.js` 是否能在未打包态启动：

```cmd
pnpm run electron:serve
```

- renderer 崩溃日志是否能捕获到：`render-process-gone`、`did-fail-load`、`unresponsive`。
- 窗口图标路径是否正确：`public/app-icon.ico`、`public/app-icon.png`。
- `dist/public/index.html` 是否能加载相对资源：`./assets/...`、`./app-icon.ico`。
- `file://` 页面访问 API 是否被 CORS / 端口 / URL 写死问题挡住。
- 如果服务端口不是 3000，前端当前写死的 `http://localhost:3000/api/trpc` 会失效；需要改成主进程注入真实端口，或者避免动态端口。
- SQLite 生产数据路径应继续是 Electron `userData/data/study.db`，不能把测试数据打进包里。

## 更稳的备选路线

如果 Electron 继续不稳定，明早可以考虑降低复杂度：

- 方案 A：继续 Electron，但固定端口、主进程注入 API URL、完整捕获 renderer 日志后再打包。
- 方案 B：先做 Windows 绿色启动器，只负责启动内嵌服务并打开系统浏览器；稳定优先，但体验不如纯桌面壳。
- 方案 C：先交付 Web 静态 demo + 本地开发启动方案，Electron 分发另开新阶段。

## 当前文档入口

- 总 README：`README.md`
- Claude/Agent 指引：`CLAUDE.md`
- 本交接文档：`01-morning-handoff.md`

## 明早建议收口目标

先不要追求一次性全部完美。优先做到：

1. 明确当前源码哪些 Electron 改动保留、哪些回退。
2. 能在本机干净启动 Electron 未打包态并看到窗口。
3. 能确认 logo、首页、API、SQLite、关闭确认至少一轮真实可用。
4. 再新建一个全新输出目录打包。
5. 打包后本机自测通过，再让用户测。