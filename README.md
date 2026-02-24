# 缘聚 - 社交活动平台

一个现代化的社交活动平台，连接人与人的兴趣活动，支持用户浏览活动、报名参与、成为主理人创建活动等功能。

## 项目简介

缘聚是一个基于 Next.js 15 和 React 19 构建的社交活动平台，提供以下核心功能：

- **活动浏览与搜索**：用户可以浏览各类活动，支持按分类筛选和关键词搜索
- **活动详情与报名**：查看活动详细信息，在线报名参与活动
- **用户中心**：管理个人信息、查看已报名活动、收藏活动等
- **主理人系统**：用户可以申请成为主理人，创建和管理自己的活动
- **管理后台**：完整的后台管理系统，支持活动审核、主理人管理、用户管理、数据统计等

## 技术栈

### 前端框架
- **Next.js 15** - React 框架，支持 App Router
- **React 19** - 最新版本的 React
- **TypeScript** - 类型安全的 JavaScript

### UI 组件与样式
- **Tailwind CSS** - 原子化 CSS 框架
- **Framer Motion** - 动画库
- **Lucide React** - 图标库
- **Radix UI** - 无样式的 UI 组件库

### 工具库
- **clsx** - 条件类名工具
- **tailwind-merge** - Tailwind 类名合并工具
- **class-variance-authority** - 组件变体管理

## 项目结构

```
formatmind/
├── app/                      # Next.js App Router 目录
│   ├── activities/           # 活动相关页面
│   │   ├── page.tsx         # 活动列表页
│   │   └── [id]/            # 活动详情页
│   ├── admin/               # 管理后台
│   │   └── page.tsx         # 管理后台首页
│   ├── host/                # 主理人系统
│   │   └── dashboard/       # 主理人工作台
│   ├── me/                  # 用户中心
│   │   └── page.tsx         # 个人中心页
│   ├── layout.tsx           # 根布局
│   ├── page.tsx             # 首页（重定向到活动列表）
│   └── globals.css          # 全局样式
├── components/              # React 组件
│   └── ui/                  # UI 基础组件
│       ├── button.tsx       # 按钮组件
│       ├── badge.tsx        # 标签组件
│       ├── avatar.tsx       # 头像组件
│       ├── input.tsx        # 输入框组件
│       └── tabs.tsx         # 标签页组件
├── lib/                     # 工具函数
│   ├── data/                # 数据文件
│   │   └── activity-data.ts # 活动相关数据
│   └── utils.ts             # 通用工具函数
├── package.json             # 项目依赖配置
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.ts       # Tailwind CSS 配置
├── postcss.config.mjs       # PostCSS 配置
└── next.config.ts           # Next.js 配置
```

## 功能特性

### 1. 活动列表页 (`/activities`)
- 精美的轮播 Banner 展示
- 8大活动分类筛选（户外、桌游、运动、艺术、美食、旅行、派对、工坊）
- 实时搜索功能
- 精选推荐活动展示
- 活动卡片展示：包含封面、标题、时间、地点、价格、主理人、报名人数
- 响应式设计，适配移动端和桌面端

### 2. 用户中心 (`/me`)
- 个人信息展示与编辑
- 活动统计：参加活动数、即将开始、收藏数、评价数
- 快捷操作：钱包、优惠券、评价、成为主理人
- 活动管理：即将开始、已参加、我的收藏
- 设置与帮助入口

### 3. 主理人工作台 (`/host/dashboard`)
- 数据概览：本月收入、参与人数、活动数、评分
- 快捷操作：创建活动、扫码签到、数据报表
- 活动管理：进行中、待开始、已结束
- 收入趋势统计
- 可提现金额管理
- 主理人等级体系

### 4. 管理后台 (`/admin`)
- 数据卡片：总用户数、活动总数、待审核数、今日收入
- 待审核活动列表
- 待审核主理人列表
- 活动趋势图表
- 快捷操作入口
- 热门分类统计
- 系统状态监控

## 安装与运行

### 环境要求
- Node.js 18.x 或更高版本
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 运行开发服务器

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

开发服务器将在 http://localhost:3000 启动

### 构建生产版本

```bash
npm run build
npm start
```

## 设计理念

### 设计系统
项目融合了 Dieter Rams 和 Jony Ive 的设计理念：
- **少即是多**：每个元素都有明确目的
- **材质美学**：毛玻璃效果、柔和阴影
- **无意识设计**：直觉式布局

### 动画效果
使用自定义缓动函数 `easeOutExpo = [0.16, 1, 0.3, 1]` 确保动画自然流畅

### 响应式设计
- 移动端优先的设计策略
- 使用 Tailwind CSS 的响应式工具类
- 适配多种屏幕尺寸

## 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 许可证

本项目仅供学习交流使用。

## 联系方式

如有问题或建议，欢迎提 Issue。
