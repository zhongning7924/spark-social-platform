# 腾讯云部署指南

## 部署方案选择

### 方案一：腾讯云云开发 CloudBase（推荐）
适合快速部署，无需管理服务器

### 方案二：腾讯云云服务器 CVM
适合需要更多控制权的场景

### 方案三：腾讯云容器服务 TKE
适合大规模生产环境

---

## 方案一：云开发 CloudBase 部署（推荐）

### 1. 准备工作

```bash
# 安装 CloudBase CLI
npm install -g @cloudbase/cli

# 登录腾讯云
tcb login
```

### 2. 初始化项目

```bash
# 初始化 CloudBase 项目
tcb init

# 选择环境（如果没有则创建新环境）
```

### 3. 配置 next.config.ts

确保 `next.config.ts` 中有以下配置：

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // 静态导出
  distDir: 'dist',   // 输出目录
  images: {
    unoptimized: true,  // 禁用图片优化（静态导出需要）
  },
};

export default nextConfig;
```

### 4. 构建项目

```bash
npm run build
```

### 5. 部署到 CloudBase

```bash
# 部署静态网站
tcb hosting deploy dist -e <环境ID>

# 或者使用配置文件部署
tcb framework deploy
```

### 6. 配置自定义域名（可选）

在 CloudBase 控制台中：
1. 进入「静态网站」
2. 点击「域名管理」
3. 添加自定义域名
4. 配置 DNS 解析

---

## 方案二：云服务器 CVM 部署

### 1. 购买和配置 CVM

- 推荐配置：2核4G 或以上
- 系统：Ubuntu 20.04 LTS 或 CentOS 8
- 带宽：5Mbps 或以上

### 2. 连接服务器

```bash
ssh ubuntu@<你的服务器IP>
```

### 3. 安装 Node.js

```bash
# 使用 nvm 安装 Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# 安装 Node.js 18
nvm install 18
nvm use 18

# 验证安装
node -v
npm -v
```

### 4. 安装 PM2

```bash
npm install -g pm2
```

### 5. 上传项目代码

```bash
# 在本地执行
scp -r .next package.json ubuntu@<服务器IP>:/home/ubuntu/spark-app/

# 或者使用 Git 克隆
git clone https://github.com/zhongning7924/spark-social-platform.git
```

### 6. 安装依赖并启动

```bash
cd /home/ubuntu/spark-app

# 安装生产依赖
npm install --production

# 使用 PM2 启动
pm2 start npm --name "spark-app" -- start

# 保存 PM2 配置
pm2 save
pm2 startup
```

### 7. 配置 Nginx（反向代理）

```bash
# 安装 Nginx
sudo apt update
sudo apt install nginx

# 配置 Nginx
sudo nano /etc/nginx/sites-available/spark-app
```

添加以下配置：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

启用配置：

```bash
sudo ln -s /etc/nginx/sites-available/spark-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 8. 配置 HTTPS（SSL 证书）

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 获取并安装证书
sudo certbot --nginx -d your-domain.com

# 自动续期
sudo certbot renew --dry-run
```

---

## 方案三：腾讯云容器服务 TKE

### 1. 构建 Docker 镜像

创建 `Dockerfile`：

```dockerfile
# 构建阶段
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# 运行阶段
FROM node:18-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

EXPOSE 3000

CMD ["npm", "start"]
```

### 2. 构建并推送镜像到腾讯云镜像仓库

```bash
# 登录腾讯云镜像仓库
docker login ccr.ccs.tencentyun.com --username=<腾讯云账号ID>

# 构建镜像
docker build -t ccr.ccs.tencentyun.com/<命名空间>/spark-app:latest .

# 推送镜像
docker push ccr.ccs.tencentyun.com/<命名空间>/spark-app:latest
```

### 3. 在 TKE 控制台部署

1. 登录 TKE 控制台
2. 创建集群（或使用现有集群）
3. 创建工作负载
4. 选择镜像并配置
5. 设置服务暴露（LoadBalancer 或 Ingress）

---

## 环境变量配置

创建 `.env.production` 文件：

```env
# 数据库配置（如果使用腾讯云数据库）
DATABASE_URL=mongodb://<用户名>:<密码>@<腾讯云数据库地址>:27017/spark

# Redis 配置（如果使用腾讯云 Redis）
REDIS_URL=redis://:<密码>@<腾讯云Redis地址>:6379

# 对象存储配置（腾讯云 COS）
COS_SECRET_ID=<你的SecretId>
COS_SECRET_KEY=<你的SecretKey>
COS_BUCKET=<存储桶名称>
COS_REGION=<地域>

# 其他配置
NEXT_PUBLIC_API_URL=https://your-domain.com/api
```

---

## 监控和日志

### CloudBase 监控
- 在 CloudBase 控制台查看访问日志
- 配置告警规则

### CVM 监控
```bash
# 查看 PM2 日志
pm2 logs spark-app

# 查看 Nginx 日志
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## 备份和恢复

### 数据库备份
```bash
# MongoDB 备份
mongodump --uri="mongodb://<用户名>:<密码>@<地址>:27017/spark" --out=/backup/$(date +%Y%m%d)

# 上传到 COS
coscmd upload /backup/<日期> /backups/
```

### 代码备份
- 使用 Git 进行版本控制
- 定期推送代码到远程仓库

---

## 常见问题

### 1. 构建失败
- 检查 Node.js 版本（需要 18+）
- 检查依赖是否完整安装
- 查看构建日志定位问题

### 2. 部署后 404 错误
- 检查 Next.js 配置是否正确
- 确认静态文件已正确上传
- 检查 Nginx 配置

### 3. 图片加载失败
- 确认图片域名已添加到 next.config.ts
- 检查 COS 权限配置
- 确认图片路径正确

### 4. 性能优化
- 启用 CDN 加速
- 配置浏览器缓存
- 使用图片懒加载
- 启用 Gzip 压缩

---

## 联系方式

如遇部署问题，请参考：
- 腾讯云文档：https://cloud.tencent.com/document/product
- Next.js 部署文档：https://nextjs.org/docs/deployment
