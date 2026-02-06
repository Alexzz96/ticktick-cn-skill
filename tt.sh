#!/bin/bash
# 滴答清单国内版 - 快速启动脚本

cd ~/.openclaw/workspace/skills/ticktick-cn

# 检查参数
if [ $# -eq 0 ]; then
    echo "滴答清单国内版 (TickTick CN)"
    echo ""
    echo "用法: tt [命令] [选项]"
    echo ""
    echo "常用命令:"
    echo "  tt 今日          查看今日任务"
    echo "  tt 任务          查看所有任务"
    echo "  tt 新建 \"任务名\"  创建新任务"
    echo "  tt 完成 \"任务名\"  完成任务"
    echo "  tt 项目          查看项目列表"
    echo "  tt 帮助          显示详细帮助"
    echo ""
    echo "或运行: tt [命令] --help 查看具体命令帮助"
    exit 0
fi

# 执行命令
bun run scripts/ticktick-cn.ts "$@"
