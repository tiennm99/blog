---
title: "Newsletter #147"
date: 2026-12-08
tags: ["AI-Assisted", "Java", "Performance", "Security", "AI Agents", "AI Coding", "Engineering Culture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #147。*

## [SourceHut account takeover via build logs (XSS in ansi2html.py) | CVE-2026-92973](https://blog.arusekk.pl/posts/srht-account-takeover/)

在搭建自己的 SourceHut 服务器时，Arusekk 打开 builds.sr.ht 构建日志页面的源代码，发现同一行 CSS 重复了很多次。顺着这个细节，作者找到了 `ansi2html`，一个把 ANSI 控制码转换成 HTML 的 Python 库，并从中发现了一个严重漏洞。处理 OSC 8 超链接时，这个库不做检查就把地址直接放进 `href` 属性。攻击者可以插入引号来添加 `autofocus` 和 `onfocus`，让 JavaScript 在页面打开时自动运行，也可以使用 `javascript:` 形式的地址。要利用这个漏洞，只需让恶意字符串出现在日志里，例如向启用了 CI 的公开邮件列表发送一个补丁，甚至不需要账号。

日志页面本身就包含 CSRF 令牌和重新提交构建的表单，因此恶意代码可以用查看者的名义创建新任务，并接触到其部署密钥。这样一来，漏洞可以像蠕虫一样自我传播。作者于 2026 年 8 月 1 日向 SourceHut 报告，三天后，SourceHut 通过清理 `ansi2html` 的输出缓解了问题。上游库直到 9 月 2 日才有修复版本 1.9.4，那是作者和一位维护者一起恢复发布工作之后的事。受影响的版本是 `ansi2html` 1.7.0 至 1.9.4 之前，以及 builds.sr.ht 0.40.0 至 0.105.1 之前。主服务带着这个漏洞运行了约 4.5 年，而漏洞是在引入该库之后的某次更新中才出现的。文章建议通过收紧 Content-Security-Policy 和清理输出来进一步防御。

## [Native is now the future of mobile at Shopify (2026)](https://shopify.engineering/back-to-native)

2020 年，Shopify 决定全力投入 React Native，以免每个功能都要开发两遍；直到 2025 年 1 月，公司仍表示会继续投入。如今公司重新回到 Swift 和 Kotlin，原因不是 React Native 失败了，而是一个核心假设发生了变化。原型表明，AI 智能体可以参照 iOS 版本编写 Android 功能，反过来也可以，同时大幅降低让两个版本保持一致的成本。维护两个平台的成本依然存在，但已不再是决定性因素，而原生应用的优势没有变：更贴近操作系统，依赖层更少。

Shopify 选择从头重写，而不是逐步迁移。Shop 应用从原型到上架应用商店只用了 12 周，拥有 300 多个界面的 Shopify 应用正在迁移中。让 AI 一次性完成全部工作只会产生难以维护的代码，因此团队开发了 Helix，把每个界面拆成多个小检查点，每个检查点都必须通过测试、界面比对、两轮对抗式代码评审和人工批准。新架构还把业务逻辑与界面彻底分离，让智能体通过命令行运行，在几毫秒内得到反馈，而不必花几分钟等待模拟器。至于开源库，React Native Skia 会获得赞助到 2026 年底，并将改用新名称；FlashList 的严重问题仍会得到修复；Restyle 则在 2026 年之后停止维护。

## [I don't want the details](https://michaelheap.com/i-dont-want-the-details/)

一次事故之后，Michael Heap 开始向工程高级副总裁解释原因，却被打断：“我不想听细节”。这位领导知道，解释会非常合理，大家会表示理解，然后事故又会重演。需要知道的是团队将改变什么。这话乍听很生硬，但作者意识到这其实是信任的表现：大家的能力被默认认可，因此可以直接进入下一步。在他看来，理解事故不等于解决事故。一个好的解释甚至可能有害，因为当所有人都觉得行为合理时，改变的动力就消失了。

与其问“为什么会发生这件事？”，不如问“我们要改变什么，才能让这类故障更不容易再次发生？”。如果告警被漏掉，是因为值班工程师当晚已经收到二十条低价值告警，那么该做的就是减少告警系统的噪声。“下次会更小心”之类的结论，只是披着进步外衣的愿望。有一个简单的检验方法：如果所有相关人员明天都离职，补救措施还有效吗？能在恰当时刻迫使人做出决定的流程是一种改进，而能阻止整类故障的系统更好。不过，并非每次事故都值得增加流程。有时预防的成本高于损失，接受风险也没问题，只要这是有意识的决定。

## [Javadoc That Feels Like Your Website](https://dev.to/codenameone/javadoc-that-feels-like-your-website-4a6l)

Codename One 是一个开源框架，可以用一套 Java 或 Kotlin 代码构建跨平台应用。它过去用 CSS 和 JavaScript 把标准 Javadoc 嵌入网站，结果读者从指南点进 API 文档时，会觉得误入了另一个网站。解决办法是让每个工具各司其职：新的 doclet 从 Javadoc 读取 API 模型，为每个类型输出一个 Hugo 内容文件，签名和成员放在 front matter 中，再由 Hugo 用网站自己的主题渲染。标准 doclet 仍会同时运行，生成供离线使用的 `javadocs.zip`。

这种做法很适合 JDK 23 起提供的 Markdown 注释，因为 doclet 直接接收 Markdown 内容，并交给 Hugo 的 Goldmark 渲染器。`MarkdownSections` 类能识别参数、返回值等六种常见标题，将其提取为结构化数据，其他标题则原样保留在正文中。搜索索引按类型归组，因此只有 1.9 MB，gzip 压缩后为 341 KB，而最初的方案是 9.7 MB。最值得记住的经验是把旧链接视为 API 的一部分：团队将 2,272 个页面和 29,583 个锚点与旧版对比，由此发现了 varargs 参数和继承成员的错误，还有只在 macOS 上出现的大小写冲突。这个 doclet 可以用于其他 Java 项目，但你需要自己准备页面模板和搜索集成。

## [XAD, MatLogica AADC and NablaTensor Benchmark](https://nablatensor.com/blog/xad-matlogica-aadc-monte-carlo-benchmark)

NablaTensor 的开发团队把自家的 Java 引擎与两个自动微分库 XAD 和 MatLogica AADC 进行比较，测试内容是用蒙特卡洛模拟为期权定价，并计算五个 Greeks 指标。上一次比较通过 Python 调用 XAD，因此不够公平；直接使用 C++ API 后，XAD 在欧式期权上的速度从每秒 21.5 万条模拟路径提高到 737 万条，约为 34 倍。即便如此，XAD 仍落后于其他引擎。在只有一个时间步的欧式期权上，NablaTensor 的 `simd` 版本以每秒 2.7447 亿条路径领先，约为 MatLogica 1.3076 亿条的两倍。在包含 252 步的亚式期权上，排名反转：MatLogica 达到 541 万条，比 `simd` 快 26%。

阅读结果时需要注意测试条件。NablaTensor 和 MatLogica 使用八个线程，而 XAD 的测试使用一个线程；作者自行加入八线程池后，XAD 快了 5.3 到 6.3 倍，但仍排在最后。上述数据复用了已缓存的随机数据；如果去掉缓存，MatLogica 的亚式结果会从 541 万降到 48.7 万，因为测试程序在每次运行前都要重建一个大数组。各引擎算出的价格几乎一致。作者也说明了局限：测试只使用了公开版 XAD，没有测试据称更快的 XAD-Codegen。这项测试由三款产品之一的开发者在一台机器上完成，但测试代码和运行日志都已公开，你可以自行验证。

## [Performance Improvements in JDK 27](https://inside.java/2026/09/28/performance-update-jdk27/)

JDK 27 自 JDK 26 以来有 2,300 多个 commit，影响最广的变化是默认启用 Compact Object Headers。在常见的 64 位 HotSpot 配置上，每个对象的头部从 12 字节缩小到 8 字节，对包含大量小对象的程序最有利。某个 SPECjbb2015 配置曾测得堆使用量降低 22%，CPU 使用量降低 8%。G1 也成为所有环境的默认垃圾回收器，包括小型容器和单核机器，而过去 JVM 在这些环境中可能选择 Serial GC。主要目的是保持一致，因此即使应用没有变化，这些系统的停顿时间、CPU 和内存占用也可能改变。

在类库层面，当来源是 `HashMap` 或其只读包装时，`HashMap.putAll()` 和拷贝构造函数会走专门的处理路径，在 AWS Graviton 上的测量中耗时减少 61% 到 86%。`URL.toString()` 的耗时至少减少 60%，在 Unix 上打开文件写入时也少了一次系统调用。AES/ECB 加密、SHA-3 和 ML-KEM 在部分处理器上也更快。有些修复针对罕见但代价高昂的情况，例如 G1 停顿超过 90 秒。不过，这些大多是局部测量；最小化应用的启动速度与 JDK 26 大致相当或略慢，但内存占用最多可减少 1 MB。升级时，你应该先用默认配置测量应用，再逐一改变单个因素，例如垃圾回收器，以便找出差异的原因。

## [Pi Durable](https://earendil.com/posts/pi-durable/)

在发布 Pi 1.0 的同时，Earendil 推出了 Pi Durable，一个用于构建长期运行 AI 智能体的实验性软件包。如果说 Pi 是供一个人在终端中使用的编程工具，Pi Durable 就是面向各种智能体应用的框架，可以在任何有 JavaScript 运行时的地方运行，并允许多人共同操控。从调用模型到运行工具，一切都是会保存检查点的任务。进程终止后，新进程会重新打开存储，从最近的检查点继续。工具只有声明为安全时才会重新运行，例如搜索；对于部署这类操作，模型会被告知调用已中断。`requestId` 确保故障后重新发送的请求不会被处理两次。

一个框架实例可以同时运行多个对话，每个对话都能从任意位置分叉，而无需复制历史。扩展把系统提示词、工具、hook 和任务打包在一起，并且可以在智能体运行时替换。任务组成一棵所有权树，因此取消父任务也会取消子任务。上下文压缩在后台运行，使长对话很少需要停下来，旧消息仍保留在存储中。应用状态与对话记录在同一事务中写入，所以两者不会出现偏差。不计测试，源代码约有 15,000 行 TypeScript，自带内存、SQLite 和 JSONL 存储。项目仍处于实验阶段，API 可能会变化。

## [Your agent session transcripts are precious, keep them](https://quesma.com/blog/agent-session-transcripts-are-precious/)

源代码保存在 git 里，编程智能体的会话记录却常常被丢弃。Quesma 的 Jacek Migdal 认为这是宝贵的数据：它记录了提示词、推理、工具调用、结果，甚至还有子智能体。AI 公司很清楚这种价值；Anthropic 分析了 200,000 份内部 Claude Code 记录，Cursor 也承认使用会话进行训练。对你的团队来说，这些记录能说明每个代码仓库或 pull request 的成本、哪些习惯应该变成指令，以及哪里存在浪费。在一次测试中，智能体在 12 分钟内把同一条命令重复了 339 次，使成本升至约 9 倍。那些工程师不得不纠正或撤销智能体工作的会话，还是现成的评测集，比人工合成的测试更准确，也更便宜。

不过，收集这些记录并不容易。供应商会隐藏部分数据，代理会漏掉本地上下文，而 Claude Code 默认在 30 天后删除文件。直接复制到共享盘很危险，因为记录以明文保存，可能包含智能体读取过的密钥。因此，Quesma 以 Apache 2.0 许可证开源了 Quesma Shipper：一个约 20 MB 的 Go 程序，扫描 Claude Code、Codex 和 Cursor 的会话文件，遮盖检测到的敏感信息，用组织的公钥加密，再上传到 Amazon S3 等自有存储。需要注意的是，作者介绍的是自己公司的产品。

## [Introducing Clef: our open-source decision models, and new RL fine-tuning platform](https://blog.cloudflare.com/clef-decision-models/)

Cloudflare 发布了 Clef 和 Clef-flash，这是两个采用 Apache 2.0 许可证的决策模型，可在 Hugging Face 和 Workers AI 上获取。与自由生成文本的大语言模型不同，这类模型接收上下文和一组问题，然后返回符合数据类型的答案及其概率。例如，对于一条支持请求，它会给出紧急程度和应由哪个团队处理，让代码自动分派或转交给人。在内部的域名分类任务中，Clef 完成整个流程用了 2.2 秒，而 gpt-oss-120b 用了 4.7 秒。Clef 兼容 Typesafe AI 此前推出的 Jev 模型的 API，但还能接收图像，上下文窗口为 64k，而不是 32k。

技术上，Clef 以冻结的 Qwen3.8-27B 为基础，Clef-flash 则以冻结的 Qwen3.5-9B 为基础，再额外训练路由部分和 LoRA 适配器。模型只需读取一遍输入，然后并行为各个有效选项打分，不逐个生成 token，因此快得多。根据 Cloudflare 公布的数据，Clef 的延迟中位数为 209.3 ms，Clef-flash 为 38.8 ms，而 Jev 为 524.1 ms。Clef 或 Clef-flash 在所选的大多数评测中领先，但 Jev 在 When2Call 和 BRIGHT 上仍更好，所以你应该用自己的数据试一试。Cloudflare 还推出了用强化学习微调 Clef 的服务，目前由工程团队直接协助。微调能提高狭窄领域内的准确度，代价是可能失去一部分通用能力。

## [How we made claude.ai 3x faster in two weeks](https://claude.dev/blog/how-we-made-claude-ai-faster/)

在 8 月的两周里，Anthropic 团队让 claude.ai 和桌面应用的核心体验平均快了约 3 倍，Claude 参与了一个 Slack 频道中的每个讨论串。在第 75 百分位，从全新加载页面到可以输入的时间从 3.1 秒降到 0.55 秒。核心经验是，只要能测量，Claude 就能优化。由于实际耗时的噪声太大，不适合作为 CI 的拦截门槛，团队寻找了更稳定的指标，例如 CPU 指令数、React 提交次数或样式重算次数。无法证明与真实延迟相关的指标都会被淘汰。在两条代码路径上，Claude 把指令数减少了 48% 和 31%，使运行时间下降 78% 和 44%，然后用只许下调的上限锁定成果。

每个讨论串都重复同一个循环：找到慢的地方，建立测量，提交 PR，跟踪部署，读取实际数据，再寻找新目标。这种做法暴露出许多意外的原因。回复中只要有一个长破折号，V8 就会把整个字符串存为 UTF-16，使代码高亮明显变慢；一个被遗忘的 `location.reload()` 调用每天造成五十万次隐蔽的重新加载。团队合并了三千多项变更，没有引发影响客户的事故，也没有回滚，这得益于先写测试、每个 PR 至少一人评审、功能开关和分阶段发布。人仍然负责把握方向，并拒绝那些不值得为其承担维护复杂度的改进。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --
