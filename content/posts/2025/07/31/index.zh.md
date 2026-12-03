---
title: "Newsletter #41"
date: 2025-07-31
tags: ["AI-Assisted", "Performance", "Algorithms", "AI Coding", "Claude Code", "Vibe Coding", "SQL"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #41。*

## [The Fastest Way to Detect a Vowel in a String](https://austinhenley.com/blog/vowels.html)

Austin Henley 比较了 11 种在 Python 中检查字符串是否含有元音的方法，包括简单的 `for` 循环、串联 `or` 条件的 C 风格循环、嵌套循环、集合求交、配合 `any()` 的生成器表达式、递归、搭配 lambda 的 `filter`/`map`、正则表达式，甚至还试了一个“图个好玩”的方法，用质数给字符编码。实测结果颇出人意料。长度为 10 的短字符串上，简单循环最快。长度达到 100 后，正则表达式跃居首位，C 风格循环则明显变慢。这是因为正则表达式引擎用 C 编写，通过位图查找表匹配字符，无需逐条解释 Python 字节码。

文章更新后的结果更有意思。读者指出，字符串自带的 `find()` 得益于 CPython 优化过的搜索算法，比正则表达式更快。只需调换遍历顺序，遍历每个元音并检查它是否出现在输入字符串中，就能比正则表达式和 `find()` 都快。对于长字符串，这种做法的速度约是正则表达式的 16 倍。这里的性能差异主要来自 CPython 解释器，能把更多工作交给 C 层的代码会更快。实际工作中，应优先选择易读的写法，除非得处理数百万个字符串。

## [Writing Toy Software Is A Joy](https://blog.jsbarretto.com/post/software-is-joy)

Joshua Barretto 鼓励开发者从头动手做一些小型的“玩具软件”，更深入地理解事物如何运转，也找回编程的乐趣。Richard Feynman 有句话，“我无法创造的东西，我就无法理解。”作者以此为出发点，认为亲手做出熟悉工具的简化版，比只读理论更能帮助你掌握它的核心约束。主要原则是二八法则，用 20% 的精力做出 80% 的功能。只实现真正需要的部分，程序遇到边界情况出错也可以先放着，等到必须处理时再解决。这样，看似复杂的软件也会变得力所能及。

文章列出了 23 个点子，标注了难度（满分 10 分，范围是 3 到 8 分）、预计用时和参考资料。简单的有正则表达式引擎、CHIP-8 模拟器、哈希表和解释器。中等难度的有物理引擎、文本编辑器、体素引擎和轨道模拟。最难的是 x86 操作系统内核和类 C 语言的编译器。作者特别建议，这些项目别用大型语言模型（LLM），因为知识不该被“摆好盘端到面前”。随着软件开发越来越像商品生产，也越来越依赖 AI，真正有学习价值的是自己摸索和克服困难的过程。

## [Field Notes From Shipping Real Code With Claude](https://diwank.space/field-notes-from-shipping-real-code-with-claude)

Diwank 分享了使用 Claude 编写真正在生产环境运行的代码的经验。作者把与 AI 协作分成三种模式。“游乐场”模式适合周末项目或原型，Claude 能编写 80% 到 90% 的代码，限制很少。结对编程模式适合大约不到 5,000 行的项目。到了有真实用户的产品或 monorepo 规模，各项工作就得仔细协调。整个流程以 `CLAUDE.md` 为基础，它相当于代码库的“宪法”，记录架构决策的理由、编码规则、测试方法、仓库约定和禁忌事项。作者也会用 `AIDEV-NOTE:` 之类的“锚点注释”，力求简短、方便 grep，既能为 AI 指路，也能为人留下文档。

规则里不可动摇的一点是测试由人编写，因为测试体现了 AI 不掌握的业务要求和边界情况。作者举例说，一套 AI 生成的测试虽然通过了，却漏掉了一个内存泄漏问题。AI 也绝对不能改动测试文件、改变 API 契约、动数据库迁移、把秘密信息提交进仓库，或自行猜测业务逻辑。作者还建议用 git worktree 做 AI 实验，给 AI 辅助的 commit 加上 `[AI]` 标签，并在团队内公开说明 AI 的使用情况，从一开始就统一规则。良好的开发实践，决定了 AI 是放大能力还是造成混乱。

## [Why Generative AI Coding Tools and Agents Do Not Work For Me](https://blog.miguelgrinberg.com/post/why-generative-ai-coding-tools-and-agents-do-not-work-for-me)

Flask-SocketIO 等常用 Python 库的作者 Miguel Grinberg 解释了为什么生成代码的 AI 工具和智能体不适合他。主要原因是这些工具没能让他做得更快。放进生产环境的代码始终由他负责，所以无论是否使用 AI，在 commit 之前，他都得仔细阅读并理解每一行。审查 AI 编写的代码，与自己写花的时间一样多，有时还更久。原以为“省下”的时间，在这个必经的审查环节里就被抵消了。

Grinberg 也反驳了把 AI 比作实习生的说法。实习生会不断学习，逐渐能独立工作，而在他看来，AI 工具没有跨会话的记忆。每次新任务都要回到起点，像个失忆的实习生。他把学习新语言和新框架看成乐趣，也是在为职业生涯投资，而不是需要交给 AI 的障碍。开源社区的贡献虽然同样需要认真审查，却也带来了 AI 给不了的东西，人与人之间的真实互动、反馈和帮助项目进步的新想法。

## [AI coding assistants aren't really making devs feel more productive](https://leaddev.com/velocity/ai-coding-assistants-arent-really-making-devs-feel-more-productive)

LeadDev 记者 Chantal Kapani 分析了 Engineering Leadership Report 2025 的数据。这份报告于 3 月调查了 617 名技术管理者，询问他们观察到的生产力增幅。结果显示，AI 编程助手带来的提升低于预期。只有 6% 的受访者发现生产力显著提高，39% 观察到 1% 到 10% 的小幅改善。AI 主要用来生成代码（47%）、重构代码（45%）、编写文档（44%）、内部沟通（28%）和修复 bug（22%）。这和一些乐观的说法差距很大，例如 GitHub 称 88% 的用户觉得自己更高效，JPMorgan Chase 则报告效率提高了 10% 到 20%。这些来源的样本和测量方法有所不同。

文中引用的专家提出了几个可能的原因。AI 工具过于专注生成代码，忽略了流程中更深层的瓶颈。有些工具是因为上级热衷才推广的，缺少从一线验证效果的过程。真正的延迟出在测试运行时间和部署周期上，打字速度影响不大。而且推广工具时，往往没人征求开发者的意见。文章的结论是，先找准团队实际遇到的问题，再用 AI 去解决。

## [How to Vibe Code as a Senior Engineer](https://blog.alexmaccaw.com/how-to-vibe-code-as-a-senior-engineer)

Alex MacCaw 从资深工程师的角度分享了有效开展“vibe coding”的做法。把大部分编写代码的工作交给 AI 模型，由工程师用明确的提示词来引导，并把关架构。作者认为，前提是有 ai-monorepo-scaffold 这样的扎实项目脚手架，提供迁移、路由和 schema 的现成示例供 AI 效仿。在 `.cursor/rules` 中制定规则，提醒 AI 先做计划、保持类型安全并编写测试，让它像“一名做事整洁、负责任的初级工程师”。把所有相关文件（包括类型定义）放进上下文。使用 Cursor，几乎可以立即得到 lint 和类型检查的反馈。选择 Claude Opus 4 或 Gemini 2.5 Pro 等顶级模型，开启“thinking”模式，把质量放在 token 成本前面。

写提示词时，MacCaw 建议始终要求 AI 在写代码前提交计划供审查，对期望的结果和文件位置说得具体，提供示例，写清限制（例如“避免使用 `any`”），控制范围，卡住时则改用较长的对话式提示词。他还列举了 AI 的弱点。它不会自行判断需要什么上下文，常用 `any` 代替正确的 TypeScript 类型，没确认方向就开始写，做架构设计时也缺乏把握项目风格的眼光。MacCaw 说，这可能是 AI 补上剩余短板前，“由人主导编程的最后一幕”。

## [SQL Noir - Interactive SQL Game](https://www.sqlnoir.com/blog/games-to-learn-sql)

SQL Noir 的创作者 Hristo Bogoev 总结了五款可以通过互动体验学习 SQL 的游戏，让学习少些读教材的枯燥感。首推的就是 SQL Noir，一款用 SQL 查询破案的侦探游戏。它有六个难度递增的案件、贴近实际的数据库模式和即时反馈，也有免费内容和付费套餐。接着是 SQL Island，一款适合初学者的荒岛生存游戏，界面有些老旧。西北大学的 SQL Murder Mystery 只有一个案件，却很适合练习 JOIN。SQL Police Department（SQLPD）是付费平台，提供多个案件、引导式提示和质量不错的故事情节。

最后是 SQLZoo，这套互动练习已有二十多年的历史，免费提供从基础到窗口函数等高级主题的系统练习，没有故事情节。想以更有趣的方式练 SQL 的初级开发者，可以参考这份清单。初学者可以从 SQL Island 或 SQL Noir 开始，再用 SQLZoo 巩固基础。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
