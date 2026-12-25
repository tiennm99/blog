---
title: "Newsletter #156"
date: 2026-12-17
tags: ["AI-Assisted", "LLM", "Git", "Go", "Claude Code", "Security", "Algorithms"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #156。*

## [Aleph Alpha Kolibri: How the Sovereign German LLM Works](https://tej.as/blog/aleph-alpha-kolibri)

Kolibri 是 Aleph Alpha 面向德语和英语的开放权重大语言模型，于 2026 年 10 月 3 日以 Apache 2.0 许可证发布。模型采用混合专家（MoE）架构：50 层中的每一层都有 384 个专家和 1 个共享专家，路由器只为每个 token 选择 6 个专家。因此，在 781 亿个参数中，只有约 34.6 亿个参与处理每个 token，但整个模型仍须放在内存中，也就是约 78 GB 的 GPU 内存。它自有的分词器能很好地处理德语的长复合词：作者 Tejas Kumar 用德国宪法测试时，Kolibri 所需的 token 比 GPT-5 的分词器少 15%。此外，有 40 层只看前面紧邻的 512 个 token，以降低长上下文的开销。

收到德语问题时，模型还会用德语推理，并且经过训练，会在文档中没有答案时如实承认。根据 Aleph Alpha 自己的评测，Kolibri 的英语总分为 75.5，德语总分为 70.8，略高于 Qwen3.5 35B-A3B。相应地，模型记住的知识较少，多轮工具调用较弱，也不是编程智能体的最佳选择。在作者自己进行的德语长文写作测试中，Kolibri 在全部 136 次盲测对比中都输给了 Claude Sonnet 5.5。他认为，Kolibri 最适合需要在自有基础设施上对德语文档进行问答的政府机构、银行或制造商。

## [Git 3.0's upcoming SHA-256 default will be a costly mistake](https://blog.gitbutler.com/git-3-sha-256)

GitHub 和 GitButler 的联合创始人 Scott Chacon 认为，Git 3.0 将新仓库的默认哈希算法从 SHA-1 换成 SHA-256，代价高昂而收益甚微。SHA-1 被视为“已破解”，因为可以故意制造出两份哈希值相同的内容。不过，在这种碰撞攻击中，攻击者必须事先自己准备好无害文件和恶意文件，而无法为他人的任意文件伪造替身。现实中，夺取一个热门 npm 包的写入权限要便宜、容易得多。作者重提了 Linus Torvalds 在 2005 年的观点：真正的安全在于你所信任的分发来源。

与此同时，两种格式的仓库不能混用。用户在服务器上创建仓库时必须选对格式，否则 `git push` 会失败；子模块只能用于同类型的项目；转换旧项目会破坏所有签名以及包含旧哈希值的链接；许多从头重写的 Git 库也尚未完整支持。Chacon 建议保留 SHA-1 作为查找键，同时单独计算整个目录树的 SHA-256 哈希值，并在签名前写入 commit 或 tag 的头部。他的概念验证程序处理 35 GB、包含 210 万个文件的 Chromium 源码树用了 5 秒，处理 Linux 用了 257 毫秒。需要时可以加入新算法，而不必迁移整个生态系统。代价是，只有带有该哈希值并经过签名的对象才能被验证。

## [Are Harnesses Worth the Cost?](https://martinfowler.com/articles/are-harnesses-worth-the-cost.html)

Naresh Jain 检验了行为约束框架（harness）是否真的能让编程智能体更可靠。这套框架包括指引部分（OpenAPI、AsyncAPI 规范、示例、API 开发技能）和传感器部分（契约检查、API 测试、模拟服务），后者在智能体编写代码的过程中向其提供反馈。任务是构建一个 Java 服务，调用订单 API 并向 Kafka 发送事件。每种条件运行 10 次，应用必须通过全部 178 项独立测试。

使用 GPT-6 Sol 时，两种条件都达到 10/10，但框架消耗了约 10.5 倍的 token、近 3 倍的时间和约 7 倍的成本。相反，使用成本优化型模型 GPT-6 Luna 时，通过率从 3/10 提高到 10/10。尽管消耗更多 token，带框架的 Luna 每次运行只需约 0.273 美元，比不带框架的 Sol 的 0.406 美元便宜约 33%。失败的 Luna 运行并没有误解题意，而往往是遗漏了已写明的细节，例如创建产品超时时须返回 `202` 状态码并附上跟踪链接。作者建议，对结果不稳定的廉价模型持续运行传感器，而对顶级模型只需在最后设置一道独立的检查关卡。不过，实验目前仅限于一个需求说明非常详细的全新服务，成本也未包括构建和维护框架的投入。

## [How to fix a bug in a fix](https://projectzero.google/2026/10/emergency-patching.html)

Project Zero 总结了大型厂商如何以快于常规更新流程的速度处理紧急漏洞。一旦确定事件紧急，分级和编写补丁通常都很快；造成延迟的主要是测试和分发两个环节。测试不能省略，因为质量不佳的补丁可能损坏设备或导致用户数据丢失。而分发则受制于更新检查周期，以及用户不愿重启设备。

文章列出了四种方法。功能开关允许远程关闭某项功能，并可预先测试关闭后的状态，例如 Apple 在 2019 年曾临时关闭 FaceTime 群聊；但必须提前猜到需要关闭哪些功能。过滤使用可动态更新的规则集，拦截会触发漏洞的输入数据，例如 Android 的 Intent Firewall；这种方式更灵活，但可能降低性能，而且新规则仍需测试。替代更新渠道单独分发各个小组件，例如 Android 的 APEX；对于自行下载库的应用，如果没有严格验证来源，可能造成严重漏洞。最后，Linux 的 Livepatch 或 Windows 的 hotpatch 等热补丁直接在内存中替换函数，无需重启，但可处理的改动类型有限，也没有解决测试环节的问题。由于大语言模型正在加快漏洞的发现和利用，团队建议厂商立即梳理现有机制，并补上缺失的部分。

## [First look at Claude Code mods (spoiler: yes, use one now!)](https://www.ivokund.com/first-look-at-claude-code-mods-spoiler-yes-use-one-now/)

Ivo Kund 起初对 Claude Code 的 mod 持怀疑态度，因为这个工具本来就有 hook，但试用之后，他建议大家马上做一个 mod。他建议不必阅读手册，而是直接问 Claude：以目前的工作流程和工作类型，哪些 mod 会有用，然后让它自己构建。他的第一个 mod 会在大型工作流运行时，在终端窗口右侧打开一个面板。面板直观地展示多个智能体对计划的多轮评审、需要人工介入的节点以及完成状态，因此只需扫一眼就能看懂一个耗时两小时的工作流。第二个 mod 会把终端中出现的每个工单编号（例如 `#2443`）变成可点击的链接。

作者还已经有了一个轮换账户的 mod，并列出了 Claude 提议的后续想法：类似 Jira 的任务看板、部署状态指示灯、把 `agents.md` 中的规则转为确定性检查、更安全的生产数据查询工具，以及用于端到端测试的带锁队列。最后一个想法将让他能并行运行更多智能体，因为只有当它们真的需要同时运行占用大量内存的浏览器测试时才会加以限制。

## [Bootstrap 6 Alpha](https://blog.getbootstrap.com/2026/10/08/bootstrap-6-alpha/)

Mark Otto 发布了 Bootstrap 6 的首个 alpha 版本，这次大改旨在让这个自 2011 年以来安装量超过 17.5 亿次的界面工具包现代化。一项重大变化是改用 Sass 模块系统，即 `@use` 和 `@forward`。第 5 版中几乎所有 Sass 变量如今都成为 token 映射表中的 CSS 变量，因此可以在编译前或页面运行时定制外观；Sass 现在主要用于生成组件变体和工具类。响应式工具类也改为类似 Tailwind 的前缀形式，例如 `.d-md-none` 变为 `.md:d-none`。

新版本利用了许多浏览器原生功能：用 `@layer` 控制优先级，用 `light-dark()` 实现明暗模式，还有 `oklch()` 颜色、容器查询、用于对话框的 `<dialog>`，以及让 accordion 组件无需 JavaScript 的 `<details>`。相应地，浏览器最低要求为 Chrome 和 Edge 130、Firefox 132 以及 Safari 18，不为更旧的版本提供回退方案。JavaScript 部分只剩 ESM 形式，不再有全局变量 `window.bootstrap`；`<script>` 标签需要加上 `type="module"`，使用 `require()` 的项目则必须改用 `import`。源码已用 TypeScript 重写，并自带类型声明。项目还提供纯文本文档 `llms.txt` 和技能文件，让 AI 智能体遵循维护团队的正确指引。目前仍是 alpha 版本，因此在 beta 阶段之前仍可能有较大变化。Bootstrap 5 继续得到支持，5.4.0 版将在团队公布其生命周期终止日期之前发布。

## [Aho-Corasick](https://compiler.club/aho-corasick/)

Colin James 讲解了如何构建 Aho-Corasick 自动机，这是一种在输入字符串中同时查找多个子串的算法。其基础是前缀树（trie），开头相同的模式共用节点。巧妙之处在于后缀链接。当无法继续前进时，算法会跳到这样一个节点：它对应已匹配部分的最长后缀，而该后缀同时也是某个模式的前缀。例如有 `item` 和 `suits` 两个模式，扫描 `suitems` 时，自动机匹配到 `suit`，遇到 `e` 便转到 `it` 节点，然后继续并找到 `item`。

后缀链接通过广度优先遍历树来计算。根节点及其直接子节点指向根节点；对于其他节点，从父节点的后缀链接开始，寻找字符相同的边，并沿着链接继续查找，直到找到或到达根节点。此外，输出链接用于处理一个模式的末尾包含另一个模式的情况：匹配到 `spin` 时，自动机还必须报告 `pin` 和 `in`。可以直接在添加了链接的树上运行，但这样每次转移的开销并不固定，因为有时要沿多个链接查找。因此，最后再进行一次广度优先遍历，预先算出所有转移，形成确定性有限自动机：如果没有匹配的边，节点就直接采用其后缀节点的转移。由于许多转移只是回到根节点，作者建议用稀疏矩阵存储这张表。文章配有逐步图解、伪代码和交互式演示。

## [Dancing backwards with Go: why TDD is weird](https://bitfieldconsulting.com/posts/dancing-backwards)

John Arundel 把测试驱动开发（TDD）介绍为一种“倒着编程”的方式，并以编写 `IsSorted` 函数为例，该函数用于检查 Go 中的 slice 是否已排序。他没有先写函数，而是假装函数已经存在，然后编写测试，并用一句描述预期行为的话来命名。接着，他只写出能让程序通过编译的最少代码，并始终返回 `false`。此时测试失败反而是好消息：它证明测试确实能发现错误。由于返回固定值的函数仍可能通过某一个测试，因此已排序和未排序的情况都需要覆盖。

实现时，作者忘了更新变量 `prev`，测试立刻报错。他没有盯着代码找错误，而是继续设想更多测试用例：重复元素、首个元素为负数，以及在客户报告函数发生 panic 之后加入的空 slice。这些用例被汇总成表格测试，使用以名称为键的 map，并用 `t.Run` 创建子测试。每个错误都按同样的顺序处理：先写一个失败的测试，然后才修改函数。好处在文章结尾清楚地体现出来。一位同事建议用标准库的 `slices.IsSorted` 替换整个实现，而现有的测试立即确认这一改动是安全的。整个流程可归纳为三步：红（添加失败的测试）、绿（让它通过）和重构（整理、优化，然后重新运行测试）。

## [Adding Go's defer to the TypeScript Compiler](https://healeycodes.com/adding-defer-to-the-typescript-compiler)

Andrew Healey 尝试把 Go 的 `defer` 语句加入 TypeScript 编译器，最后得出结论：它或许不该存在。在 Go 中，`defer` 会把一次函数调用推迟到外层函数结束时执行，便于把清理代码放在获取资源的代码旁边。由于编译器本来就有许多语法树变换步骤，作者只需让解析器识别新语句，添加检查（必须位于函数体内、不能用于 generator、操作数必须是函数调用），再编写转换为 JavaScript 的步骤。

包含 `defer` 的函数会得到一个小型栈。执行到该语句时，程序会立即记录被调用的函数、接收者和参数，与 Go 的语义一致，然后把一个闭包压入栈中。函数结束时，`finally` 块按后进先出的顺序执行这些闭包；在异步函数中，则依次等待每个调用。即使前面的调用出错，所有被推迟的调用仍会执行，原始错误会被保留，多个错误则汇总到 `AggregateError` 中。正是错误处理让作者改变了想法。在 Go 中，普通错误是值，因此 `defer` 非常自然；而 JavaScript 的异常是控制流，这就必须为错误合并、优先级和异步执行制定规则。他认为，ECMAScript 的显式资源管理提案从另一个方向解决了同一问题：`using` 声明会在对象离开作用域时自动清理，尽管仍须为一个用不到的变量命名。

## [nanolathe-gg/nanolathe: Total Annihilation engine reimplementation in Go.](https://github.com/nanolathe-gg/nanolathe)

Nanolathe 是一个用 Go 编写的开源引擎，面向 2.5D 即时战略游戏，目前专注于以净室方法重现 Total Annihilation：用独立表述的算法描述原版游戏的行为，不把反编译结果放入仓库。玩家可以使用自己已安装的游戏文件，在 Windows、Mac 和 Linux 上游玩战役、与电脑对战、生存模式和在线对战，也可以直接在浏览器中试玩三个任务。单人和多人游戏已大体完整，但项目仍处于 beta 阶段，因此还存在错误和不兼容之处。

设计上值得注意的一点是把游戏规则与画面呈现分离。规则集有三种：Modern（默认）包含移动和建造方面的改进；Strict 3.1 重现零售版，连已记录的缺陷也包括在内；Community 3.9 则遵循社区补丁。玩家可以将它们与支持缩放、光照和水面效果的新 GPU 渲染器搭配，或选择由 CPU 以 30 FPS 渲染的经典画面。引擎还支持 ProTA、Escalation 和 TA Zero 等一些 mod。要自行编译，需要 Go 1.27.1 或更高版本；得益于 Ebitengine 2.10，桌面版不需要单独的 C 或 C++ 编译器。仓库还公开了架构文档，以及对游戏行为和文件格式的研究，其中明确区分已确认的内容、推断和未知部分。原创代码采用 MIT 许可证，而 Total Annihilation 的资源仍归各自的所有者所有。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --
