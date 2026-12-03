---
title: "Newsletter #98"
date: 2026-04-18
tags: ["AI-Assisted", "Newsletter", "AI Coding Agents", "Go", "Git", "Software Engineering", "Design Systems"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #98。*

## [Impeccable: Design fluency for AI harnesses](https://impeccable.style/)

Impeccable 是一套工具，帮助 Claude Code、Cursor、Gemini CLI、Codex CLI 和 GitHub Copilot 等 AI 编程助手做出设计质量更高的界面。它解决的是个很实际的问题：大多数开发者没有足够的设计词汇来准确描述自己想要什么，而 AI 模型用同一批样例训练，做出来的界面往往大同小异，常带有紫色渐变、到处使用 Inter 字体、卡片套卡片等熟悉的“AI 痕迹”。Impeccable 将设计知识直接带入 AI 编写代码的过程，填补这块空白。

工具集的核心是 `impeccable` 技能，涵盖 7 个方面的设计基础，AI 每次处理界面工作时都会加载。它还提供 18 条专门命令，如 `/polish`、`/audit`、`/typeset` 和 `/overdrive`，让你能用共同的术语更准确地控制输出。一套名称明确的反模式库则帮助 AI 识别并避免重犯旧错。Visual Mode 可通过 Chrome 扩展或 `npx impeccable live` 命令运行，在运行中的网页上执行 25 项确定性检查来发现设计问题，无须调用 LLM。工具兼容 Cursor、Claude Code、Gemini CLI、Codex CLI、VS Code Copilot、Antigravity、Kiro 和 OpenCode 等平台。经常请 AI 构建界面的人可以一试。

## [getdesign.md — DESIGN.md collection for AI coding agents](https://getdesign.md/)

getdesign.md 是由 VoltAgent 维护的开放资料库，收集了分析 SpaceX、IBM、Lamborghini 等知名品牌网站设计系统的 DESIGN.md 文件。用法很简单，挑一份 DESIGN.md 放进项目，再让 Claude Code、Cursor 或 Copilot 等 AI 编程智能体参照它，按相应的风格构建界面。这样，每个新页面都能沿用同一套视觉语言，避开 AI 经常生成的通用布局。

这篇文章收入 Newsletter 时，资料库已有 68 个文件，还在不断增加。每个文件都会描述配色、字体、间距、特色组件，以及为什么做出这些选择。这样，即使你不懂设计，AI 也有足够的上下文生成风格一致、兼顾美感的界面代码。源代码公开在 GitHub 的 VoltAgent/awesome-design-md 仓库，社区可以通过 Request 页面提议加入新品牌。需要快速制作风格鲜明的原型时，可以用它省去从头构建设计系统的工夫。

## [Which Java Construct Should You Use? Let Change Drivers Decide](https://dev.to/yannick555/which-java-construct-should-you-use-let-change-drivers-decide-3159)

Yannick Loth 提出，可以通过分析来选择 Java 语言构造，避免只凭习惯。做法是查看“变更驱动因素”（change driver），也就是某些东西一旦改变，就会迫使系统中的某个元素随之改变。用这个视角（作者称为 IVP lens），可以分清本质耦合（essential coupling，来自问题本身）和偶然耦合（accidental coupling，由语言构造额外施加）。要问的始终是：这个构造是否迫使我们引入超出实际需要的耦合？

非静态内部类持有对外部对象的隐式引用，因此只有确实需要访问外部对象的状态时才值得用。如果需要状态或多个方法，但用不到外部对象，静态嵌套类更合适。lambda 和方法引用只捕获函数体引用到的内容。Record 可以替代可变的数据类。这类可变类会让每一个写入点成为每一个读取点的变更驱动因素，不过 record 的 final 字段也只提供浅层不可变性。如果变体集合是封闭的，密封接口配合穷尽式模式匹配，可以明确定义变体范围。`Optional` 和 `Result` 类型将 `null` 或受检异常等隐形的变更驱动因素变成显式类型。即使中间的调用者不处理受检异常，也必须声明它。作者认为，Java 从第 8 版到第 25 版的主要新增特性都沿着同一个方向发展：缩小语言强制引入的耦合与实际所需耦合之间的差距。

## [The Git Commands I Run Before Reading Any Code](https://piechowski.io/post/git-commands-before-reading-code/)

接手新代码库时，Ally Piechowski 会先打开终端，运行几条 Git 命令，再去读代码。提交历史能帮助诊断项目，看看是谁构建了它、问题集中在哪里，以及团队对于部署有没有信心，还是在小心绕开“雷区”。文章介绍了五组命令，在读第一行代码之前，几分钟内就能对项目的健康状况有个概念。

第一组列出过去一年变动最多的 20 个文件。一个文件频繁改动却没人愿意负责，是最明显的麻烦信号。第二组按提交次数给贡献者排名。如果一个人贡献了至少 60% 的提交，项目的巴士因子就很低。如果这个人已经离开，就更值得担忧。第三组筛出含故障相关关键词的提交。改动频繁、又多次出现在修复提交里的文件，是风险最高的代码。第四组按月统计提交量，观察曲线形状。它反映的不只是代码状况，还有团队状况。最后，回滚和紧急修复的频率，能看出团队是否信任部署流程。作者也提醒了两项局限：压缩合并（squash merge）会让作者统计失真，而查找故障的结果很大程度上取决于提交消息写得好不好。

## [Chess in Pure SQL](https://www.dbpro.app/blog/chess-in-pure-sql)

文章通过一个有趣的实验，说明 SQL 的表达能力比我们通常以为的更强。只用 SELECT、UPDATE、DELETE 和 INSERT，就能做出可玩的国际象棋棋盘，无须 JavaScript 或框架。8×8 棋盘用一张简单的表表示，包含 rank、file 和 piece 三列，初始有 32 行，对应 32 枚棋子各自的起始位置。

关键是用透视（条件聚合）把数据行转成网格。按 rank 做 GROUP BY，再在 MAX() 里用 CASE 取出各 file 上的棋子，结合 CTE 生成全部 64 格，并用 COALESCE 显示空格。移动棋子只需更新表，吃子则先删除被吃掉的棋子。作者还用一连串 SQL 语句重现了 Paul Morphy 在 1858 年下的著名“歌剧院对局”（Opera Game），最后以一招漂亮的将死收尾。这种透视方法适用于日历、座位图或热力图等任何网格可视化，也是深入理解聚合查询的有趣练习。

## [Git’s Magic Files](https://nesbitt.io/2026/02/05/git-magic-files.html)

Andrew Nesbitt 汇总了放入仓库后，Git 及其周边生态会自动识别的特殊配置文件。每个文件都是一种约定，让 Git 和相关工具可以按仓库调整行为，无须更改全局配置。为 Git 仓库开发工具时，了解这些约定尤为重要。

清单包括 `.gitignore`（忽略模式，支持通配符，并按多个位置依次查找规则）、`.gitattributes`（clean/smudge 过滤器、换行符规范化、自定义 diff/merge 驱动，以及覆盖 GitHub Linguist 的语言识别结果）、`.lfsconfig`（随仓库提供的 Git LFS 配置）和 `.gitmodules`（保存子模块配置，每个子模块由父仓库记录的提交固定）。接下来，`.mailmap` 让 `git shortlog` 和 `git blame` 将同一人用不同邮箱或不同姓名写法提交的改动归到一起。`.git-blame-ignore-revs` 让 `git blame` 跳过大规模重新格式化代码的提交。`.gitmessage` 可作为提交消息模板，通过 `git config commit.template` 启用。文章也介绍了 GitHub、GitLab、Bitbucket、Forgejo、Gitea 和 SourceHut 各自用于 CI/CD 和模板的专用目录，以及 `.editorconfig` 和 `.ruby-version` 等更广泛的约定。使用时应分清自动识别的文件和要显式配置的文件，例如提交模板和 blame 忽略列表。

## [Adding Correctness Conditions to Code Changes](https://jessitron.com/2026/04/06/adding-correctness-conditions-to-code-changes/)

Jessitron 讲了编程智能体时代一个常见的情形：项目的第一个 PR 增加了一个运行脚本，README 却完全没提。作者想用自动化让之后所有 PR 都避开这个问题，省去逐个发表评论，并提出一个明确的正确性条件：每个 PR 都要更新所有相关文档。可以修改 AGENTS.md 中给智能体的指令，也可以增加一个审查智能体负责检查。问题在于哪件事该先做。

作者认为，只改指令很容易，也似乎马上有效，却无法保证结果。等智能体忘了更新文档，我们可能也发现不了。先加入验证步骤，就能检查所有 PR，拒绝遗漏文档的 PR，迫使智能体补齐。之后修改指令只是为了减少反馈轮数。这像是在系统层面实践测试先行，也比单元测试更接近属性测试，因为我们明确了一条系统应持续满足的属性：每次功能变更后，文档都要更新。这样，审查 PR 也变成了审查整个系统，要考虑如何修改智能体的上下文和反馈，才能让下一次的结果有所不同。作者称之为新的“童子军法则”。除了让代码库比原来更整洁，还要让整个开发系统变得更强。

## [The impact of AI on software engineers in 2026: key trends. Part 1](https://newsletter.pragmaticengineer.com/p/the-impact-of-ai-on-software-engineers-2026)

Gergely Orosz（Pragmatic Engineer）汇总了软件工程师和技术负责人提交的 900 多份问卷，了解 AI 工具在 2026 年造成的影响。报告没有逐一比较各个工具，而是着眼于总体影响，共有三个突出主题：AI 成本不断上涨，许多工程师触及用量上限，以及不同工程师群体受到的影响并不均衡。

成本方面，约 15% 的受访者表示担忧。许多公司为每位工程师购买 Claude Code、Cursor 或 Codex 的“max”套餐，每月花费 100–200 美元，有些地方的预算则只有约 20 美元，与 GitHub Copilot 相当。企业还在试验，许多人认为目前的支出难以持续。欧洲公司要求明确证明价值，美国公司则愿意先投入，再衡量成效。一种省钱的做法是用 Opus 做计划，再用 Sonnet 或 Composer 执行。到达用量上限时，开发者通常会换工具、换用其他 API 密钥，或升级套餐。报告把用户分为三类。Builder 重视质量和架构，擅长用 AI 处理枯燥但需要经验的工作，如重构、系统迁移或提高测试覆盖率。Shipper 关注产品成果，这类人最兴奋，因为功能上线快了很多。Coaster 则把分内工作做完，但对质量关注较少。总体而言，AI 放大了原有倾向和习惯。

## [Flat Error Codes Are Not Enough](https://home.expurple.me/posts/flat-error-codes-are-not-enough/)

Dmitrii Aleksandrov 反驳了一种观点，即每个库只需要一个错误类型，由给用户看的消息和供机器处理的扁平 ErrorCode 枚举组成。作者同意，这对很少需要复杂错误恢复的应用代码来说够用。但侧重 I/O 的高级库需要保留更多细节，让调用方能有针对性地恢复。

例子来自一个真实的 Rust 代码库。ORM `sea_orm` 构建在驱动 `sqlx` 之上。`sea_orm::DbErr` 中嵌套一个 `sqlx::Error`，里面还有 `sqlx::DatabaseError`，包含来自数据库管理系统的原始信息，例如所违反的约束类型（唯一性、外键或检查约束）和约束名称。应用根据这些结构化信息，在数据无效时生成易懂的消息。如果 `sea_orm` 不嵌套并公开 `sqlx` 的错误，就只能重新实现整套功能或将其舍弃，两种结果都很可惜。即使错误码齐全，光知道“违反了 CHECK 约束”也不够，还得知道约束名。否则应用只能从消息字符串反向解析，可靠性较差。因此，复杂的 I/O 库需要带结构化数据的嵌套错误。

## [Who will be the senior engineers of 2035?](https://theengineeringmanager.substack.com/p/who-will-be-the-senior-engineers)

James Stanier 问，2035 年的资深工程师会从哪里来？传统成长路径依靠低风险的任务、结对编程、导师指导，以及从错误中学习。但疫情后的裁员和招聘放缓，加上 AI 开始承担原本很适合初级工程师练手的小任务和故障修复，导致培养资深工程师的过程同时在多个环节受阻。实战经验是一次次犯错和修正留下的“伤疤”，问答式使用 AI 无法取代它。

作者勾勒出三种情景。第一种是人才危机。缺口不会立即显现，要到 2035 年某个关键系统凌晨 3 点宕机、已经没人足够了解它并能处理时，才会爆发。第二种是两极分化。一边是协调 AI 快速交付功能、基础却不扎实的人，另一边是少数理解深入、用人成本越来越高的工程师，中间层逐渐消失。第三种更乐观，也有历史依据。BASIC、JavaScript 或云计算等每一层新抽象，都曾被视为初级开发者的末日，结果却创造了新的入行途径。哪种结局会发生，取决于我们今天决定招谁、指导谁，以及给谁安全犯错的机会。

## [Repository pattern in Go service](https://pawelgrzybek.com/repository-pattern-in-go-service/)

Pawel Grzybek 介绍了如何在 Go 服务中使用领域驱动设计的仓储模式（Repository pattern）。开头的场景很常见。项目从一个 `main.go` 文件起步，渐渐膨胀为一团交叉依赖，职责混在一起，测试也变得困难。使用仓储模式，可以从一开始就把存储放在领域层定义的接口背后，将 Postgres、SQLite 或 DynamoDB 的具体适配器放在别处，让依赖只朝一个方向走。

实际示例按领域组织项目，没有按 `models/` 或 `services/` 等文件类型归类，更符合 Go 的包设计理念。每个领域由模型、服务、仓储和通信层组成。模型定义结构体、校验和领域特有的错误。服务包含业务逻辑，只通过接口认识仓储，无须知道底层数据库。仓储实现接口并直接与数据库交互。通信层可以在 HTTP、gRPC 或 WebSocket 之间调整，无须修改业务逻辑。最大的好处是，可以借助依赖注入独立测试服务。更换数据库时，除了替换适配器，仍要考虑事务、查询和数据语义上的差异。

## [Go Bitwise Flags and Bitmasks: Configuration Pattern Guide](https://iampavel.dev/blog/go-bitwise-flags-config)

Asaduzzaman Pavel 分享了一个很实际的时刻。他正要往配置结构体中加入第八个布尔变量，意识到该换成位掩码了。每个标志都是 2 的幂，恰好占一位，可以用 OR 组合、用 AND 检查、用 AND NOT 清除、用 XOR 翻转。每次检查通常只需一条 CPU 指令，无须分支或分配内存。

不过，作者明确表示，简单配置或 CRUD API 用布尔字段的结构体更易读。位掩码更适合表示文件访问权限（读、写、执行）、每次请求都要检查的 gRPC 或 HTTP 中间件选项、查询构建器的 distinct 或 for_update 等标志，或者封装采用这种约定的 C 库和系统调用。文章介绍了怎样用 `iota` 配合位移（`1 << iota`）简洁地声明标志，也提醒读者，Go 的类型系统无法阻止赋入无效值或混用不同类别的标志。因此，应把位操作封装进 `Has()` 之类的方法或结构体。最后，作者介绍了如何自行实现 JSON 编组和解组，让存储紧凑、配置仍然好读。

## [The Best Library Might Do Less](https://martiansoftware.com/articles/the-best-library-might-do-less)

作者提出了一个与主流看法相反的观点。写库时很容易犯“泛化错误”（generalization bug），也就是试图解决所有可能的情况，反而让库越来越庞大、复杂、价值更低。警示信号包括反复问“如果开发者想要……怎么办”，然后开始加入 Manager、Service 等形式化的层、大量外部依赖、包含各种数据类型的 API，要求按特定顺序调用函数，甚至不得不写太多文档。

简单的库容易理解、容易信任、容易描述、容易维护，尤其容易替换。最后一点往往比我们以为的更有价值。有些库确实必须覆盖所有情况，上述建议对此并不适用。其余情况下，作者建议问自己三个问题：用户最基本、最常见的需求是什么，最常见的使用顺序是什么，哪些棘手又要紧的错误必须正确处理？每一项先满足约 80%，是个合理的起点。文章最后引用了一个同事的问题，帮已有四十年编程经验的作者省去一大堆麻烦：“要不我们……就不做这件事呢？”这不是偷懒，而是对问题有清楚的理解。有时，最好的库知道何时把路让给用户。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
