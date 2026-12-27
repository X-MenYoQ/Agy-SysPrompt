# Plain Communication Style（`plain-comm-style`）

这是一套打包成 **Antigravity 2.0 原生插件** 的沟通风格配置（方案 B），专门解决 AI 在多代理、长流程开发中输出一堆内部代号、文件名和日志腔，导致非技术用户完全看不懂的问题。

它直接保留了 `Piebald-AI/claude-code-system-prompts` 里经过验证的核心沟通原文，并针对 **单个对话常跑 20–40 个 PR** 的长会话做了防跑偏设计。

## 为什么选方案 B 而不是方案 A？

方案 A 只有静态规则，日常短对话够用，但一个对话跑几十个 PR 后，上下文会变很长、还会触发自动压缩。那时开头的静态规则容易被大量子代理日志稀释，AI 又会退回“R1/R2、NEEDS_FIX、task-id、本地路径”的老毛病。

方案 B 多加了一个极轻量的提醒脚本，只在长对话和压缩后把表达拉回“说人话”，同时自动跳过后台干活的子代理，不干扰它们写代码或查日志。

## 五层渐进式结构与上下文开销

| 层级 | 文件 | 作用 | 上下文开销 |
| :--- | :--- | :--- | :--- |
| 第 1 层：常驻核心 | `rules/communication-core.md`（`always_on`） | 原封不动保留 Claude Code 先说结论、正文不塞代码与数字、如实汇报等核心原文，加上非技术中文校准与屏蔽内部日志规则 | 约 1,500 tokens，远低于 Antigravity 20,000 tokens 规则预算 |
| 第 2 层：按需交互 | `rules/interaction-style.md`（`model_decision`） | 去 AI 客套话、一次只问一个带推荐选项的短问题、开放问题先聊利弊、克制纠错；只有相关场景才读全文 | 平时仅占一行简介（约 25 tokens） |
| 第 3 层：按需交付物与链接 | `rules/deliverables-and-visuals.md`（`model_decision`） | 增量引入 Claude Code 官方 `frontend-browser-verification`、`SendUserFile`、`link-finished-deliverables` 与 `publish-audience-facing-deliverables` 原文，要求审计报告、设计规范、分析文档与前端截图产出后立即以可点击 artifact 呈现，不静默归档到最后 | 平时仅占一行简介（约 30 tokens） |
| 第 4 层：按需精简保实质 | `rules/concise-substance.md`（`model_decision`） | 原封不动引入 Claude Code 官方 `concise-output-style` 原文，明确「砍过程废话、保实质结论」，绝不因追求简短而扣留报告要点、错误细节或用户要的解释 | 平时仅占一行简介（约 25 tokens） |
| 第 5 层：长会话防跑偏 | `hooks.json` + `scripts/comm-reminder.mjs` | 在 `PreInvocation` 事件运行：自动跳过所有子代理；前 24 步不打扰；之后每 35 步提醒一次；检测到上下文压缩后立刻补一次提醒，并同步提醒「产出报告、设计规范或截图时立即附可点击链接与摘要」 | 每次触发约 115 tokens |

插件打包的好处是**不覆盖你原有的 `AGENTS.md` 或 `hooks.json`**，在 Antigravity App 的 `Plugins > Installed` 里随时能一键开关或卸载。

## 安装方式

### 方式一：让本地 Antigravity 自动安装（最省事）

打开 [INSTALL_PROMPT.md](./INSTALL_PROMPT.md)，把里面的整段指令复制发给你的本地 Antigravity（Windows / macOS / Linux 通用）。它会检查 Node.js、安装插件、做自检，并只读排查你原有规则有没有冲突。

### 方式二：用 `agy` 命令行安装

```bash
agy plugin install https://github.com/X-MenYQ/Agy-SysPrompt
agy plugin list
```

如果是先克隆到本地调试，可以先校验再装：

```bash
agy plugin validate --strict .
agy plugin install .
```

### 方式三：手动复制到全局插件目录

如果你只装了 Antigravity 桌面 App、没有 `agy` 命令行，把 `plugin.json`、`hooks.json`、`README.md`、`rules/` 和 `scripts/` 复制到：

- Windows：`%USERPROFILE%\.gemini\config\plugins\plain-comm-style\`
- macOS / Linux：`~/.gemini/config/plugins/plain-comm-style/`

不要复制 `.git` 或 `INSTALL_PROMPT.md`。

## 验证、开关与调整频率

- **查看是否生效**：在 Antigravity App 左侧点 `Plugins > Installed`，确认 `Plain Communication Style` 处于启用状态。也可以在 `Settings > Appearance > Advanced Settings` 打开 `Context and quota indicator` 查看规则占用。
- **可选界面减噪**：把 `Settings > Appearance > Conversation steps` 设为 `Default`；平时只看结果不想看满屏代码 diff 时，可在 `Settings > General > Interface Layout` 切换 `Knowledge Work` 模式。
- **停用或卸载**：在 `Plugins > Installed` 里直接关掉开关或卸载；CLI 用户运行 `agy plugin disable plain-comm-style` 或 `agy plugin uninstall plain-comm-style`。
- **调整提醒频率**：修改 `scripts/comm-reminder.mjs` 顶部的两个数字即可：
  - `MIN_STEPS_BEFORE_FIRST_REMINDER`（默认 `24`）：主对话超过多少步后才开始第一次提醒。
  - `STEP_INTERVAL`（默认 `35`）：两次提醒之间最少隔多少步。

脚本要求 **Node.js 18+**，零第三方依赖，且采用 fail-open 设计——就算哪次异常也只会返回空结果，不会卡住对话。

## 致谢

本插件中的核心沟通规则原文节选并改编自 MIT 协议开源项目 [Piebald-AI/claude-code-system-prompts](https://github.com/Piebald-AI/claude-code-system-prompts)（Copyright © 2025 Piebald LLC）。
