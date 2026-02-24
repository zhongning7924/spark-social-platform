# Spark - 点燃兴趣，连接灵魂

[![Next.js](https://img.shields.io/badge/Next.js-15-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)](https://tailwindcss.com/)

一个现代化的社交活动平台，连接人与人的兴趣活动，支持用户浏览活动、报名参与、成为主理人创建活动等功能。

🔗 **在线演示**: https://github.com/zhongning7924/spark-social-platform

---

## ✨ 项目简介

**Spark** 是一个基于 Next.js 15 和 React 19 构建的社交活动平台，旨在帮助用户发现志同道合的朋友，参与感兴趣的活动。

### 核心理念
- 🔥 **点燃兴趣** - 发现你热爱的活动
- 🤝 **连接灵魂** - 结识志同道合的伙伴
- 🌟 **分享精彩** - 记录和分享生活点滴

---

## 🚀 技术栈

### 前端框架
- **Next.js 15** - React 框架，支持 App Router 和 Server Components
- **React 19** - 最新版本的 React，支持 Suspense 和 Transitions
- **TypeScript** - 类型安全的 JavaScript，提供更好的开发体验

### UI 组件与样式
- **Tailwind CSS** - 原子化 CSS 框架，快速构建现代界面
- **Framer Motion** - 强大的动画库，提供流畅的交互体验
- **Lucide React** - 精美的图标库
- **Radix UI** - 无样式的可访问 UI 组件库
- **shadcn/ui** - 基于 Radix UI 的高质量组件

### 工具库
- **clsx** - 条件类名工具
- **tailwind-merge** - Tailwind 类名合并工具
- **class-variance-authority** - 组件变体管理

---

## 📁 项目结构

```
formatmind/
├── app/                          # Next.js App Router 目录
│   ├── activities/               # 活动相关页面
│   │   ├── page.tsx             # 活动列表页
│   │   └── [id]/                # 活动详情页（动态路由）
│   ├── admin/                    # 管理后台
│   │   ├── page.tsx             # 管理后台首页
│   │   ├── activities/          # 活动管理
│   │   ├── hosts/               # 主理人管理
│   │   ├── users/               # 用户管理
│   │   ├── content/             # 内容审核
│   │   ├── analytics/           # 数据统计
│   │   └── settings/            # 系统设置
│   ├── circles/                  # 圈子页面
│   ├── explore/                  # 发现页面
│   ├── host/                     # 主理人系统
│   │   └── dashboard/           # 主理人工作台
│   ├── me/                       # 用户中心
│   ├── layout.tsx               # 根布局
│   ├── page.tsx                 # 首页
│   └── globals.css              # 全局样式
├── components/                   # React 组件
│   ├── social/                  # 社交相关组件
│   │   ├── feed-card.tsx        # 动态卡片
│   │   ├── circle-card.tsx      # 圈子卡片
│   │   ├── activity-card.tsx    # 活动卡片
│   │   └── navbar.tsx           # 导航栏
│   └── ui/                      # UI 基础组件
│       ├── button.tsx           # 按钮组件
│       ├── badge.tsx            # 标签组件
│       ├── avatar.tsx           # 头像组件
│       ├── input.tsx            # 输入框组件
│       ├── textarea.tsx         # 文本域组件
│       ├── tabs.tsx             # 标签页组件
│       └── switch.tsx           # 开关组件
├── lib/                         # 工具函数
│   ├── data/                    # 数据文件
│   │   ├── activity-data.ts     # 活动相关数据
│   │   └── social-data.ts       # 社交相关数据
│   └── utils.ts                 # 通用工具函数
├── package.json                 # 项目依赖配置
├── tsconfig.json                # TypeScript 配置
├── tailwind.config.ts           # Tailwind CSS 配置
├── postcss.config.mjs           # PostCSS 配置
└── next.config.ts               # Next.js 配置
```

---

## 🎯 功能特性

### 1. 首页 (`/`)
- 🎨 精美的 Hero 区域，展示品牌理念
- 🔥 热门圈子推荐
- 📱 热门动态流
- 👥 推荐关注用户
- 🏷️ 热门话题榜单
- 📅 即将开始的活动

### 2. 发现页面 (`/explore`)
- 🔍 智能搜索功能
- 🏷️ 热门话题排行
- 📊 个性化推荐内容
- 🎯 兴趣圈子发现
- 📅 精彩活动推荐
- 🏷️ 热门标签云

### 3. 圈子页面 (`/circles`)
- 🎭 多种兴趣圈子分类
- 🔍 圈子搜索和筛选
- 📈 圈子热度排行
- 👥 成员展示
- 📝 圈子动态

### 4. 活动列表页 (`/activities`)
- 🎠 精美的轮播 Banner 展示
- 🏷️ 8大活动分类筛选（户外、桌游、运动、艺术、美食、旅行、派对、工坊）
- 🔍 实时搜索功能
- ⭐ 精选推荐活动展示
- 🎴 活动卡片展示：封面、标题、时间、地点、价格、主理人、报名人数
- 📱 响应式设计，适配移动端和桌面端

### 5. 活动详情页 (`/activities/[id]`)
- 🖼️ 精美的活动头图展示
- 👤 主理人信息卡片
- 📝 活动详情和介绍
- 📅 行程安排时间线
- 💬 活动讨论区
- 💰 报名卡片（价格、进度、已报名用户）
- ✅ 在线报名功能

### 6. 用户中心 (`/me`)
- 👤 个人信息展示与编辑
- 📊 活动统计：动态数、粉丝数、关注数
- 🎯 快捷操作：编辑资料、设置
- 📝 内容管理：动态、喜欢、收藏、圈子、活动
- 🎨 个人主页封面

### 7. 主理人工作台 (`/host/dashboard`)
- 📈 数据概览：本月收入、参与人数、活动数、评分
- ⚡ 快捷操作：创建活动、扫码签到、数据报表
- 📋 活动管理：进行中、待开始、已结束
- 📊 收入趋势统计
- 💰 可提现金额管理
- 🏆 主理人等级体系

### 8. 管理后台 (`/admin`)

#### 8.1 控制台概览
- 📊 数据卡片：总用户数、活动总数、待审核数、今日收入
- 📋 待审核活动列表
- 👑 待审核主理人列表
- 📈 活动趋势图表
- ⚡ 快捷操作入口
- 🏷️ 热门分类统计
- 🔧 系统状态监控

#### 8.2 活动管理 (`/admin/activities`)
- 📋 完整的活动列表
- 🔍 搜索和筛选功能（状态、分类）
- 📊 统计数据展示
- ✏️ 编辑和删除操作
- 👁️ 预览功能

#### 8.3 主理人管理 (`/admin/hosts`)
- 🎴 主理人卡片展示
- 🏷️ 等级筛选（S/A/B/C级）
- 📊 统计数据：评分、活动数、粉丝数
- ✅ 审核操作（通过/拒绝）
- ✏️ 编辑功能

#### 8.4 用户管理 (`/admin/users`)
- 👥 用户列表展示
- 🔍 搜索功能（昵称、邮箱、手机号）
- 🏷️ 状态筛选（正常/已封禁）
- 🎭 角色筛选（普通用户/主理人）
- 🚫 封禁/解封功能
- ✏️ 编辑功能

#### 8.5 内容审核 (`/admin/content`)
- 🚨 举报管理
- 💬 评论管理
- 🏷️ 优先级标记
- ✅ 审核操作
- 📊 统计面板

#### 8.6 数据统计 (`/admin/analytics`)
- 📈 每日数据趋势图
- 👥 用户增长趋势
- 🏷️ 活动分类分布
- 💰 收入统计
- 🔥 热门活动排行
- 📅 时间范围筛选

#### 8.7 系统设置 (`/admin/settings`)
- ⚙️ 基础设置（平台名称、Logo、描述、客服邮箱）
- 🔔 通知设置（邮件通知、举报通知）
- 🔒 安全设置（登录验证、IP白名单、密码强度）
- 💳 支付设置（支付方式、服务费、提现规则）

---

## 🎨 设计理念

### 设计系统
项目融合了 Dieter Rams 和 Jony Ive 的设计理念：
- **少即是多**：每个元素都有明确目的
- **材质美学**：毛玻璃效果、柔和阴影、渐变色彩
- **无意识设计**：直觉式布局，用户无需思考即可操作

### 品牌色彩
- **主色**：Spark Primary（活力橙红）
- **辅色**：Spark Accent（温暖橙色）
- **背景**：渐变灰白，营造轻盈感

### 动画效果
- 使用自定义缓动函数 `easeOutExpo = [0.16, 1, 0.3, 1]`
- 流畅的页面过渡和交互动画
- 悬停效果和微交互

### 响应式设计
- 移动端优先的设计策略
- 使用 Tailwind CSS 的响应式工具类
- 适配多种屏幕尺寸（手机、平板、桌面）

---

## 🛠️ 安装与运行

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

---

## 🌐 浏览器支持

- Chrome (最新版)
- Firefox (最新版)
- Safari (最新版)
- Edge (最新版)

---

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的修改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

---

## 📄 许可证

本项目仅供学习交流使用。

---

## 📞 联系方式

如有问题或建议，欢迎提 Issue。

---

## 🙏 致谢

感谢所有为这个项目做出贡献的人！

**用 ❤️ 和 🔥 构建**
