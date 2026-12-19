#!/usr/bin/env bash
# 构建并同步到静态服务器
# 用法：./deploy/deploy.sh user@host /var/www/music-hall
set -euo pipefail

TARGET="${1:?用法: deploy.sh user@host /var/www/music-hall}"
REMOTE_DIR="${2:-/var/www/music-hall}"

echo "==> 构建"
npm run build

echo "==> 上传 dist/ 到 ${TARGET}:${REMOTE_DIR}"
rsync -avz --delete dist/ "${TARGET}:${REMOTE_DIR}/"

echo "==> 完成。记得先配置好 nginx（见 deploy/nginx.conf.example）并 reload"
