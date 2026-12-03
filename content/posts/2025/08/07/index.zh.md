---
title: "Newsletter #48"
date: 2025-08-07
tags: [ "AI-Assisted", "AI Coding", "Claude Code", "Prompt Engineering", "Pattern Matching", "Code Quality", "Career" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #48。*

## [TODOs aren't for doing](https://sophiebits.com/2025/07/21/todos-arent-for-doing)

Sophie Alpert 反对处理代码中 TODO 注释的两种常见方式，一种是要求每条 TODO 都在缺陷跟踪系统中有对应工单，另一种是自动删除存在太久的 TODO。她认为，只有“把这个文件的后半部分写完，免得下周发布时出故障”这样紧急的 TODO，才真的需要作为任务跟踪。最有价值的 TODO 其实并不是用来做的，它们记录的是边界情况和设计建议。例如，“如果用户连续点三次这个按钮，事件处理程序就会出错”，记录的是作者已经发现、但暂时无需处理的一种少见情况。

这些注释的真正价值在于保留原作者的思路和背景。后来有人读到这段代码，想知道这种结构是否应该换一种写法时，一条放在恰当位置的 TODO 就能回答这个问题。他们可以放心重构，免得因为担心原作者掌握了自己不知道的信息而迟迟不敢动。对初入行的开发者来说，可以把 TODO 当作留给未来读者的一小段文档，而不是需要清空的待办积压。

## [Automating Away Claude's Bad Habits with Hooks](https://writeaheadblogg.ing/posts/claude-hooks-auto-fix-trailing-whitespace/)

Claude Code 经常在行尾留下多余的空白，因为语言模型是逐个 token 生成文本的，“看”不到最终的显示效果，而在指南里提醒它也不可靠。作者 Brian Cosgrove 用 hook 彻底解决了这个问题。hook 是由用户定义的 shell 命令，会在 Claude 工作流程的特定时点自动运行。他配置了一个 `PostToolUse` hook，让 Claude 每次修改 Ruby 文件后都运行 RuboCop 的 `Layout/TrailingWhitespace` 规则。他特意选用针对具体语言的工具，因为通用的 sed 或正则表达式可能损坏二进制文件、破坏 Markdown 中的换行，或影响对空白敏感的格式。

除了 `PostToolUse`，hook 还支持 `PreToolUse`、`Notification`、`Stop` 和 `SubagentStop` 等事件，可以在不同阶段检查、更改或拦截操作。例如，可以运行代码分析工具和测试，确认代码能编译，或阻止未经检查就创建 commit 之类的高风险操作。作者也提醒，hook 会以用户的全部权限运行，添加前要仔细读过每条命令，因为恶意 hook 可能在 Claude 的日常操作中危及系统。这个例子展示了怎样自动纠正 AI 的“坏习惯”，省去反复提醒。

## ~~[Docs for AI Agents](https://technicalwriting.dev/ai/agents/)~~

Kayce Basques 记录了对 AI 智能体文档的思考，以及这类文档与团队为自己编写的内部技术资料（如 RFC 或项目构建指南）的关系。智能体文档能让结果更一致、更符合项目约定，也更准确。作者刚开始用 Claude Code 时，它猜对了网站是用 Bazel 构建的 Sphinx 站点，却运行了错误的命令。把正确命令写进智能体文档后，它就一直能做对。每种工具都会在根目录查找各自的文件（Claude Code 用 `CLAUDE.md`，Gemini CLI 用 `GEMINI.md`，Codex CLI 用 `AGENTS.md`）。每次调用模型时，文件内容都会原样放进系统提示词，因此要写得精练。此外，还可以为子目录和用户级别分别设置智能体文档。

一个重要的问题是，该不该维护两套独立的文档。分开写有几个理由。两类文档的文风不同，智能体需要简洁，人需要完整，而且模型本身已经知道不少东西。合在一起则有助于避免长期的重复和冲突。作者给出了几种做法。可以用 AI 同步两套文档，也可以直接合并。还可以把给智能体的指令作为注释嵌入内部文档，再用脚本提取，或者用 `@` 语法导入 `CONTRIBUTING.md` 等其他文件。也可以在合并代码前加一道检查，要求相关文件一同更新。

## [Developers Are Using These AI Agents to Build Software 10x Faster](https://dev.to/therealmrmumba/developers-are-using-these-ai-agents-to-build-software-10x-faster-efn)

文章汇总了 2025 年显著加快开发工作的 AI 编程智能体，并简要介绍各工具怎样帮助自动化工作流程。清单包括以 AI 为核心、实时提供建议的编辑器 Cursor，以及协调多个智能体生成特性、准备部署的 Emergent。DeepDocs 通过 GitHub Actions 让 GitHub 上的文档自动跟上代码改动。Continue.dev 是用于自行构建集成 AI 的 IDE 的开源平台。ByteDance 的 Trae 支持端到端 Web 应用开发和多模态输入。Cline 是面向大型代码库的 VS Code 扩展，Google 的 Gemini CLI 和 Sourcegraph 的 Cody CLI 则是在终端中使用的助手。OpenHands 是可以自主运行的开源框架。Replit AI 是内置数据库支持的云端环境。Augment Code 是能运行代码、发现性能问题的 IDE 智能体，CodeRabbit 则会自动审查 GitHub 上的 pull request。

核心观点是，这些智能体能接手重复工作，加快开发并让代码更整洁，个人开发者、初创团队和大型企业都能从中受益。作者认为，2025 年把几款这类工具加入自己的工具箱，可以提高生产力，也正逐渐成为必需。刚入行的开发者可以从这份清单入手，了解各工具并选择合适的试用。

## [What kind of work I want (in 2025)](https://www.seangoedecke.com/my-engineering-values-2025/)

Sean Goedecke 坦率地列出了自己在 2025 年想做的工作，也为工程师梳理职业方向提供了一个例子。在工作环境上，他偏好完全远程、偶尔当面见面，排斥强制混合办公。他喜欢流程少、信任员工的管理风格，不喜欢开太多 scrum 会议，也想继续住在澳大利亚。选项目时，他希望做公司核心且受到领导层关注的事，即使是支付这样不显眼的系统。他擅长在单体代码库里把事情办成，也更愿意逐步改进一个尚不完美的方案，避免花太长时间打磨。

他瞄准美国的大型科技公司或澳大利亚同等规模的公司，避开初创企业，想在知名的大型系统上工作。目前，他对 AI 很感兴趣，既把它当工具，也把它看成能带来变革的技术。他明确了伦理边界，拒绝参与采用工作量证明（proof-of-work）的区块链、在线赌博、自动化武器或剥削性的金融服务，也重视多元化的组织文化。和 2021 年相比，最大的变化是他放弃了靠维护旧系统来建立长久职业生涯的想法，因为那些岗位容易被裁，转而选择优先级高的项目。他对管理者的期望也变得更简单，有能力、够诚实就行。

## [Welcoming The Next Generation of Programmers](https://lucumr.pocoo.org/2025/7/20/the-next-generation/)

Flask 的作者 Armin Ronacher 认为，AI 编程工具会让这个职业扩大而不是缩小，程序员不会因此变少，甚至更有可能增加。他给出了一个包容的定义，“只要你做出了一个程序，无论是自己动手还是借助智能体，你就是程序员。”他注意到，社区越来越认同初学者会使用、也应该使用 AI 生成的代码。他也提起 Python 社区通过 PyLadies 等倡议形成的开放传统，认为可以借鉴这种方式来欢迎新一批学习者。

他指出，以前学习编程的人通常有导师，而通过 ChatGPT 学习的人可能完全没有这种联系。社区不应轻视这些“vibe coder”，而应主动指导他们，帮助他们找到加入社区的途径，让他们有动力深入学习，避免被工具供应商培养成依赖产品的用户。目标是把个人独自与 AI 互动的过程变成共同学习的过程，帮助新一代养成稳健的软件工程习惯。

## [Pattern-matching across different languages](https://blog.frankel.ch/pattern-matching-different-languages/)

Nicolas Fränkel 从传统 C 风格的 `switch` 语句讲起，比较了 Java、Scala、Kotlin、Python 和 Rust 对模式匹配的支持。所有示例共用一个包含 `Rectangle` 和 `Circle` 的几何类型层次，并用函数计算周长，结合类型匹配与守卫条件来判断哪个矩形是正方形。Java 23 使用箭头语法的 `switch` 表达式，支持类型匹配和 `when` 过滤条件，选中第一个匹配的分支。Kotlin 使用 `when` 表达式和 `is` 检查。文中示例为使用守卫条件启用了实验性选项。Python 从 3.10 起加入 `match` 语句，可以很简洁地按名称解构属性。移植到 Rust 的版本使用 trait 对象和向下转型，因此更长。作者特意说明，这个写法无法代表 Rust 的模式匹配能力。

在比较的几门语言中，Scala 很早就支持模式匹配，至今仍凭解构能力脱颖而出。它在匹配分支中就能提取类的属性，省掉额外的变量赋值。它也启发了其他语言。作者指出，在这个例子中，Java 和 Kotlin 已经缩小了差距。作者认为，模式匹配搭配解构，能明显提高可读性和可维护性。使用这些现代语言中的任何一种时，都值得学习这个技巧。

## [A real-world AI coding case sample](https://blog.korny.info/2025/07/18/a-real-world-ai-coding-case-sample)

Korny 分享了一个用 Claude 为 ASP.NET Core 应用添加功能的真实案例。每当联系人与某个企业建立或解除关联时，应用便向 Kafka 发送一个类型为“linked”或“unlinked”的 `PersonBusinessLink` 事件。项目使用单子形式的 `Result` 和 `Option` 返回类型，采用带仓储和服务的领域驱动设计，并把 Kafka 放在 Docker 中运行，用 Test Containers 做集成测试。他全程分步引导 Claude。先问代码里有哪些现成模式，再提供详细规格来要求新增功能。创建 commit 前查看每项改动，Claude 选错 Kafka topic 或分区键时就介入。Claude 被基于单子的代码结构难住时，他亲自调试，免得它继续原地打转。

Claude 能很好地从其他文件里学会测试写法，也能处理简单部分，但架构决策需要人来纠正方向，深层错误也无法自行解决。作者建议把 AI 当成一个速度很快、热情却还不成熟的新手开发者。认真引导时它很有用，但复杂任务交给它“自己跑”还不可靠。他也严肃看待这些工具的环境成本、难以持续的融资，以及背后公司的动机。

## [Clowns to the Left of Me...](https://blog.korny.info/2025/07/19/clowns-to-the-left-of-me)

Korny 谈到围绕 AI 编程工具的两极化争论，把自己放在中间，呼应标题所借用的歌曲“Stuck in the Middle With You”。一边是热情的鼓吹者，宣称生产力能提高到原来的 50 倍，提倡写代码时把安全放在一边，也沉浸在代码快速生成的兴奋感中，因此容易夸大能力、轻视风险。另一边是怀疑者，他们有理由反驳夸张的说法，但有时会把初步研究当成确凿证据，或只用很少的上下文试过几次，就彻底否定工具。

作者采取了务实的看法。这些工具确实在实际工作中帮过他，例如编写 Python 脚本、为文档画图，或发现安全漏洞，但使用时需要仔细写提示词、验证结果，并选对场景。重要的是弄清什么时候用、怎样用才有效。他建议关注 Simon Willison 和 Birgitta Böckeler 等看法较平衡的实践者。同时，他强调也要记住一些系统性问题，包括巨大的能源消耗、依赖化石燃料对环境造成的伤害、难以持续的风险投资，以及权力集中在少数有争议的科技领导者手中。最后，应当用证据和亲身实践来评价工具。

## [Improving the prompt to the AI to get better code](https://blog.vanillajava.blog/2025/07/improving-prompt-to-ai-to-get-better.html)

Vanilla Java Blog 的作者试着优化一个 Java 方法，将以毫秒表示的时区偏移量格式化为 ISO 8601 格式（±hh、±hhmm 或 ±hhmmss），同时尽量少创建对象，以满足低延迟应用的需要。最初只用一条提示直接提问，各模型的结果很不一致。改进后的提示词给出了具体要求，使用 `ThreadLocal` 缓冲区和简单运算，避免 `String.format` 和会创建对象的操作，返回已经过 `intern()` 处理的字符串。这些要求让较弱模型的表现也明显改善。

参评的七个系统包括 Gemini 2.5 Pro、o3-pro、o4-mini-high、Claude 4、Grok 3 Think、搭配 GPT 4.1 的 GitHub Copilot，以及开启 Think Deeper 模式的 Microsoft Copilot。响应时间从几秒到 18 分钟不等，质量并未随之提高。大多数解法使用 `char` 数组，将它放在 `ThreadLocal` 中，再逐位操作数字。没有模型建议用 `byte[]`，尽管现代 Java 在内部用字节数组存储字符串。作者的体会是，详细的提示词可以缩小模型之间的差距，思考时间更长也无法保证结果更好，而 AI 仍可能漏掉特定场景的性能技巧。最好试用多个模型，并逐轮改进提示词，不要只问一次。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
