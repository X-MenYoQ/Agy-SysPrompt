# 本地 Antigravity 一键安装指令

把下面引用框里的整段文字**完整复制**，直接发给你电脑上的 Antigravity（桌面 App 或 CLI 都可以），它会自动下载本仓库、安装成独立插件、跑自检，并帮你排查旧规则有没有冲突。

> 请帮我把 GitHub 仓库 `https://github.com/X-MenYQ/Agy-SysPrompt` 安装为我本地的全局 Antigravity 插件（插件名：`plain-comm-style`）。请按以下步骤执行，并在结束后用简洁、非技术的大白话向我汇报结果：
>
> 1. **检查 Node.js 环境**：运行 `node -v`，确认已安装 Node.js 18 或更高版本。如果没装或版本过低，请先停下来告诉我怎么安装，或者问我要不要先只装规则文件（不启用 `hooks.json`）。
> 2. **拉取仓库到临时目录**：把 `https://github.com/X-MenYoQ/Agy-SysPrompt` 克隆到一个临时文件夹（如果本地已经有旧克隆就先更新到最新），确认里面包含 `plugin.json`、`hooks.json`、`rules/communication-core.md`、`rules/interaction-style.md`、`rules/deliverables-and-visuals.md`、`rules/concise-substance.md`、`scripts/comm-reminder.mjs` 和 `README.md`。
> 3. **安装为全局插件**（不要改动我原来的 `AGENTS.md` 或 `hooks.json`）：
>    - 先检查命令行里有没有 `agy`。如果有，运行 `agy plugin validate --strict <临时目录>` 检查格式；通过后运行 `agy plugin install <临时目录>`（或直接安装 `https://github.com/X-MenYQ/Agy-SysPrompt`），再用 `agy plugin list` 确认 `plain-comm-style` 已启用。
>    - 如果没有安装 `agy` 命令行，就直接把 `plugin.json`、`hooks.json`、`README.md`、`rules/` 和 `scripts/` 复制到 `%USERPROFILE%\.gemini\config\plugins\plain-comm-style\`（非 Windows 系统则为 `~/.gemini/config/plugins/plain-comm-style/`）。不要把 `.git` 或 `INSTALL_PROMPT.md` 复制进去；如果目标文件夹里已有旧版本，先干净替换里面的这几个文件和目录。同时只读检查 `~/.gemini/config/config.json`，确认里面没有把 `plain-comm-style` 设成 `"enabled": false`（如果有，先告诉我再决定是否改）。
> 4. **对提醒脚本做一次自检**：用 `node` 向已安装目录下的 `scripts/comm-reminder.mjs` 传入两组测试输入：
>    - 模拟子代理调用（`conversationId` 和 `rootConversationId` 不同、`initialNumSteps` 设成 `100`），确认返回空的 `injectSteps: []`。
>    - 模拟主对话长流程（`conversationId` 和 `rootConversationId` 相同、`initialNumSteps` 设成 `28`，状态文件指向临时目录），确认返回包含 `[Plain Communication Reminder]` 的 `systemMessage`。
>    - 测完删掉临时测试目录和临时克隆目录。
> 5. **只读排查旧配置冲突**：查看我本机的 `%USERPROFILE%\.gemini\AGENTS.md`、`%USERPROFILE%\.gemini\GEMINI.md`、`%USERPROFILE%\.gemini\config\AGENTS.md`、`%USERPROFILE%\.gemini\config\rules\` 和 `%USERPROFILE%\.gemini\config\hooks.json`（如果存在）。**绝对不要擅自修改或删除我原有的任何文件**，只告诉我有没有会和这个插件打架的旧规则（比如强制输出文件名、代号、日志模板或重复的风格提示）。
> 6. **汇报结果**：用大白话告诉我三件事：插件是否安装成功并通过自检；有没有发现旧规则冲突；以及我去哪里能看到它（Antigravity App 左侧 `Plugins > Installed > Plain Communication Style`），顺便提醒我可以顺手确认 `Settings > Appearance > Conversation steps` 是不是 `Default`，以及要不要试试 `Settings > General > Interface Layout` 里的 `Knowledge Work` 模式。
