---
title: "Newsletter #94"
date: 2026-04-02
tags: ["AI-Assisted", "AI", "Java", "Go", "Performance", "Shell", "Developer Productivity"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #94。*

## [Inside the Claude Code source](https://gist.github.com/Haseeb-Qureshi/d0dc36844c19d26303ce09b42e7188c1)

2026 年 3 月底，Claude Code CLI 的源代码泄露后，Haseeb Qureshi 阅读了主要模块，并将其架构与 OpenAI 的 Codex 作了比较。第一个出人意料的发现是，终端界面其实是一个通过 Ink 库渲染的 React 应用，采用与 Web 应用相同的思路，而 Codex 的界面完全用 Rust 编写。一次请求的整个生命周期都在异步生成器（async generator）上运行。所有事件通过同一条流，CLI、SDK 和 IDE 桥接层都可以消费，区别只在显示方式上。为了应对长会话，Claude Code 采用四种分层的上下文压缩策略（proactive、reactive、snip 和 context collapse），而 Codex 只有两种。

系统提示词由约 15 个函数拼合而成，并通过一个边界标记分为两部分。静态部分约有 3,000 个 token 的指令，缓存由所有用户共享。动态部分包含各会话独有的上下文，例如 `CLAUDE.md` 或 MCP 指令。Anthropic 内部工程师收到的提示词与外部用户不同，例如两次工具调用之间最多使用 25 个词，或配有一个对抗性验证智能体。Bun 的编译期功能开关可以移除无效代码，也让人看到了尚未发布的功能，如 `VOICE_MODE` 和 `KAIROS`。作者的结论是，在约 50 万行 TypeScript 中，调用 API 的代码只有几百行。模型最容易更换，多年实战经验则积累在外围的运行框架（harness）里。

## ~~[AI Will Accelerate Your Tech Debt](https://securosis.com/ai/ai-will-accelerate-your-tech-debt/)~~

Chris Farris 认为，许多组织就像靠每月工资勉强维持生活的家庭。多年来，它们优先交付功能，欠下了稳健架构的账，只差一次大故障就可能破产。每次小故障也会耗掉本可用来偿还技术债务的时间。作者把此时投资 AI 比作减税政策，短期让人感觉好一点，也可能提高生产率，却会加剧结构性问题。当写代码的成本接近零，原本拦住考虑不周的新功能的经济门槛就会消失。原本已经超负荷的同一支团队，得面对更多代码、更大的攻击面和更复杂的系统。

安全方面，作者借 Rich Mogull 的“Core Collapse”设想指出，攻击者使用 AI 找到并利用漏洞的速度，将超过防守方打补丁的速度。组织连自己的环境都搞不清楚，就无法用 AI 保护自己。与 Mogull 看法不同，他认为削减技术债务无法外包。他提出“Technology Troika”，即财务/FinOps、安全和平台三支团队协作，在大规模引入 AI 之前先打好基础。要投资于身份管理、数据分类和依赖关系梳理等不太显眼的工作，也要接受有些系统应当直接退役，而不是重构。根基已经腐朽，多买 AI 工具也救不了。

## [How Slack Rebuilt Notifications 📣](https://slack.engineering/how-slack-rebuilt-notifications/)

Slack 的工程团队回顾了如何从头重建通知系统，减少用户被打扰的感觉。通知是用户寻求支持的三大原因之一。问题既在于数量，也在于架构本身：电脑和手机上有四种彼此冲突的设置模式，“接收什么通知”和“通过什么方式接收”捆绑在一起，设置无法跨设备同步，高级选项又散落各处。

团队将设置统一到一个模型中。每个频道只剩三个选项：“所有新消息”“仅提及”或“静音”，桌面和手机的推送通知则可以分别开关。难点在于迁移数百万用户。为了向后兼容并能安全回滚，团队保留了数据库中的旧值，在读取时重新解释。例如，旧设置中的“关闭”会被解释为“仅提及”，同时禁用推送通知。团队还取消了“保存”按钮，让改动立即生效，跨平台共享 React 组件，并重写了部分历史最久的 iOS 界面。结果是，用户与设置的交互量增至原来的 5 倍，上线几周后仍维持在这个水平。

## [Better, Faster, and (Even) More](https://randsinrepose.com/archives/better-faster-and-even-more/)

Rands 分享了与 Claude Code 一起工作 90 天后积累的工具和习惯。把一个“随手冒出来的点子”变成“能跑的东西”，成本从未这么低。所有东西都放在 `~/Projects/` 中，每个项目各有一个 Git 仓库，另有三个特殊仓库：`dotfiles` 存机器配置，通过符号链接放到相应位置，`credentials` 是存 API 密钥的私有仓库，`scripts` 存自制的命令行工具。每个项目都有两个文件：`CLAUDE.md` 是关于构建和部署的静态指南，`WORKLOG.md` 则记录每次会话调查了什么、改了什么、做了哪些决定，方便下次接回上下文。

一些小技巧也能减少日常操作中的阻碍。他让 Claude 通过 `pbcopy` 直接把结果放进剪贴板，把选定的屏幕区域截到剪贴板后粘贴给 Claude，省去用文字描述错误，还用一个脚本在三台机器间切换时核对 30 多项配置。作者也明确区分 Claude Code 的记忆、技能和 hooks，设置状态栏显示用量限制，并把终端标签页的标题设为项目名。在他看来，速度越快就越想继续提速，每少一点阻碍，也会多一点干劲。

## [Java Is Fast. Your Code Might Not Be.](https://jvogel.me/posts/2026/java-is-fast-your-code-might-not-be/)

Jonathan Vogel 为 DevNexus 的一场演讲做了一个 Java 订单处理应用。应用运行正确，测试也都通过。但在架构和 JDK 保持原样的情况下，修复八种常见反模式就让处理时间从 1,198 ms 降至 239 ms，吞吐量从每秒 85,000 个订单增至 419,000 个，堆内存从 1 GB 以上降至 139 MB。这些问题都能正常编译，容易混过代码审查，直到拿到性能剖析数据才会显现。

八种反模式包括在循环里用 `+` 拼字符串，造成 O(n²) 的复制开销，宜改用 `StringBuilder`。在循环内部用 Stream 遍历整个列表，是最大的热点，占 CPU 采样近 71%，可用 `merge()` 在一次遍历中累积结果。其他反模式包括在热点路径上用 `String.format()`，用 `Long` 代替 `long` 触发自动装箱，每一百万个元素产生约 16 MB 的堆垃圾，以及用异常控制流程。同步范围过大时，宜改用 `ConcurrentHashMap` 和 `LongAdder`。像 `ObjectMapper` 这样可复用的对象也不该反复创建。在 JDK 21–23 中，把 `synchronized` 与阻塞 I/O 一起使用会固定虚拟线程，可用 `ReentrantLock` 处理。这是系列第一篇，下一篇会具体分析性能剖析数据。

## [Go Naming Conventions: A Practical Guide](https://www.alexedwards.net/blog/go-naming-conventions)

Alex Edwards 系统总结了 Go 的命名方法，从标识符的三条硬性规则讲到社区惯例。标识符只能含 Unicode 字母、数字和下划线，开头不能是数字，也不能与关键字重名。Go 用 `camelCase` 命名未导出的标识符，用 `PascalCase` 命名导出的标识符，因为首字母的大小写决定了其他包能否访问它。`snake_case` 几乎不出现。缩略词的大小写应保持一致。`apiKey` 和 `APIKey` 都符合惯例，`ApiKey` 虽然合法，却不合惯例。同样，应该用 `userID`，避免写成 `userId`。

名称的长短要看使用的位置离声明有多远。短循环里的变量可以只有一个字母，用得越广，名称就越要说清含义。作者建议避免在名字中加入数据类型，避免与内置函数或 `json`、`log` 等标准库包重名，并默认使用未导出的标识符，确有需要时才导出。他援引《The Pragmatic Programmer》的观点，导出的东西越少，包内部就越容易重构。包名应简短、用小写、不加分隔符（用 `ordermanager`，避免写成 `order_manager`），也要避开 `vendor`、`testdata` 和 `internal` 等具有特殊含义的名称。

## [samber/cc-skills-golang: 🧑‍🎨 A collection of Golang agentic skills that works](https://github.com/samber/cc-skills-golang)

这是一套专门面向 Go 的技能，适用于 Claude Code、Codex、Cursor、Copilot、Gemini CLI 和 Antigravity 等 AI 编程助手。每项技能都是一组可复用的指令，仅在需要时加载，避免占满智能体的上下文。项目最初由 Claude Code 根据作者自己的 Go 代码提交创建，之后又经人工编辑、测试和重做。作者直言，完全由 AI 自行创建的技能没有用。

技能集覆盖代码风格、命名、数据结构、数据库、设计模式、文档、错误处理、可观测性、性能、性能测量、安全和测试等领域。技能被拆成可以互相引用的小单元。例如，与错误相关的日志规则放在 `golang-error-handling` 中，和 `golang-observability` 分开。每项技能都附有相对于未使用时的错误降幅数据，例如代码风格相关错误减少约 40%，文档相关错误减少 53%。可以通过 `skills` CLI 或 Claude Code 的插件市场安装，也可以手动复制到各工具用于发现技能的目录。

## [Small Programming Tricks](https://will-keleher.com/posts/small-programming-tricks-matter/)

Will Keleher 认为，工程师的生产率很大一部分来自积累“小知识”。这些技巧无须很深的基础，却能立刻加快日常工作。例如，用 `fzf` 配合 Ctrl+R 模糊搜索命令历史（需要更强功能时可以用 `atuin`），执行 `SELECT` 时省略 `FROM` 子句，在数据库中快速测试函数，用 `EXPLAIN ANALYZE` 优化查询，以及在正则表达式中用 `\b` 表示单词边界。Git 的“pickaxe”命令 `git log -S` 可以找出添加或删除某个字符串的提交，`git checkout -` 则会回到上次签出的分支或位置。它的参照点是上次签出的位置，而非上一个提交。

作者还提到 `Array.flatMap`、`Object.entries`、`Promise.withResolvers` 等现代 JavaScript 功能，建议用 `ripgrep` 取代 `grep`，还可以用 `**/*.md` 这样的 glob 取代许多 `find` 命令。在公司里，“调试这类问题该看哪个数据源”或“谁最熟悉这块”等小知识更有价值。作者在上一家公司每天在 Slack 分享一个技巧。这个节奏能帮到大家，又不会造成负担。他建议有经验的工程师也可以试一试。

## [Shell Tricks That Actually Make Life Easier (And Save Your Sanity)](https://blog.hofstede.it/shell-tricks-that-actually-make-life-easier-and-save-your-sanity/)

Christian Hofstede-Kuhn 汇总了许多开发者熟悉 `ls`、`cd` 和 `grep` 之后仍可能错过的终端快捷键和技巧。文章先介绍 Emacs 风格的命令行编辑快捷键，具体取决于 shell 和配置。Ctrl+W 删除一个词，Ctrl+U 和 Ctrl+K 分别剪切光标到行首和行尾的内容，Ctrl+Y 粘贴回来，Ctrl+A 和 Ctrl+E 则跳到行首和行尾。`cd -` 可以在两个目录间来回切换，`pushd` 和 `popd` 用于管理目录栈。`set -e` 和 `set -u` 有助于检测错误，但存在例外，仍需显式处理错误。`pushd` 和 `popd` 也不属于 POSIX sh。

第二部分面向 Bash 和 Zsh。用 Ctrl+R 搜索历史记录，写长命令时按 Ctrl+X 再按 Ctrl+E 打开编辑器。用花括号展开快速备份，例如 `cp file{,.bak}`，或同时创建多个目录，例如 `mkdir -p project/{src,tests,docs}`。进程替换的例子是 `diff <(sort file1) <(sort file2)`，还可以用 `disown` 让进程脱离 shell。作者建议一次只挑一个技巧，强迫自己用一周，再换下一个，这样就不必把所有技巧都背下来。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
