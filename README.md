# 四升五暑期学习计划

一个适合家庭自用的本地学习打卡项目，面向小学四年级升五年级暑期场景。

当前版本已经调整为：
- 默认免登录
- 单用户家庭模式
- 内置 6 周语文 / 数学 / 英语 / 习惯培养学习骨架
- 支持每日任务打卡、积分累计、连续打卡、成就激励

## 这个版本有什么

- 首页直接展示 `6 周暑期学习安排`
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
- MySQL >= 8

### 2. 安装依赖

```bash
npm install
```

如果 Windows 下 `npm install` 偶发出现 npm 自身报错，可重试一次，或先升级 npm。

### 3. 配置环境变量

复制 `.env.example` 为 `.env`，至少填写：

```env
LOCAL_MODE=true
DATABASE_URL=mysql://root:你的密码@localhost:3306/summer_study
```

默认不需要填写任何 Kimi OAuth 变量。

### 4. 创建数据库

```sql
CREATE DATABASE summer_study CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 5. 推送数据库结构

```bash
npm run db:push
```

### 6. 启动开发环境

```bash
npm run dev
```

打开 `http://localhost:3000`

## 后续建议

如果继续完善，优先建议补这几项：
- 家长编辑任务页
- 每周内容可编辑
- 错题与复盘区
- 周测记录
- 语数英资源链接区
