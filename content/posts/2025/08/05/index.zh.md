---
title: "Newsletter #46"
date: 2025-08-05
tags: [ "AI-Assisted", "Survey", "Tech Stack", "AI Tools", "Distributed Systems", "TDD", "OOP" ]
categories: [ "Newsletter" ]
---

*~~这期回归 Claude Code 啦 :D（这才是真爱，只有舍不得花 token 时才换别的智能体）。~~ 欢迎阅读 Newsletter #46。*

## [The Pragmatic Engineer 2025 Survey: What's in your tech stack?](https://newsletter.pragmaticengineer.com/p/the-pragmatic-engineer-2025-survey)

Gergely Orosz 公布了 The Pragmatic Engineer 2025 年技术调查的第一部分结果，依据是近 3,000 份有效答卷。“典型受访者”是一位有 6 到 10 年经验的资深软件工程师，从事后端开发，所在公司的规模不一。多达 85% 的参与者提到了至少一种 AI 工具。GitHub Copilot 排在第一，每两人就有一人使用。Cursor 直到 2023 年才推出，也没在营销上花过钱，却已排在第二。Claude 大幅缩小了与 ChatGPT 的差距。调查结束时，Claude Code 正式发布才几天，就已经有不少人提到它。

在这批受访读者中，TypeScript 是被提及最多的语言。Python 也很突出，Swift 在 iOS 开发中压倒了 Objective-C。Ruby on Rails 和 Elixir 受到的喜爱远高于其普及程度，每种语言得到的好评都不少于差评。JIRA 最不受欢迎，收到的差评比接下来四款工具加起来还多，主要因为它慢而繁琐。Linear 常被提到作为替代选择。Git 几乎已成为版本控制的默认选项，但 GitLab 和 Bitbucket 仍有相当多用户，而 GitHub Actions 在 CI/CD 方面领先。在基础设施方面，AWS 排在首位，其次是 Azure 和 Google Cloud。Vercel 则是“三巨头”之外最突出的供应商。调查显示，开发者在 AI 等快速变化的领域并不怕尝试新工具。

## [Algorithms for making interesting organic simulations](https://bleuje.com/physarum-explanation/)

文章介绍了如何做出具有生物形态的模拟，主要用于艺术创作。起点是 Jeff Jones 在 2010 年提出的 Physarum 算法。许多智能体（agent）在二维平面上移动，各有自己的位置与方向。每一轮，每个智能体都会“看”前方三个点（正前方、偏左、偏右），转向痕迹最强的方向，往前移动一段，再在一张名为 trail map 的图像上留下痕迹。随后，对图像做轻微模糊，再乘以衰减系数，让系统保持稳定。仅用感知距离、感知角度、转向角度和步长这四个参数，就能产生多种行为。

最有意思的部分来自 Sage Jenson 的作品 *36 Points*。各个参数可以随智能体所在位置的痕迹强度变化，再加上采样偏移，参数总数便增加到约 14 到 20 个，产生出乎意料的多样行为。作者分享了自己基于 openFrameworks 的实现 physarum-36p，用 GPU 上的计算着色器（compute shader）运行。四个着色器分别负责重置计数器、移动粒子、留下痕迹和扩散，处理数百万个粒子时仍然流畅。这是一个直观的例子，说明几条简单规则就能产生复杂行为。

## [AI coding tools are shifting to a surprising place: The terminal](https://techcrunch.com/2025/07/15/ai-coding-tools-are-shifting-to-a-surprising-place-the-terminal/)

据 TechCrunch 报道，AI 编程工具正从代码编辑器转向终端。自 2 月以来，Anthropic、DeepMind 和 OpenAI 先后推出了各自的命令行工具 Claude Code、Gemini CLI 和 Codex CLI。这些工具很快成了各家公司最受欢迎的产品之一。Terminal-Bench 基准测试的共同作者 Mike Merrill 预测，未来 LLM 与计算机之间 95% 的交互都会通过终端式界面进行。相较之下，基于编辑器的工具已经出现增长放缓的迹象。Windsurf 经历一系列收购后被拆散。METR 对经验丰富的开源开发者所做的一项研究则显示，他们使用 Cursor Pro 时以为自己快了约 20%，实际却慢了约 19%。

区别在于工作范围。用 SWE-Bench 衡量的早期工具，主要修复 GitHub issue 所描述的代码错误。终端工具关注整个程序运行环境，也处理设置 Git 服务器、编译 Linux 内核、排查脚本为何跑不起来等 DevOps 任务。按照报道当时引用的排行榜，Warp 只解决了一半多一点的题目，说明仍有不少工作要做。即便如此，Warp 的创始人认为，初始化项目、处理依赖和让项目运行起来等事情，如今几乎可以完全交给 AI。

## [Distributed Systems Reliability Glossary](https://antithesis.com/resources/reliability_glossary/)

Jepsen 和 Antithesis 共同编写了一份分布式系统可靠性术语表，面向各个职业阶段的开发者。编写者称，这是第一份把原本分散在多个领域的概念集中起来的资料。文档介绍了基础概念、一致性模型（系统被允许做什么）、可用性模型、异常现象、故障类型（从数据丢失、时钟偏差到拜占庭故障）及测试技术，还附有延伸阅读清单。每个条目都有直观的定义，并附上权威学术来源链接，方便进一步了解。

