---
title: "Newsletter #131"
date: 2026-09-09
tags: ["AI-Assisted", "Java", "Git", "Go", "AI Agents", "Performance", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #131。*

## [The Codename One JavaScript Port Is Now Free and Open Source](https://dev.to/codenameone/the-codename-one-javascript-port-is-now-free-and-open-source-2f84)

Codename One 刚把 JavaScript 移植版以带 Classpath 例外条款的 GPLv2 许可开源。这项功能过去只对企业套餐开放，现在所有套餐都能使用。你无须 Codename One 账号，只需一条 Maven 命令，就能用自带的 ParparVM 编译器在本机生成 Web 应用。ParparVM 也取代 TeaVM 成为默认编译器，云端构建亦然。需要对比时，仍可通过构建参数重新启用 TeaVM。架构上，应用的 Java 代码在后台 Web Worker 中运行，与浏览器交互的部分则在主线程上运行，避免 Java 代码意外依赖 DOM 或浏览器全局对象。

这次发布还给框架带来了多项改进。新的日历 API 统一访问设备日历、Google Calendar、Microsoft 365、CalDAV 和 `.ics` 文件，支持重复事件、增量同步、离线变更队列和冲突处理。蓝牙功能进入核心，涵盖 BLE、GATT、L2CAP、RFCOMM 和 Web Bluetooth。`EditField`、`RichTextArea` 和 `CodeEditor` 现在自己渲染和编辑文本，省去覆盖原生输入框的做法。`RichTextComponent` 无须 WebView 就能显示 HTML、Markdown、AsciiDoc 和 RTF。代理层支持 Jakarta Servlet、Node.js、PHP、AWS Lambda、Google Cloud Functions 和 Cloudflare Workers。ParparVM 新增紧凑字符串，将 ASCII 文本的内存占用减半。Android API 36 将从下周起成为默认版本。

## [Hacking in the `nameOf`](https://committing-crimes.com/articles/2026-08-04-java-nameof/)

Java 缺少 C# 那样的 `nameof` 表达式，无法直接把标识符名称取成字符串。检查参数时，这一缺口尤其明显。开发者得在 `"name must not be blank"` 之类的异常消息里写死参数名。如果重命名变量时忘了改字符串，消息就会出错，编译器也不会提示。文章尝试为 Java 自行实现 `nameOf` 函数，在运行时读取变量名，无须代码注入工具或注解处理器。

做法有三步。先用 `StackWalker` 找到调用 `nameOf` 的栈帧，获得类、方法名、方法描述符和字节码位置。接着把该类的 `.class` 文件读入内存，用 ClassFile API 解析为 `ClassModel`。最后模拟 JVM 操作数栈。每个栈槽放的是局部变量名或字段名等符号值，这些符号沿着加载、存储、字段访问和方法调用等指令传播。到达正确位置的 `nameOf` 调用时，就取出参数的符号名称。作者自己建议别用这套方法。出现新的 opcode 容易让它失效，它还依赖可选的调试信息，例如 `-parameters` 选项，换了编译器可能就会出问题，而且基本没经过测试。这个办法为一个小问题引入了过多复杂度，不过确实是理解字节码和 Java 新 API 的一个有趣例子。

## [Set It and Ship It: How I Let AI Agents Build My Java Services While I Sleep](https://dev.to/sshenvi/set-it-and-ship-it-how-i-let-ai-agents-build-my-java-services-while-i-sleep-1jhj)

Sudarshan Shenvi 认为，AI 智能体可以在连续数小时的会话中独立构建达到交付质量的 Java 服务，前提是工作经过严格把关。少了这些关卡，产出的东西可能听起来很可信，却派不上用场。他设了三道关。首先，要求必须能由机器评判，每一项都要给出明确行为或性能上限，便于判定通过与否。其次，由独立的审查智能体逐项检查全部结果，构建者不能给自己的成果放行。最后，基础设施要保持运行，在权限受限、环境隔离且设有支出上限的前提下，关闭运行中的交互式确认弹窗，让五小时的会话无须有人一直照看。

他举了一位工程师收到支付对账服务工单的例子。这位工程师没有写代码，先用十五行写出一份需求契约，明确 REST 端点、对账逻辑、JPA 实体、p95 延迟低于 500 ms、测试覆盖率达到 100%，以及安全约束。他在 9 点 10 分启动智能体后离开。审查环节发现延迟证据和包结构有问题，构建智能体自行修复。到 11 点 35 分，他拿到了一份 15 项全部通过的检查表，实测延迟为 410 ms。作者提醒，token 消耗可能难以预料地上涨，所以要设预算上限，从隔离环境里的独立分支做起，并始终保留人工审查。

## [Software abundance](https://nader.substack.com/p/software-abundance)

在 Cognition 工作、有约十四年经验的工程师 Nader Dabit 说，他曾担忧 AI 对编程职业的影响，如今却比以往任何时候都兴奋、乐观。他看到就业市场正在明显分化。主动采用 AI 工作方式、转到受 AI 带动而增长的领域的人，收入和机会更好。仍守着前端或后端等传统专长，或留在变化缓慢的大公司的人，则遇到困难，甚至被裁员。

文章的核心论点是杰文斯悖论。生产软件的能力提高后，需求不减反增。他参与的团队如今交付的拉取请求数量是以前的十到二十倍。云端智能体也让非专业人员能完成过去需要资深工程师才能做的工作。提速后，产品路线图变得更长，质量标准也提高了。作者认为，软件开发这个行业不会消失，而是正在转型。AI 自动化了工程师原本就不喜欢的许多重复工作，例如修复缺陷、升级依赖和迁移系统。人可以把精力用在判断、好奇心、理解背景和审美上，也有更多时间做那些当初吸引他们进入编程的创造性试验。

## [The development pipeline is a production system](https://sundry.jerryorr.com/2026/07/31/development-pipeline-is-a-production-system)

Jerry Orr 认为，软件开发流程本身就是一个生产系统，坏了就该像影响客户的事故那样紧急处理。代码编译不了，开发者就没法做事。QA 服务器宕机，测试人员就没法确认产品质量。对这些人来说，这就是生产事故。凡是阻碍从开发走到部署的组件，无论是工作管理系统、CI/CD 工具，还是出故障的测试套件，都应按严重事故对待。

作者用制造业作类比。工厂早有成熟流程来减少装配线停工时间，而软件团队常常轻视自己的内部基础设施。他建议找出开发流程中的所有关键组件，并为它们排定优先级，包括工作和变更管理平台、IDE 和构建系统等开发工具、软件包仓库和本地基础设施、CI/CD 工具、QA 环境和测试套件。团队应该把 IT 服务管理和制造业中常用的系统化事故管理方法用到开发基础设施上，因为开发流程一旦中断，软件就无法交到客户手里。

## [How LLMs Figure Out What You Mean - No Math Degree Required](https://zarar.dev/how-ai-figures-out-what-you-mean-no-math-required/)

文章用“Do lions roar?”贯穿全文，让没有数学背景的读者也能理解大语言模型怎样捕捉句子含义。第一步是把文字变成数字。文本被切成 token，每个 token 有一个数字编号。单个编号并不表达含义，数字 2 没有理由和数字 3“相似”。因此，每个 token 都转换为一个向量，即一串共同表达词义的数值。含义相近的词，向量也会相近。可以把向量想成箭头，相近的词指向相同方向，反义词指向相反方向，无关的词则彼此垂直。

模型用点积衡量相似度。文中把它比作两个人推一辆购物车。同向推时力量叠加，得分高。斜着推时效果下降，反向推则互相抵消，得分为负。原始得分只有和其他得分对比才有意义，因此模型用 softmax 把它们转成百分比。作者把每个词的注意力比成一美元，像切披萨一样按相关程度分给其他词。因此在例句里，“roar”把大部分注意力分给“lions”，很少分给“Do”。最初的向量完全随机，只有在海量文本上通过反向传播训练，才会逐步调到合适的位置。

## [Meet Alice. Alice is impatient.](https://brooker.co.za/blog/2026/06/19/waiting.html)

Marc Brooker 先说了两个服务运营者熟悉的情形。你测出的平均延迟是 100 ms，客户 Alice 却说她平均要等一秒。你报告平均恢复时间不到一分钟，客户 Alex 却觉得每次故障都持续约一小时。作者认为，两边都对。运营者按事件数统计，客户则在时间中经历这些事件。这就是巡检悖论。故障或慢响应持续越久，就越容易被更多客户碰到，或在更多次重试中遇到。因此，客户感受到的是按持续时间加权的分布。

从数学上看，如果运营者测得的平均值是 `E[X]`，客户经历的时间是 `E[X²] / (2E[X])`，也可以写成 `E[X] + Var(X)/E[X]` 的一半。两个视角之间的差距与方差除以均值的比值有关。方差越大，感知到的等待时间就会被推得越高。作者附上了工具和 Python 模拟代码。中位数为 30 分钟、p99 为 600 分钟时，客户感受到的恢复时间约为 6 小时，而测出的 MTTR 只有一小时。真实系统往往是重尾分布，删除异常值的测量会掩盖决定体验的尾部。短故障已经有不错的应对办法，长故障仍是全行业没有解决的问题，也是更值得投入的地方。

## [Harness Engineering Deep Dive: Where The Term Came From, And How To Actually Build One](https://lukasniessen.medium.com/harness-engineering-deep-dive-where-the-term-came-from-and-how-to-actually-build-one-a955bcdf5cce)

Lukas Niessen 从一个已成标准的公式讲起：智能体等于模型加运行框架（harness）。框架包括其余部分，如执行循环、工具、隔离环境、上下文组装、权限管理、测试、持久状态、执行轨迹、成本上限和审批关卡。模型是租来的，框架则完全归你掌控。智能体失败时，可以修改环境，让同类错误在结构上无法发生，省去等待更强模型的时间。这个术语在 2026 年初通过 Mitchell Hashimoto、Birgitta Böckeler 的文章和 OpenAI 的一份报告逐渐成形，被视为提示词工程和上下文工程之后的一步。封装层与运行框架的分界是闭环。模型输出变成系统实际执行的决定，模型再观察结果、作出下一步决定，此时运行框架要处理的问题就都出现了。

技术部分列出了朴素循环的七个问题。感知组件要提炼信号，避免把原始输出全塞进上下文。对话历史只是缓存，账本才是事实来源。智能体不能自行宣布完成。用工具模式收窄行动空间，避免把提示词写得越来越长。设置上限并检测停滞。按风险为工具设置不同的关卡。最后，把执行轨迹作为调试单位。作者认为，框架质量可以让 token 消耗量相差 10–50 倍。

## [How big is a Git commit?](https://ratfactor.com/cards/git-commit-size)

Git 的一次提交到底占多大空间？Dave Gauer 在多个场景下测量了 `.git` 目录的大小，用的是 `du -sb`。为了看清核心存储方式，测试仅使用松散对象，没有用 packfile。新初始化的仓库约占 64 KB。提交分布在 5 个目录中的 250 个小文件，还要增加约 47 KB。在一个文件里做一处小改动要增加 17 KB，而在只有一个文件的仓库里，类似的三字节改动只增加约 8.7 KB。

原因在于对象结构。例子中的文件放在子目录下，Git 创建四个对象：提交本身、列出文件所在目录全部文件的一棵树、文件内容，以及根目录树。这些对象都用 zlib 压缩。因此，即使改动极小，额外开销也以 KB 计，并随目录树的复杂度增加。对大文件而言，压缩效果很明显。约 580 KB 的二进制文件被存成 298 KB，16.4 MB 的源代码文件则只占 1.6 MB，约为原始大小的 10%。在这些大文件示例中，`.git` 的增量约为原始数据的 10–50%，比例取决于内容和测量方式。作者认为，Git 的存储很高效，尤其擅长处理文本。packfile 还能去除对象之间的重复内容，进一步节省空间。

## [How I Find Problems to Solve as a Staff Engineer](https://lalitm.com/post/find-problems-staff-engineer/)

Lalit Maganti 分享了自己担任 Staff 工程师时，如何找到值得解决的问题。他不会专门在日历上留出一段时间来“战略思考”，而是像海绵一样，在日常会议、聊天频道和邮件的嘈杂信息中听取大家遇到的问题，逐渐吸收。碰到与自己领域有关的情况，他会深挖实际问题，避免只接受表面需求。有时会坐在团队旁边观察他们如何工作，也会亲手排查，以区分真正的需求和对方提出的解法。他也刻意避免收到第一条请求就动手，因为最积极的团队未必代表组织的优先事项。同一个问题在多个团队独立出现，才是更强的信号。

散步帮助他发现积累下来的问题之间的联系。以 Perfetto 为例，两年里，各团队提出过固定轨道、自定义缩放级别和按需聚合等不同的界面需求，他最终意识到，真正需要的是界面的可扩展性。在承诺投入资源前，他先用一次性原型验证想法，再征求管理者和相关团队的意见。每解决一次真正的问题，他就能更早受邀参与讨论，无须包揽所有工作也能影响路线图。他指出，这种做法最适合自下而上、具有自主性的工作环境。

## [Golang Maps: How Swiss Tables Replaced the Old Bucket Design](https://blog.gaborkoos.com/posts/2026-07-24-Golang-Maps-How-Swiss-Tables-Replaced-the-Old-Bucket-Design/)

map 位于几乎所有 Go 程序的热点路径上，Go 1.24 将其内部实现改为 Swiss Table。旧实现用一个桶数组，每个桶最多有 8 对键值和元数据字节。桶满时，运行时会分配一个溢出桶并接到链上。这种做法很稳定，但遍历溢出链时要沿着指针跨越不连续的内存区域，造成缓存未命中。负载因子到约 81% 时，碰撞开销就会开始显著上升。

Swiss Table 将哈希值分为两部分，一部分决定位置，另一部分是存进元数据的短指纹。数据按每组 8 个槽位排列，包括控制字节、键槽和值槽。查询时先扫描控制字节，只对指纹匹配的槽位比较完整键，碰到空槽就停止。大部分槽位在这一步低成本的元数据筛查中就被排除了。扁平的探测路径能更好地利用缓存，负载因子也提高到约 87.5%。Go 用一个路由目录管理多个小表，扩容可以局部、渐进地进行，省去大表扩容时对全部数据重新哈希的过程，同时保留 `range` 的语义。文章给出的整体提升为 2–3%，某些大型 map 的测试则提升 30–35%，实际收益会因程序而异。代价是删除频繁的工作负载会留下墓碑标记，清理以前会拉长探测路径。

## [The new rules of context engineering for Claude 5 models](https://x.com/trq212/status/2080710971228918066)

给 Claude 发消息时，你的提示词只占它收到的上下文的一小部分。大部分来自系统提示词、技能、CLAUDE.md、记忆和其他来源，设计这些内容的工作叫上下文工程。文章中，一名 Anthropic 工程师表示，对 Claude Opus 5 和 Claude Fable 5 等模型，他们删掉了 Claude Code 系统提示词的 80% 以上，编程评估分数却没有下降。以前的约束太多。同一次请求里的系统提示词、技能和用户提示词可能冲突，例如一边说“适当时写文档”，一边又说“禁止添加注释”，模型不得不多做权衡，而新模型已经有能力自行判断。

文章对比了旧习惯和新做法。与其定死规则，不如让 Claude 自己判断，新的指令只说“按周围代码的风格编写”。与其给出会限制探索空间的工具使用示例，不如把工具的参数设计得更有表达力。与其把所有内容都堆在开头，不如分阶段提供：验证和代码审查被拆成独立技能，并按需加载部分工具。记忆现在自动保存，参考资料也可以是 HTML 产物或测试套件，而不只是简单的 markdown 文件。CLAUDE.md 应保持精简，把主要篇幅留给这个代码库中容易踩的坑，省去 Claude 自己就能看出来的内容。

## [The git history command deserves more attention](https://lalitm.com/post/git-history/)

在 Git 中并行做多项改动，往往要在分支间来回切换，还要做有风险的 rebase，因此许多人提到用 `jj`（Jujutsu）来替代。Lalit Maganti 认为，实验性命令 `git history` 同样能带来不少好处，无须改变整个流程，却鲜少被讨论。它在 Git 2.54（2026 年 4 月）加入 `reword` 和 `split`，在 Git 2.55（2026 年 6 月）加入 `fixup`。使用 `fixup` 时，先用 `git add` 暂存改动，再运行 `git history fixup <commit>` 将它们合入较早的提交。以该提交为祖先的本地分支也会随之变基，远超 `git rebase --update-refs` 的能力。`reword` 会打开编辑器修改旧提交的消息，再重建其后的提交栈与分支。`split` 则通过交互选择各个改动块，把一次提交拆成两次。

三条命令的共同点是原子性。它们会拒绝任何可能引起冲突的操作，仓库因此不会卡在破损的中间状态。这也是相对于 `jj` 的最大局限，后者把冲突当作一等对象，允许留待以后解决。此外，存在合并提交时，`fixup` 无法工作。Git 也还没有便于撤销操作的操作日志。Git 文档表示，关于冲突的限制将来可能取消。即便如此，这仍是很大一步，因为许多曾让人去找其他工具的好处，现在已经进入 Git 的标准发行版。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
