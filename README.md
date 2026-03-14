# 🏛️ openclaw-skill-clawboard

> AI三省六部·像素风格运营指挥中心 - OpenClaw Skill

[![OpenClaw Skill](https://img.shields.io/badge/OpenClaw-Skill-blue)](https://github.com/liangyongqiang89/openclaw-skill-clawboard)
[![Version](https://img.shields.io/badge/version-1.0.0-green)](https://github.com/liangyongqiang89/openclaw-skill-clawboard)
[![License](https://img.shields.io/badge/license-MIT-yellow)](https://github.com/liangyongqiang89/openclaw-skill-clawboard)

## 🎯 简介

**AI三省六部·像素运营指挥中心** 是一个 OpenClaw Skill，为自媒体从业者提供"一人活成一支队伍"的 AI 运营系统。

### 核心特性

- 🏛️ **太极八卦看板** - 古老智慧与现代运营的完美结合
- 👥 **9大AI Agent** - 模拟三省六部，各司其职
- 💬 **实时交互** - 像素风格聊天窗口，实时展示工作进度
- 🐱🐶 **彩蛋惊喜** - 缅因猫+泰迪狗陪伴工作

## 📦 安装

### 方式一：OpenClaw 内安装（推荐）

在 OpenClaw 中运行：

```
/skill install https://github.com/liangyongqiang89/openclaw-skill-clawboard
```

### 方式二：手动安装

```bash
# 克隆仓库
cd ~/.openclaw/skills
git clone https://github.com/liangyongqiang89/openclaw-skill-clawboard.git

# 安装前端依赖
cd openclaw-skill-clawboard/frontend
npm install
```

## 🚀 使用

### 第一次使用

```bash
/clawboard:install
```

### 日常使用

| 命令 | 功能 |
|------|------|
| `/clawboard:start` | 启动像素Dashboard |
| `/clawboard:stop` | 停止服务 |
| `/clawboard:status` | 查看运行状态 |
| `/clawboard:open` | 在浏览器打开 |
| `/clawboard:help` | 显示帮助 |

### 启动后

1. 浏览器自动打开 http://localhost:3000
2. 在输入框描述您的需求（如"做一个职场小红书账号"）
3. 点击"启动运营"
4. 观看9大Agent协同工作

## 🏛️ 三省六部

| 部门 | Agent | 职责 |
|------|-------|------|
| 中书省 | 房玄龄 | 战略规划 |
| 门下省 | 魏征 | 风险控制 |
| 尚书省 | 杜如晦 | 任务统筹 |
| 吏部 | 宋璟 | 合作商单 |
| 户部 | 刘晏 | 财务变现 |
| 礼部 | 张说 | 内容创作 |
| 兵部 | 李靖 | 增长引流 |
| 刑部 | 狄仁杰 | 合规审核 |
| 工部 | 阎立德 | 技术自动化 |

## 🎨 界面预览

```
┌─────────────────────────────────────────────────────┐
│  🏛️ AI三省六部·自媒体一人公司操作系统              │
├────────────┬────────────────────┬──────────────────┤
│  👑 CEO    │    🎯 太极看板     │   👥 9大Agent   │
│  需求输入  │    （运营状态）    │   （员工状态）   │
├────────────┤                    ├──────────────────┤
│  💬 实时   │      🐱  🐶       │                  │
│  聊天记录  │                    │                  │
└────────────┴────────────────────┴────────────────────┘
```

## 📁 项目结构

```
openclaw-skill-clawboard/
├── .openclaw/
│   └── skills/
│       └── openclaw-skill-clawboard/
│           ├── SKILL.md           # 技能定义
│           └── scripts/           # 脚本
│               ├── install.sh
│               ├── start.sh
│               └── stop.sh
├── frontend/                       # Next.js Dashboard
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   └── package.json
├── scripts/                        # 根目录脚本
├── README.md
└── package.json
```

## 🔧 技术栈

- **前端框架**: Next.js 14
- **样式**: Tailwind CSS
- **字体**: Press Start 2P (像素字体)
- **端口**: localhost:3000

## 📝 要求

- Node.js 18+
- npm 9+

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

---

**Made with ❤️ for 自媒体从业者**