这份资料的可贵之处在于务实。作者强调，它是供查阅的，并不要求从头读到尾。每次编写集成测试，你就已经在测试一个分布式系统了。测试部分解释了分布式系统为什么难处理，即系统各部分本身并发运行，也经常遇到局部故障。文档据此介绍了并发测试、故障注入（fault injection）、确定性模拟测试、基于属性的测试（property-based testing），以及缩减触发故障的输入（shrinking）等技术。在处理数据库或多节点系统时，可以把它留作参考。

## [Test-Driven Development (TDD) with dbt](https://xebia.com/blog/test-driven-development-tdd-with-dbt/)

Xebia 的 Dumky de Wilde 讨论了如何把测试驱动开发（TDD）用于 dbt，这是一款在分析工程中广泛使用的数据转换工具。与其先写模型再指望数据正确，不如先定义什么是“好数据”，再写测试、看它失败，然后编写刚好能让测试通过的 SQL。作者区分了几类检查。在一个或多个列上逐行检查（如 `not_null`、`unique`），对整个模型做汇总测试，对模型做单元测试（dbt 1.8 起支持，使用模拟数据代替真实数据），对宏做单元测试，以及使用模型契约（model contract）。契约可以在构建时检查输出结构。模型结构有误就无法构建。各类约束究竟能被数据库强制执行到什么程度，则取决于具体平台和 adapter。

文章举例说明，可以先给尚不存在的模型写一个限制行数的测试，让你在写任何 SQL 之前就回答业务问题，例如“为什么必须在 1 到 99 行之间？”在实践中，作者建议在本地开发和 CI/CD 中始终运行单元测试和契约检查，有选择地运行数据测试，并在生产环境中跳过单元测试。可以用 tag 给测试分组，为边界情况创建小型测试数据（fixture），并记录每项测试为什么存在。核心是把思路从“先构建，后测试”转变为“先定义什么算成功，再动手构建”。

## [Rethinking OOP](https://max.xz.ax/blog/rethinking-oop/)

作者以 AP Computer Science A 课程中的一个例子开头。“类是创建对象的蓝图，对象是类的实例”，初学者听了几乎得不到什么有用信息。作者认为，太早教授面向对象编程（OOP）又不解释原因，会让学生机械地套用模式，顾不上想眼前的问题是否真的需要它。文章受到 Matthias Felleisen 教授的“design recipe”和 Ethan McCue 的现代 Java 教法启发，建议从最简单的内容开始，等学习者碰到现有工具的局限时，再引入新特性。

具体来说，学习者可以用 JDK 25 的紧凑源文件（或 JShell）直接编写按顺序执行的语句，无需 `public static void main`。当他们不得不为多个变量反复复制同一段素数检查代码时，自然会意识到需要方法。等零散变量多到难以管理时，也就能理解把数据组织成类的价值。作者承认，这样会让学生一开始写出“难看”的代码，但正是亲身经历那些重复、笨拙的写法，才能体会设计选择的意义。文章的结论很值得思考，最佳实践不必从书本上死记硬背，随着程序复杂度逐步增加，它们自然会变得直观。

## ~~[How I Write Code That I Don't Hate Reading a Week Later](https://dev.to/resource_bunk_1077cab07da/how-i-write-code-that-i-dont-hate-reading-a-week-later-303b)~~

~~这篇文章实用地介绍了如何编写易读的代码。这项技能很重要，却常被开发者忽略。作者分享的核心理念是，“写代码时，想象你要在凌晨 2 点睡意正浓、截止时间又近在眼前时调试它。”~~

~~主要原则包括给变量和函数起含义清楚的名字（比如用 `parsed_user_profile_data` 代替单个字母 `d`），用注释解释“为什么”而不是“是什么”，优先保证可读性，而不是追求代码的“聪明”。与其为了炫技写一行复杂的代码，可以把它拆成几行容易读懂的代码。~~

~~最有价值的一点是让函数小而专注。每个函数只负责一件明确的事，并用 `handleLoginFormSubmission()` 这样能说明用途的名字。代码一旦变得混乱，就停下来重构，别继续堆复杂度。作者也介绍了辅助工具，包括 Prettier、用于 Python 的 Black，甚至可以帮忙重构代码的 ChatGPT。这些简单而实用的建议，适用于想让代码更易维护的开发者。~~

## [7 Habits That Quietly Made Me A 10x Developer (No, Not ChatGPT)](https://dev.to/abubakersiddique771/7-habits-that-quietly-made-me-a-10x-developer-no-not-chatgpt-13c4)

文章认为，成为“10 倍开发者”靠的是长期保持的小习惯，无需天赋、每天工作 20 小时或求助于 AI 助手。第一个习惯是写代码来生成代码。用脚本、生成器和脚手架工具自动生成项目骨架、CRUD 端点、测试框架或 GitHub Actions 工作流，避免重复解决同一个问题。第二个是为“未来的自己”做设计，写清楚 commit message，用一看就懂的函数名，合理组织目录，并在开始构建前先写 README.md。第三个是在修复 bug 前写一份简短的“调试日志”，记下问题、假设和计划，因为动笔会迫使自己把问题想清楚。

其余习惯包括给自己做小工具（例如重命名截图的 CLI 或代码片段生成器），每次安排 90 分钟专注工作，期间不用 Slack 或社交媒体，学习别人如何组织工作流程，别停留在复制代码。每个周五，还可以问自己三个问题，什么做得好，什么拖慢了进度，接下来要自动化或改进什么？作者认为，“10 倍”效率来自许多小改进日积月累。

*Claude Code 真的是我的最爱 :D 处理得快，摘要也简洁，还越来越好了。太棒了！*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
