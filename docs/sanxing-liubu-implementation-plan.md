# 三省六部像素办公室定制版实现计划

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development to implement this plan.

**Goal:** 将 Star-Office-UI 定制为"三省六部"主题的像素办公室，保留 Star-Office-UI 的精美像素风格，但将办公室场景和 Agent 角色改为唐朝风格，支持9个Agent（唐朝官员）。

**Architecture:** 基于 Star-Office-UI 代码库进行深度定制：
- 保留 Phaser 游戏引擎框架
- 替换所有素材为唐朝风格
- 扩展为支持9个 Agent 同时显示
- 后端适配多 Agent 状态管理

**Tech Stack:** Python Flask + Phaser.js + 像素艺术素材

---

## 需要定制的内容

### 1. 素材定制（需要 Midjourney 生成）

| 素材 | 描述 |
|------|------|
| 办公室背景 | 唐朝风格宫殿/衙门大堂 |
| 9个官员立绘 | 房玄龄、魏征、杜如晦、宋璟、刘晏、张说、李靖、狄仁杰、阎立德 |
| 家具/装饰 | 唐式家具、书架、屏风、灯笼 |
| 区域标识 | 休息区（沙发→榻）、工作区（办公桌→书案）、Bug区（→审案堂） |

### 2. 前端定制

| 文件 | 修改内容 |
|------|----------|
| `game.js` | 支持9个Agent渲染、唐朝场景绘制 |
| `layout.js` | 修改标题为"三省六部" |
| `index.html` | 修改标题、样式适配 |

### 3. 后端定制

| 文件 | 修改内容 |
|------|----------|
| `app.py` | 扩展为9个Agent状态管理 |
| `state.json` | 支持多Agent状态存储 |

---

## 执行步骤

### 阶段一：素材准备（Midjourney 生成）

- [ ] **Step 1: 生成唐朝办公室背景 Prompt**
- [ ] **Step 2: 生成9个唐朝官员立绘 Prompt**
- [ ] **Step 3: 生成唐朝装饰素材 Prompt**

### 阶段二：后端开发

- [ ] **Step 4: 修改 app.py 支持多 Agent 状态**
- [ ] **Step 5: 创建多 Agent 状态数据模型**

### 阶段三：前端开发

- [ ] **Step 6: 修改 game.js 支持9个 Agent 渲染**
- [ ] **Step 7: 修改布局和样式**
- [ ] **Step 8: 替换素材资源**

### 阶段四：测试

- [ ] **Step 9: 本地测试运行**
- [ ] **Step 10: 推送到 GitHub**

---

## 详细任务

### Task 1: 生成 Midjourney 素材 Prompt

**Files:**
- Create: `docs/midjourney-prompts.md`

**Goal:** 生成可以直接在 Midjourney 使用的 Prompt 文档

**Midjourney Prompt 示例:**

```markdown
## 1. 唐朝办公室背景
Isometric 3D pixel art, Tang dynasty central government hall, cyber-Tang style. Dark mahogany wood furniture, glowing golden neon runes, jade holographic screens. Moody cinematic lighting, neon jade green and warm candlelight. Clean pixel edges, high contrast, 8k --ar 16:9 --v 6.0

## 2. 唐朝官员立绘（以房玄龄为例）
Isometric 3D pixel art character, Tang dynasty minister, 40 years old, wearing official Tang robe with purple embroidery, holding a scroll. 3 expressions in one image: idle (standing), thinking (hand on chin), working (reading scroll). Wong Kar-wai moody cinematic lighting --ar 3:1 --v 6.0
```

---

### Task 2: 后端多 Agent 状态支持

**Files:**
- Modify: `Star-Office-UI/backend/app.py`
- Create: `Star-Office-UI/backend/agents_manager.py`

**Goal:** 扩展后端支持9个Agent同时在线

**修改内容:**
1. 将单 Agent 状态扩展为数组
2. 添加 Agent 注册/注销接口
3. 支持每个 Agent 独立状态

**示例 API:**
```python
# GET /agents - 获取所有 Agent 状态
# POST /agents - 注册新 Agent
# PUT /agents/<name> - 更新 Agent 状态
# DELETE /agents/<name> - 移除 Agent
```

---

### Task 3: 前端多 Agent 渲染

**Files:**
- Modify: `Star-Office-UI/frontend/game.js`

**Goal:** 在画面上同时显示9个Agent

**修改内容:**
1. 扩展 Agent 渲染逻辑支持多人
2. 定义9个Agent的初始位置
3. 每个 Agent 根据状态移动到对应区域

**位置规划:**
```
┌─────────────────────────────────────────┐
│              审案堂 (Bug区)              │
│                    ↑ 狄仁杰            │
├─────────────────────────────────────────┤
│  房玄龄  魏征  杜如晦    宋璟  刘晏     │
│     ↑      ↑      ↑        ↑     ↑    │
│              书案区 (工作区)            │
├─────────────────────────────────────────┤
│     张说    李靖    阎立德              │
│        ↑      ↑       ↑                 │
│              休憩区 (idle)              │
└─────────────────────────────────────────┘
```

---

### Task 4: 唐朝风格主题

**Files:**
- Modify: `Star-Office-UI/frontend/layout.js`
- Modify: `Star-Office-UI/frontend/index.html`

**Goal:** 修改UI主题为唐朝风格

**修改内容:**
1. 标题改为"🏛️ 三省六部"
2. 底部面板文案改为唐朝官职
3. 颜色主题调整为金色/朱红/深绿

---

## 验收标准

- [ ] 9个Agent可以同时显示在办公室
- [ ] 每个Agent有独立的状态（idle/working/error）
- [ ] Agent根据状态自动移动到对应区域
- [ ] 界面主题为唐朝风格
- [ ] 可以通过API控制Agent状态
- [ ] 本地运行正常，浏览器可访问

---

## 预计工作量

| 阶段 | 工作量 |
|------|--------|
| 素材生成（Midjourney） | 1-2小时 |
| 后端开发 | 2-3小时 |
| 前端开发 | 3-4小时 |
| 测试调优 | 1-2小时 |

**总计：约 7-11 小时**
