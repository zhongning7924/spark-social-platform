# 腾讯云轻量服务器部署指南

## 服务器信息
- **实例名称**: OpenCloudOS8-Docker26-u7oS
- **系统**: OpenCloudOS 8
- **Docker**: 26.x
- **推荐配置**: 2核4G 或以上

---

## 快速部署步骤

### 方法一：使用自动化脚本（推荐）

#### 1. 连接服务器
```bash
ssh root@<你的服务器IP>
```

#### 2. 下载并运行部署脚本
```bash
# 创建目录
mkdir -p /opt && cd /opt

# 下载部署脚本
curl -o deploy.sh https://raw.githubusercontent.com/zhongning7924/spark-social-platform/main/deploy-lighthouse.sh

# 赋予执行权限
chmod +x deploy.sh

# 运行部署脚本
./deploy.sh
```

#### 3. 等待部署完成
脚本会自动完成以下操作：
- 更新系统
- 安装 Docker Compose
- 克隆代码
- 构建 Docker 镜像
- 启动应用
- 配置 Nginx

---

### 方法二：手动部署

#### 1. 连接服务器
```bash
ssh root@<你的服务器IP>
```

#### 2. 安装依赖
```bash
# 更新系统
yum update -y

# 安装 git 和 curl
yum install -y git curl

# 安装 Docker Compose
curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose
ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
```

#### 3. 克隆代码
```bash
cd /opt
git clone https://github.com/zhongning7924/spark-social-platform.git spark-app
cd spark-app
```

#### 4. 创建 docker-compose.yml
```yaml
version: '3.8'

services:
  spark-app:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: spark-app
    restart: always
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - PORT=3000
    networks:
      - spark-network

  nginx:
    image: nginx:alpine
    container_name: spark-nginx
    restart: always
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - spark-app
    networks:
      - spark-network

networks:
  spark-network:
    driver: bridge
```

#### 5. 创建 nginx.conf
```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    upstream spark_app {
        server spark-app:3000;
    }

    server {
        listen 80;
        server_name _;

        location / {
            proxy_pass http://spark_app;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_cache_bypass $http_upgrade;
        }
    }
}
```

#### 6. 构建并启动
```bash
docker-compose up -d --build
```

---

## 配置防火墙

在腾讯云控制台配置安全组，开放以下端口：
- 80 (HTTP)
- 443 (HTTPS)
- 3000 (应用端口，可选)

或在服务器内执行：
```bash
firewall-cmd --permanent --add-port=80/tcp
firewall-cmd --permanent --add-port=443/tcp
firewall-cmd --reload
```

---

## 管理命令

部署完成后，使用以下命令管理应用：

```bash
cd /opt/spark-app

# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f

# 重启应用
docker-compose restart

# 停止应用
docker-compose down

# 启动应用
docker-compose up -d

# 更新应用（拉取最新代码）
git pull origin main
docker-compose down
docker-compose up -d --build
```

---

## 配置域名（可选）

### 1. 域名解析
在域名服务商处添加 A 记录：
- 主机记录: @ 或 www
- 记录值: <你的服务器IP>

### 2. 配置 Nginx
编辑 `/opt/spark-app/nginx.conf`，修改 server_name：
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;
    # ...
}
```

重启 Nginx：
```bash
docker-compose restart nginx
```

### 3. 配置 HTTPS（推荐）
使用 Certbot 申请免费 SSL 证书：

```bash
# 安装 Certbot
docker run -it --rm \
  -v "/opt/spark-app/ssl:/etc/letsencrypt" \
  -v "/opt/spark-app/www:/var/www" \
  certbot/certbot certonly \
  --standalone \
  -d your-domain.com

# 修改 docker-compose.yml 添加 443 端口
# 修改 nginx.conf 启用 HTTPS
```

---

## 监控和维护

### 查看资源使用
```bash
# 查看容器资源使用
docker stats

# 查看系统资源
top
```

### 日志管理
```bash
# 查看应用日志
docker-compose logs -f spark-app

# 查看 Nginx 日志
docker-compose logs -f nginx

# 清理日志
docker system prune
```

### 备份
```bash
# 备份代码
cd /opt
tar czf spark-app-backup-$(date +%Y%m%d).tar.gz spark-app

# 备份到 COS（可选）
# 安装 coscmd 并配置后执行
coscmd upload spark-app-backup-*.tar.gz /backups/
```

---

## 故障排查

### 应用无法访问
1. 检查防火墙设置
2. 检查安全组规则
3. 查看应用日志：`docker-compose logs spark-app`
4. 检查端口占用：`netstat -tlnp`

### 构建失败
1. 检查 Docker 服务：`systemctl status docker`
2. 检查内存使用：`free -h`
3. 清理 Docker 缓存：`docker system prune -a`

### 性能优化
1. 启用 Gzip 压缩（已配置）
2. 配置 CDN 加速
3. 使用腾讯云对象存储 COS 存放静态资源
4. 配置 Redis 缓存（如需）

---

## 更新应用

```bash
cd /opt/spark-app

# 拉取最新代码
git pull origin main

# 重新构建并启动
docker-compose down
docker-compose up -d --build

# 清理旧镜像
docker image prune -f
```

---

## 联系支持

- 腾讯云文档：https://cloud.tencent.com/document/product
- Next.js 部署文档：https://nextjs.org/docs/deployment
- 项目 GitHub：https://github.com/zhongning7924/spark-social-platform
