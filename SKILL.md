---
name: ticktick-cn
description: |
  滴答清单国内版 - 针对中国用户优化的 TickTick 命令行工具。
  全中文界面、中文命令别名、国内网络优化、符合国内用户习惯。
  
  Use when:
  - 需要管理 TickTick 任务和项目
  - 需要中文界面的任务管理工具
  - 需要查看今日待办事项
  - 需要创建、完成、管理任务
  
  支持功能：任务增删改查、项目管理、优先级设置、截止日期、标签管理、批量操作
metadata:
  version: 1.0.0
  emoji: ✅
  author: OpenClaw Community
  requires:
    - bun runtime
---

# 滴答清单国内版 (TickTick CN)

针对中国用户优化的 TickTick 命令行工具，提供全中文界面和本地化体验。

## 特性

- 🀄 **全中文界面** - 命令、提示、帮助均为中文
- 🚀 **快捷命令** - 支持中文别名（任务、项目、完成等）
- 🌐 **国内优化** - 适配国内网络环境
- ⏰ **时区适配** - 默认东八区（Asia/Shanghai）
- 💡 **使用示例** - 丰富的中文使用示例

## 安装

本 skill 已包含在 workspace 中，无需额外安装。

如果提示缺少依赖：
```bash
cd ~/.openclaw/workspace/skills/ticktick-cn
bun install
```

## 首次使用 - 账号认证

### 1. 获取应用凭证

