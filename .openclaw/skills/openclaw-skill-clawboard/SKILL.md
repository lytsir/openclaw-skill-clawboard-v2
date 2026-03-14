---
name: openclaw-skill-clawboard
description: AI三省六部·像素风格运营指挥中心 - 基于 Star-Office-UI 的交互式像素办公室看板，实时监控AI Agent工作状态。支持6种状态可视化、多Agent协作、中英日三语。让AI的工作"看得见"。
homepage: https://github.com/lytsir/openclaw-skill-clawboard
user-invocable: true
metadata:
  version: "2.0.0"
  openclaw:
    os: ["darwin", "linux", "win32"]
---

# 🏛️ AI三省六部·像素运营指挥中心

基于 **Star-Office-UI** 构建的像素风格 AI 办公室看板，实时可视化 AI Agent 工作状态。

## 🎯 什么时候用

- 需要可视化监控 AI Agent 工作状态时
- 想用漂亮的像素风格 UI 看到 AI "谁在做什么"
- 需要多 Agent 协作状态展示
- 想让 AI 工作"看得见"

## ⚡ 快速开始

### 第一次使用

```bash
/clawboard:install
```

### 日常使用

```bash
/clawboard:start    # 启动像素办公室
/clawboard:stop     # 停止服务
/clawboard:status   # 查看运行状态
/clawboard:open     # 在浏览器中打开
/clawboard:help     # 显示帮助
```

## 📋 可用命令

| 命令 | 功能 |
|------|------|
| `/clawboard:install` | 安装依赖并初始化 |
| `/clawboard:start` | 启动像素办公室 |
| `/clawboard:stop` | 停止服务 |
| `/clawboard:status` | 查看运行状态 |
| `/clawboard:open` | 在浏览器中打开 |
| `/clawboard:help` | 显示帮助 |

## 🎨 功能特性

### 1. 状态可视化
- **6 种工作状态**：idle / writing / researching / executing / syncing / error
- 状态自动映射到办公室不同区域
- 动画 + 气泡实时展示

### 2. 多 Agent 协作
- 支持邀请其他 Agent 加入办公室
- 实时查看团队状态

### 3. 多语言支持
- 中文 / English / 日本語 一键切换

### 4. 昨日小记
- 自动从 memory/*.md 读取工作记录
- 脱敏展示昨日工作

## 🏢 状态映射

| 状态 | 办公室区域 | 触发场景 |
|------|------------|----------|
| idle | 🛋️ 休息区 | 待命 / 任务完成 |
| writing | 💻 工作区 | 写代码 / 写文档 |
| researching | 💻 工作区 | 搜索 / 调研 |
| executing | 💻 工作区 | 执行命令 / 跑任务 |
| syncing | 💻 工作区 | 同步数据 / 推送 |
| error | 🐛 Bug 区 | 报错 / 异常排查 |

## 🔧 技术细节

- **前端**: Phaser 游戏引擎 + 像素风格
- **后端**: Flask (Python)
- **端口**: localhost:19000
- **通信**: HTTP API

## 📁 项目结构

```
openclaw-skill-clawboard/
├── .openclaw/
│   └── skills/
│       └── openclaw-skill-clawboard/
│           ├── SKILL.md
│           └── scripts/
│               ├── install.sh
│               ├── start.sh
│               └── stop.sh
├── Star-Office-UI/          # 克隆的像素办公室
├── frontend/                # (已弃用)
└── README.md
```

## 🚀 安装说明

在 OpenClaw 中运行：

```
/skill install https://github.com/lytsir/openclaw-skill-clawboard
```

或手动安装：

```bash
cd ~/.openclaw/skills
git clone https://github.com/lytsir/openclaw-skill-clawboard.git
cd openclaw-skill-clawboard
./scripts/install.sh
```

## 📖 详细文档

见 [Star-Office-UI 官方文档](https://github.com/ringhyacinth/Star-Office-UI)

## 🤝 致谢

- [Star-Office-UI](https://github.com/ringhyacinth/Star-Office-UI) - 核心像素办公室项目
- [OpenClaw](https://github.com/openclaw/openclaw) - AI Agent 平台

## 📄 许可证

- 代码: MIT
- 美术资产: 禁止商用
