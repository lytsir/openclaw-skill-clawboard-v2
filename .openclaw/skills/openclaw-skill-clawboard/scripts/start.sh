#!/bin/bash

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
STAR_DIR="$PROJECT_DIR/Star-Office-UI"
PID_FILE="$PROJECT_DIR/.clawboard.pid"
PORT=19000

if [ -f "$PID_FILE" ]; then
    PID=$(cat "$PID_FILE")
    if ps -p $PID > /dev/null 2>&1; then
        echo "⚠️  Dashboard 已在运行中 (PID: $PID)"
        echo "🌐 访问 http://localhost:$PORT"
        exit 0
    fi
fi

if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "⚠️  端口 $PORT 已被占用"
    echo "请先运行 /clawboard:stop 或手动停止"
    exit 1
fi

if [ ! -d "$STAR_DIR" ]; then
    echo "❌ 请先运行 /clawboard:install 安装"
    exit 1
fi

cd "$STAR_DIR/backend"
echo "🏛️  启动 AI三省六部 像素运营指挥中心..."
echo "🌐  访问 http://localhost:$PORT"
echo ""

python3 app.py > /tmp/clawboard.log 2>&1 &
PID=$!
echo $PID > "$PID_FILE"

sleep 3

if ps -p $PID > /dev/null 2>&1; then
    echo "✅ Dashboard 启动成功！"
    echo ""
    echo "📋 可用命令："
    echo "   /clawboard:open  - 在浏览器打开"
    echo "   /clawboard:stop  - 停止服务"
    echo "   /clawboard:status - 查看状态"
else
    echo "❌ 启动失败，查看日志："
    tail -20 /tmp/clawboard.log
    rm -f "$PID_FILE"
    exit 1
fi
