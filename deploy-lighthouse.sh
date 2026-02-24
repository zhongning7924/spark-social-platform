#!/bin/bash

# Spark 社交活动平台 - 腾讯云轻量服务器部署脚本
# 适用于：OpenCloudOS 8 + Docker 26

set -e

echo "🚀 开始部署 Spark 应用到腾讯云轻量服务器..."

# 配置变量
APP_NAME="spark-app"
APP_DIR="/opt/spark-app"
DOMAIN="your-domain.com"  # 请替换为你的域名

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log_info() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

log_warn() {
    echo -e "${YELLOW}[WARN]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# 1. 系统更新和安装依赖
log_info "正在更新系统并安装依赖..."
sudo yum update -y
sudo yum install -y git nginx curl

# 2. 安装 Docker Compose（如果未安装）
if ! command -v docker-compose &> /dev/null; then
    log_info "正在安装 Docker Compose..."
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    sudo ln -sf /usr/local/bin/docker-compose /usr/bin/docker-compose
fi

# 3. 创建应用目录
log_info "创建应用目录..."
sudo mkdir -p $APP_DIR
sudo chown $(whoami):$(whoami) $APP_DIR

# 4. 克隆代码（如果目录为空）
if [ ! -d "$APP_DIR/.git" ]; then
    log_info "克隆代码仓库..."
    git clone https://github.com/zhongning7924/spark-social-platform.git $APP_DIR
else
    log_info "更新代码..."
    cd $APP_DIR
    git pull origin main
fi

cd $APP_DIR

# 5. 创建 docker-compose.yml
log_info "创建 Docker Compose 配置..."
cat > docker-compose.yml << 'EOF'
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
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s

  nginx:
    image: nginx:alpine
    container_name: spark-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
      - nginx-cache:/var/cache/nginx
    depends_on:
      - spark-app
    networks:
      - spark-network

networks:
  spark-network:
    driver: bridge

volumes:
  nginx-cache:
EOF

# 6. 创建 Nginx 配置
log_info "创建 Nginx 配置..."
cat > nginx.conf << 'EOF'
events {
    worker_connections 1024;
}

http {
    include       /etc/nginx/mime.types;
    default_type  application/octet-stream;

    # 日志格式
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log warn;

    # Gzip 压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;

    # 上游服务器
    upstream spark_app {
        server spark-app:3000;
    }

    # HTTP 服务器 - 重定向到 HTTPS
    server {
        listen 80;
        server_name _;
        
        # 用于 Certbot 验证
        location /.well-known/acme-challenge/ {
            root /var/www/certbot;
        }
        
        location / {
            proxy_pass http://spark_app;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
            
            # 超时设置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
        }
    }
}
EOF

# 7. 构建并启动应用
log_info "构建并启动 Docker 容器..."
docker-compose down 2>/dev/null || true
docker-compose build --no-cache
docker-compose up -d

# 8. 等待应用启动
log_info "等待应用启动..."
sleep 10

# 9. 检查应用状态
if docker-compose ps | grep -q "Up"; then
    log_info "✅ 应用启动成功！"
    log_info "应用地址: http://$(curl -s ifconfig.me):3000"
else
    log_error "❌ 应用启动失败，请检查日志:"
    docker-compose logs
    exit 1
fi

# 10. 配置防火墙
log_info "配置防火墙..."
sudo firewall-cmd --permanent --add-port=80/tcp 2>/dev/null || true
sudo firewall-cmd --permanent --add-port=443/tcp 2>/dev/null || true
sudo firewall-cmd --permanent --add-port=3000/tcp 2>/dev/null || true
sudo firewall-cmd --reload 2>/dev/null || true

# 11. 创建管理脚本
cat > manage.sh << 'EOF'
#!/bin/bash

case "$1" in
    start)
        echo "启动应用..."
        docker-compose up -d
        ;;
    stop)
        echo "停止应用..."
        docker-compose down
        ;;
    restart)
        echo "重启应用..."
        docker-compose restart
        ;;
    status)
        echo "应用状态:"
        docker-compose ps
        ;;
    logs)
        echo "查看日志:"
        docker-compose logs -f
        ;;
    update)
        echo "更新应用..."
        git pull origin main
        docker-compose down
        docker-compose build --no-cache
        docker-compose up -d
        ;;
    backup)
        echo "备份数据..."
        mkdir -p backups
        docker exec spark-app tar czf /tmp/backup-$(date +%Y%m%d).tar.gz /app
        docker cp spark-app:/tmp/backup-$(date +%Y%m%d).tar.gz backups/
        ;;
    *)
        echo "用法: $0 {start|stop|restart|status|logs|update|backup}"
        exit 1
        ;;
esac
EOF

chmod +x manage.sh

log_info "✅ 部署完成！"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🎉 Spark 应用部署成功！"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📱 访问地址:"
echo "   - 应用: http://$(curl -s ifconfig.me)"
echo ""
echo "🛠️ 管理命令:"
echo "   ./manage.sh start    # 启动应用"
echo "   ./manage.sh stop     # 停止应用"
echo "   ./manage.sh restart  # 重启应用"
echo "   ./manage.sh status   # 查看状态"
echo "   ./manage.sh logs     # 查看日志"
echo "   ./manage.sh update   # 更新应用"
echo ""
echo "📁 应用目录: $APP_DIR"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
