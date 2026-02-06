# 滴答清单国内版 (TickTick CN)

针对中国用户优化的 TickTick CLI 工具，提供全中文界面和本地化体验。

## 特性

- 🀄 **全中文界面** - 命令、提示、帮助均为中文
- 🚀 **快捷命令** - 支持中文别名（任务、项目、完成等）
- 🌐 **国内优化** - 适配国内网络环境
- ⏰ **时区适配** - 默认东八区（Asia/Shanghai）
- 💡 **使用示例** - 丰富的中文使用示例

## 安装

### 方式一：通过 OpenClaw Skill 安装

```bash
clawhub install ticktick-cn
```

### 方式二：手动安装

```bash
git clone https://github.com/yourusername/ticktick-cn.git
cd ticktick-cn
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
# 方式一：自动认证（会打开浏览器）
ticktick-cn auth --client-id YOUR_ID --client-secret YOUR_SECRET

# 方式二：手动认证（适用于服务器/无浏览器环境）
ticktick-cn auth --client-id YOUR_ID --client-secret YOUR_SECRET --manual
```

手动认证会输出一个 URL，在浏览器中打开并授权后，将跳转的 URL 复制粘贴回终端即可。

### 3. 验证认证状态

```bash
ticktick-cn auth --status
# 或
ticktick-cn 认证 --status
```

## 快速开始

### 查看今日任务

```bash
# 方式一：英文命令
ticktick-cn today

# 方式二：中文命令
ticktick-cn 今日
```

### 查看所有任务

```bash
ticktick-cn tasks
# 或
ticktick-cn 任务
# 或
ticktick-cn 列表
```

### 创建任务

```bash
# 基础用法
ticktick-cn task "完成报告" --list "工作"

# 带优先级和截止日期
ticktick-cn task "完成报告" --list "工作" --priority high --due today

# 中文命令别名
ticktick-cn 新建 "完成报告" -l "工作" -p high -d today
```

### 完成任务

```bash
ticktick-cn complete "完成报告"
# 或
ticktick-cn 完成 "完成报告"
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

#### 完成任务

```bash
ticktick-cn complete <任务名> [选项]
ticktick-cn 完成 <任务名> [选项]

选项:
  -l, --list <name>  在指定项目中搜索
      --json         JSON 格式输出
```

### 📁 项目管理

#### 查看项目列表

```bash
ticktick-cn lists
ticktick-cn 项目
```

#### 创建项目

```bash
ticktick-cn list "项目名称" --color "#FF5733"
```

## 中文命令对照

| 英文命令 | 中文别名 | 说明 |
|---------|---------|------|
| `tasks` | `任务`、`列表` | 查看任务 |
| `task` | `新建` | 创建任务 |
| `complete` | `完成`、`done` | 完成任务 |
| `abandon` | `放弃`、`cancel` | 放弃任务 |
| `lists` | `项目` | 查看项目 |
| `today` | `今日` | 今日任务 |
| `auth` | `认证` | 账号认证 |
| `help-cn` | `帮助` | 中文帮助 |

## 快捷别名

添加到 `~/.zshrc` 或 `~/.bashrc`：

```bash
alias tt='ticktick-cn'
alias 任务='tt'
alias 今日='tt today'
alias 新建任务='tt task'
alias 完成任务='tt complete'
alias 项目列表='tt lists'
```

## 故障排除

### "未登录" 错误

```bash
ticktick-cn auth --status
ticktick-cn auth --client-id YOUR_ID --client-secret YOUR_SECRET
```

### "找不到项目" 错误

```bash
# 先查看所有项目
ticktick-cn 项目

# 使用项目 ID
ticktick-cn 任务 "任务名" --list "项目ID"
```

## API 限制

- **请求频率：** 100 请求/分钟，300 请求/5分钟
- **单项目任务数：** 最多 500 个任务

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 PR！

---

**让任务管理更简单，让生活更有条理！** ✅