1. 访问 [TickTick 开发者中心](https://developer.ticktick.com/manage)
2. 创建新应用
3. 设置回调地址为 `http://localhost:8080`
4. 记录 `Client ID` 和 `Client Secret`

### 2. 运行认证

```bash
cd ~/.openclaw/workspace/skills/ticktick-cn

# 方式一：自动认证（会打开浏览器）
bun run scripts/ticktick-cn.ts auth --client-id YOUR_ID --client-secret YOUR_SECRET

# 方式二：手动认证（适用于服务器/无浏览器环境）
bun run scripts/ticktick-cn.ts auth --client-id YOUR_ID --client-secret YOUR_SECRET --manual
```

手动认证会输出一个 URL，在浏览器中打开并授权后，将跳转的 URL 复制粘贴回终端即可。

### 3. 验证认证状态

```bash
bun run scripts/ticktick-cn.ts auth --status
# 或
bun run scripts/ticktick-cn.ts 认证 --status
```

## 快速开始

### 查看今日任务

```bash
# 方式一：英文命令
bun run scripts/ticktick-cn.ts today

# 方式二：中文命令
bun run scripts/ticktick-cn.ts 今日
```

### 查看所有任务

```bash
bun run scripts/ticktick-cn.ts tasks
# 或
bun run scripts/ticktick-cn.ts 任务
# 或
bun run scripts/ticktick-cn.ts 列表
```

### 创建任务

```bash
# 基础用法
bun run scripts/ticktick-cn.ts task "完成报告" --list "工作"

# 带优先级和截止日期
bun run scripts/ticktick-cn.ts task "完成报告" --list "工作" --priority high --due today

# 中文命令别名
bun run scripts/ticktick-cn.ts 新建 "完成报告" -l "工作" -p high -d today
```

### 完成任务

```bash
bun run scripts/ticktick-cn.ts complete "完成报告"
# 或
bun run scripts/ticktick-cn.ts 完成 "完成报告"
```

## 命令详解

### 📋 任务管理

#### 查看任务列表

```bash
ticktick-cn tasks [选项]
ticktick-cn 任务 [选项]
ticktick-cn 列表 [选项]

选项:
  -l, --list <name>      按项目名称筛选
  -s, --status <status>  按状态筛选: pending(待办) / completed(已完成)
      --json             JSON 格式输出
```

**示例：**
```bash
# 查看购物清单中的任务
ticktick-cn 任务 --list "购物清单"

# 查看所有已完成的任务
ticktick-cn 任务 --status completed

# 输出 JSON 格式（用于脚本处理）
ticktick-cn 任务 --json
```

#### 创建任务

```bash
ticktick-cn task <任务名> [选项]
ticktick-cn 新建 <任务名> [选项]

选项:
  -l, --list <name>       项目名称（必填）
  -c, --content <desc>    任务描述/备注
  -p, --priority <level>  优先级: none(无) / low(低) / medium(中) / high(高)
  -d, --due <date>        截止日期
  -t, --tag <tags...>     标签（可多个）
      --json              JSON 格式输出
```

**示例：**
```bash
# 创建简单任务
ticktick-cn task "买牛奶" --list "购物清单"

# 创建高优先级任务，今天完成
ticktick-cn 新建 "完成季度报告" -l "工作" -p high -d today

# 创建带描述和标签的任务
ticktick-cn task "准备会议材料" \
  --list "工作" \
  --content "准备PPT和相关文档" \
  --priority medium \
  --due tomorrow \
  --tag 重要 --tag 会议

# 创建重复性任务（使用标签标记）
ticktick-cn 新建 "晨跑5公里" -l "健康" -p medium -t 运动 -t 日常
```

#### 更新任务

```bash
ticktick-cn task <任务名> --update [选项]

选项:
  -l, --list <name>       指定项目（用于定位任务）
  -p, --priority <level>  修改优先级
  -d, --due <date>        修改截止日期
  -c, --content <desc>    修改描述
      --json              JSON 格式输出
```

**示例：**
```bash
# 将任务优先级改为高
ticktick-cn task "完成报告" --update --priority high

# 修改截止日期
ticktick-cn task "完成报告" --update --due "2024-12-31"
```

#### 完成任务

```bash
ticktick-cn complete <任务名> [选项]
ticktick-cn done <任务名> [选项]
ticktick-cn 完成 <任务名> [选项]

选项:
  -l, --list <name>  在指定项目中搜索
      --json         JSON 格式输出
```

**示例：**
```bash
# 完成任务
ticktick-cn 完成 "买牛奶"

# 在指定项目中完成
ticktick-cn complete "完成报告" --list "工作"
```

#### 放弃/取消任务

```bash
ticktick-cn abandon <任务名> [选项]
ticktick-cn cancel <任务名> [选项]
ticktick-cn 放弃 <任务名> [选项]

选项:
  -l, --list <name>  在指定项目中搜索
      --json         JSON 格式输出
```

#### 批量放弃任务

```bash
ticktick-cn batch-abandon <任务ID1> <任务ID2> ...
ticktick-cn 批量放弃 <任务ID1> <任务ID2> ...
```

**注意：** 批量操作需要任务 ID（24位十六进制字符串），不是任务名称。

### 📁 项目管理

#### 查看项目列表

```bash
ticktick-cn lists
ticktick-cn projects
ticktick-cn 项目

选项:
  --json  JSON 格式输出
```

#### 创建项目

```bash
ticktick-cn list <项目名> [选项]
ticktick-cn project <项目名> [选项]

选项:
  -c, --color <hex>  项目颜色（如 #FF5733）
      --json        JSON 格式输出
```

**示例：**
```bash
# 创建工作项目，红色
ticktick-cn list "工作" --color "#FF5733"

# 创建个人项目，绿色
ticktick-cn 项目 "个人" -c "#4CAF50"
```

#### 更新项目

```bash
ticktick-cn list <项目名> --update [选项]

选项:
  -n, --name <newName>  新名称
  -c, --color <hex>    新颜色
      --json            JSON 格式输出
```

**示例：**
```bash
# 重命名项目
ticktick-cn list "旧名称" --update --name "新名称"

# 修改项目颜色
ticktick-cn 项目 "工作" -u -c "#2196F3"
```

## 优先级与截止日期

### 优先级说明

| 优先级 | 英文 | 中文 | 标识 |
|--------|------|------|------|
| 高优先级 | high | 高 | 🔴 |
| 中优先级 | medium | 中 | 🟡 |
| 低优先级 | low | 低 | 🟢 |
| 无优先级 | none | 无 | ⚪ |

### 截止日期格式

| 格式 | 示例 | 说明 |
|------|------|------|
| today | --due today | 今天 |
| tomorrow | --due tomorrow | 明天 |
| in N days | --due "in 3 days" | N天后 |
| 下周星期X | --due "next monday" | 下周一 |
| 具体日期 | --due 2024-12-25 | 指定日期 |
| ISO格式 | --due "2024-12-25T10:00:00" | 精确时间 |

## 快捷别名

为了提高效率，建议在 `~/.zshrc` 或 `~/.bashrc` 中添加以下别名：

```bash
# TickTick CN 快捷命令
alias tt='cd ~/.openclaw/workspace/skills/ticktick-cn && bun run scripts/ticktick-cn.ts'
alias tt-today='tt today'
alias tt-tasks='tt tasks'
alias tt-add='tt task'
alias tt-done='tt complete'
alias tt-lists='tt lists'

# 中文别名
alias 任务='tt'
alias 今日='tt today'
alias 新建任务='tt task'
alias 完成任务='tt complete'
alias 项目列表='tt lists'
```

添加后记得执行 `source ~/.zshrc` 使别名生效。

## 典型工作流

### 早晨工作流

```bash
# 1. 查看今日任务
tt 今日

# 2. 查看高优先级任务
tt 任务 | grep "🔴"

# 3. 开始工作...
```

### 项目管理流

```bash
# 1. 创建新项目
tt 项目 "网站重构" --color "#2196F3"

# 2. 添加项目任务
tt 新建 "需求分析" -l "网站重构" -p high -d "in 3 days"
tt 新建 "设计稿" -l "网站重构" -p medium -d "in 1 week"
tt 新建 "前端开发" -l "网站重构" -p medium -d "in 2 weeks"

# 3. 每天更新进度...
tt 完成 "需求分析"
```

### 习惯追踪流

```bash
# 创建每日习惯任务（配合 TickTick App 的重复功能）
tt 新建 "晨跑5公里" -l "健康" -t 运动 -t 日常
tt 新建 "阅读30分钟" -l "学习" -t 阅读 -t 成长
tt 新建 "冥想10分钟" -l "健康" -t 冥想 -t 日常

# 每天完成后
tt 完成 "晨跑5公里"
```

## 故障排除

### "未登录" 错误

**原因：** Token 过期或未认证  
**解决：**
```bash
ticktick-cn auth --status
ticktick-cn auth --client-id YOUR_ID --client-secret YOUR_SECRET
```

### "找不到项目" 错误

**原因：** 项目名称不匹配  
**解决：**
```bash
# 先查看所有项目
ticktick-cn 项目

# 使用项目 ID 而不是名称
ticktick-cn 任务 "任务名" --list "项目ID"
```

### "找不到任务" 错误

**原因：** 任务名不匹配或任务已完成  
**解决：**
```bash
# 在项目内搜索
ticktick-cn 完成 "任务名" --list "项目名"

# 查看所有任务（包括已完成）
ticktick-cn 任务 --status completed
```

### API 限流错误

**原因：** 请求过于频繁（限制：100请求/分钟）  
**解决：** 稍等片刻再试，批量操作使用 `batch-abandon`

### 网络错误

**原因：** 国内网络连接 TickTick API 不稳定  
**解决：** 
- 检查网络连接
- 如使用代理，确保代理配置正确
- 稍后重试

## API 限制

- **请求频率：** 100 请求/分钟，300 请求/5分钟
- **单项目任务数：** 最多 500 个任务
- **不支持功能：** 专注计时、习惯打卡（需使用 TickTick App）

## 与其他 Agent 协作

本 skill 可与 OpenClaw 其他功能结合：

### 配合 Heartbeat 定时提醒

在 `HEARTBEAT.md` 中添加：
```markdown
## 每日 9:00 - 任务简报
执行：tt today，发送今日待办事项
```

### 配合 memory 记录完成历史

完成任务后自动记录到 memory：
```bash
# 完成任务并记录
tt 完成 "任务名" && echo "$(date): 完成任务 - 任务名" >> memory/done-$(date +%Y-%m).md
```

### 配合 cron 定时任务

创建定时提醒：
```bash
# 每天早上 9 点发送今日任务
openclaw cron add "0 9 * * *" "tt today"
```

## 更新日志

### v1.0.0 (2026-02-06)
- 🎉 初始版本发布
- 🀄 全中文界面
- 🚀 支持中文命令别名
- ⏰ 适配国内时区

## 参与贡献

欢迎提交 Issue 和 PR，共同完善滴答清单国内版！

---

**让任务管理更简单，让生活更有条理！** ✅
