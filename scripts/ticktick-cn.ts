#!/usr/bin/env bun
/**
 * 滴答清单国内版 - TickTick CN
 * 针对中国用户优化的任务管理 CLI 工具
 */

import { Command } from "commander";
import {
  authenticate,
  authenticateManual,
  checkAuth,
  logout,
  setupCredentials,
} from "./auth";
import { tasksCommand } from "./commands/tasks";
import { taskCreateCommand, taskUpdateCommand } from "./commands/task";
import { completeCommand } from "./commands/complete";
import { abandonCommand } from "./commands/abandon";
import { batchAbandonCommand } from "./commands/batch-abandon";
import { listsCommand } from "./commands/lists";
import { listCreateCommand, listUpdateCommand } from "./commands/list";

const program = new Command();

program
  .name("ticktick-cn")
  .description("滴答清单国内版 - 针对中国用户优化的任务管理工具")
  .version("1.0.0");

// 认证命令
const authCmd = program
  .command("auth")
  .alias("认证")
  .description("TickTick 账号认证");

authCmd
  .option("--client-id <id>", "TickTick OAuth 客户端 ID")
  .option("--client-secret <secret>", "TickTick OAuth 客户端密钥")
  .option("--manual", "手动认证模式（适用于无浏览器环境）")
  .option("--logout", "退出登录，清除认证信息")
  .option("--status", "查看认证状态")
  .action(async (options) => {
    if (options.status) {
      const isAuthed = await checkAuth();
      if (isAuthed) {
        console.log("✓ 已登录 TickTick");
      } else {
        console.log("✗ 未登录。请运行 'ticktick-cn auth' 进行认证");
      }
      return;
    }

    if (options.logout) {
      await logout();
      return;
    }

    if (options.clientId && options.clientSecret) {
      await setupCredentials(options.clientId, options.clientSecret);
    }

    // 开始 OAuth 流程
    if (options.manual) {
      await authenticateManual();
    } else {
      await authenticate();
    }
  });

// 查看任务列表
program
  .command("tasks")
  .alias("任务")
  .alias("列表")
  .description("查看任务列表")
  .option("-l, --list <name>", "按项目名称或 ID 筛选")
  .option("-s, --status <status>", "按状态筛选: pending(待办) 或 completed(已完成)")
  .option("--json", "以 JSON 格式输出")
  .action(tasksCommand);

// 创建/更新任务
program
  .command("task <title>")
  .alias("add")
  .alias("新建")
  .description("创建或更新任务")
  .option("-l, --list <name>", "项目名称或 ID（创建任务时必填）")
  .option("-c, --content <description>", "任务描述/备注")
  .option("-p, --priority <level>", "优先级: none(无), low(低), medium(中), high(高)")
  .option("-d, --due <date>", "截止日期: today(今天), tomorrow(明天), 'in N days'(N天后), 或 YYYY-MM-DD")
  .option("-t, --tag <tags...>", "任务标签")
  .option("-u, --update", "更新已有任务（而非创建新任务）")
  .option("--json", "以 JSON 格式输出")
  .action(async (title, options) => {
    if (options.update) {
      await taskUpdateCommand(title, options);
    } else {
      if (!options.list) {
        console.error("❌ 错误: 创建任务时必须指定 --list (项目)");
        process.exit(1);
      }
      await taskCreateCommand(title, options);
    }
  });

// 完成任务
program
  .command("complete <task>")
  .alias("done")
  .alias("完成")
  .description("标记任务为已完成")
  .option("-l, --list <name>", "在指定项目中搜索")
  .option("--json", "以 JSON 格式输出")
  .action(completeCommand);

// 放弃任务
program
  .command("abandon <task>")
  .alias("cancel")
  .alias("放弃")
  .description("标记任务为不做/取消")
  .option("-l, --list <name>", "在指定项目中搜索")
  .option("--json", "以 JSON 格式输出")
  .action(abandonCommand);

// 批量放弃
program
  .command("batch-abandon <taskIds...>")
  .alias("批量放弃")
  .description("批量放弃多个任务（通过任务 ID）")
  .option("--json", "以 JSON 格式输出")
  .action(batchAbandonCommand);

// 查看项目列表
program
  .command("lists")
  .alias("projects")
  .alias("项目")
  .description("查看所有项目/清单")
  .option("--json", "以 JSON 格式输出")
  .action(listsCommand);

// 创建/更新项目
program
  .command("list <name>")
  .alias("project")
  .description("创建或更新项目")
  .option("-c, --color <hex>", "项目颜色（十六进制格式，如 #FF5733）")
  .option("-u, --update", "更新已有项目（而非创建新项目）")
  .option("-n, --name <newName>", "新名称（用于更新）")
  .option("--json", "以 JSON 格式输出")
  .action(async (name, options) => {
    if (options.update) {
      await listUpdateCommand(name, options);
    } else {
      await listCreateCommand(name, options);
    }
  });

// 今日任务快捷命令
program
  .command("today")
  .alias("今日")
  .description("查看今日任务")
  .option("--json", "以 JSON 格式输出")
  .action(async (options) => {
    console.log("📅 今日任务:\n");
    await tasksCommand({ ...options, due: "today" });
  });

// 快捷帮助
program
  .command("help-cn")
  .alias("帮助")
  .description("显示中文使用帮助")
  .action(() => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║               滴答清单国内版 - 使用帮助                  ║
╚══════════════════════════════════════════════════════════╝

📋 常用命令:

  查看任务:
    ticktick-cn tasks              查看所有任务
    ticktick-cn 任务               同上（中文别名）
    ticktick-cn today              查看今日任务
    ticktick-cn 今日               同上

  创建任务:
    ticktick-cn task "任务名" --list "项目名" --priority high
    ticktick-cn 新建 "任务名" -l "项目名" -p high

  完成任务:
    ticktick-cn complete "任务名"
    ticktick-cn 完成 "任务名"

  查看项目:
    ticktick-cn lists
    ticktick-cn 项目

  认证:
    ticktick-cn auth --status      查看登录状态
    ticktick-cn auth --logout      退出登录

📌 优先级设置:
  --priority high    高优先级 🔴
  --priority medium  中优先级 🟡
  --priority low     低优先级 🟢
  --priority none    无优先级 ⚪

📅 截止日期:
  --due today        今天
  --due tomorrow     明天
  --due "in 3 days"  3天后
  --due 2024-12-25   指定日期

🏷️ 标签:
  --tag 重要 --tag 紧急    添加多个标签

💡 示例:

  # 创建一个高优先级任务，今天完成
  ticktick-cn task "完成报告" --list "工作" --priority high --due today

  # 创建一个带标签的任务
  ticktick-cn 新建 "晨跑5公里" -l "健康" -p medium -t 运动 -t 日常

  # 完成购物清单中的某个任务
  ticktick-cn complete "买牛奶" --list "购物清单"

═══════════════════════════════════════════════════════════
    `);
  });

program.parse();
