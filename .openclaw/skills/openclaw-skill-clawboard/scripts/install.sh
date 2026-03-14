#!/bin/bash
set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
STAR_DIR="$PROJECT_DIR/Star-Office-UI"

echo "🏛️ 正在安装 AI三省六部 像素运营指挥中心 (Star-Office-UI)..."

if [ -d "$STAR_DIR" ]; then
    echo "📁 Star-Office-UI 已存在，跳过克隆"
else
    echo "📥 克隆 Star-Office-UI..."
    git clone --depth 1 https://github.com/ringhyacinth/Star-Office-UI.git "$STAR_DIR"
fi

cd "$STAR_DIR"

if [ ! -f "state.json" ]; then
    echo "📝 初始化状态文件..."
    cp state.sample.json state.json
fi

echo "📦 安装 Python 依赖..."
cd backend
python3 -m pip install -r requirements.txt -q

echo ""
echo "✅ 安装完成！"
echo ""
echo "📋 接下来请运行："
echo "   /clawboard:start"
echo ""
echo "或者手动启动："
echo "   cd $STAR_DIR/backend && python3 app.py"
echo ""
echo "然后在浏览器打开: http://localhost:19000"
