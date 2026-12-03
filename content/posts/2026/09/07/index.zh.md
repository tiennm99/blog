---
title: "Newsletter #129"
date: 2026-09-07
tags: ["AI-Assisted", "Performance", "Distributed Systems", "Web Development", "Go", "Java", "Developer Culture"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #129。*

## [Hacking the Method Name](https://maxxedev.github.io/2026/08/05/hacking-the-method-name.html)

在 Java 中，读取 CSV、取查询结果或调用 REST API，有时需要用字符串表示属性名。我们通常把 `"title"` 或 `"author"` 写死在代码里，容易拼错，编译器也不会检查。文章介绍了直接从方法引用中取方法名的技巧，例如 `nameOf(Book::title)`，使名称始终与代码同步。关键在于 Java 8 引入的 `SerializedLambda` 类。作者声明函数式接口 `Getter<T, R>`，让它同时继承 `Function` 和 `Serializable`。序列化这种类型的方法引用时，JVM 会把它替换为一个带有方法描述信息的 `SerializedLambda` 对象。自定义的 `ObjectOutputStream` 启用 `enableReplaceObject(true)`，把输出写到空流，并覆盖 `replaceObject()` 拦截这个对象，再通过 `getImplMethodName()` 读取名称。在 `nameOf()` 的基础上，还可以轻松写出 `beanNameOf()` 来去掉 `get` 前缀。

这种技巧只在用于无参数 getter 时足够简洁。要用到 `save(title, author)` 等多参数方法，就得逐一定义 `Function2`、`Function3` 等可序列化接口，再写出相应的 `nameOf()` 重载，重复工作很多。因此，作者介绍了 `safety-mirror` 库。它已经做好这些枯燥的工作，还能直接返回 `java.lang.reflect.Method` 对象，而不仅仅是方法名。

## [Control the ideas, not the code](https://antirez.com/news/169)

Redis 的作者 antirez 认为，在 LLM 时代，开发者应把精力放在掌控软件的构想和设计上，少花时间逐行读 AI 生成的代码，同时也不能只丢下一句“给我做个产品”就撒手不管。他给出三个理由。第一，每天生成的代码太多，谁能每天审完 5,000 行？第二，LLM 擅长写局部最优的代码，整体构想却相对薄弱。让模型给出设计思路再评估，会比逐个检查函数更快。第三，每天只有八小时，读代码会挤占最重要的工作：把握软件的方向，思考功能、优化技巧和测试。他完全通过自动化写出的 DwarfStar 项目说明，人仍要深入理解各部分如何运作，并懂得选出最佳设计。

在 Redis 项目里，为了尊重将来要亲手修改代码的人，他仍会审查 AI 生成的代码，但坦言这样做几乎没什么用。如果可以自行决定，他会把这些时间用来测试，并请 LLM 编写 `DESIGN.md`，用自然语言说明每种数据结构的思路和设计。对于还没有足够经验来建立心智模型的年轻开发者，他建议先学会自己写程序，例如亲手实现一个解释器、小型数据库或哈希表。

## [Good Tools Are Invisible](https://www.gingerbill.org/article/2026/07/10/good-tools-are-invisible/)

Odin 语言的作者 gingerBill 认为，好工具应该是“隐形”的。熟练之后，工具会退到背景里，让你只想手头的工作。他反对把工具缺点包装成“有趣的解谜游戏”，再拿来证明工具有多棒。比如，有人兴致勃勃地讲自己为一次文本编辑写了 vim 宏，他用 Sublime 的多光标功能一分钟就做完了。为工具辩护的根源，是人把所用的工具当成了个人身份的一部分，承认工具有问题就像承认自己有问题。他还区分了*感觉*高效与真正的效率。可靠的衡量标准是实际耗时和犯错次数，觉得自己很聪明算不上。

他也谈了几种常见争论。GUI 难以用键盘导航，是因为工具作者没把这个功能做出来，而不是 GUI 固有的局限。常见的误判是把某类工具眼下的局限当成它的固有性质。把配置推到极致的文化，是 Linux 在桌面端迟迟未能普及的原因之一。提供好的默认设置是工具作者的责任，也是对用户时间的尊重。陡峭的学习曲线是一项成本，而不是优点。用什么工具都行，只要用着用着，就不再意识到工具的存在。

## [Mysteries of Telegram DC](https://dev.moe/en/3025)

Coxxs 调查了 Telegram 的五个数据中心（DC1–DC5）。DC1 和 DC3 位于迈阿密，DC2 和 DC4 位于阿姆斯特丹，DC5 位于新加坡。账号在注册时就分配到某个数据中心，此后不会随电话号码或位置改变，用户也不能自己选择。一个统计机器人曾显示 DC2 和 DC3 都没有用户，因此有人猜测它们只是备用数据中心。作者用自己新注册的 DC2 账号对照了三种常见判断依据：MTProto 中 `auth.sendCode` 对应的 `PHONE_MIGRATE_2` 错误、头像元数据中的 `dc_id`，以及 Web CDN 域名。第三种给出了错误结果。DC2 和 DC3 会分别借用同址的 DC4 和 DC1 的域名来提供 Web CDN 服务，因此 DC2 用户全被误判成 DC4，这正是那个机器人的错误。

作者得出的结论是，DC1、DC2、DC4 和 DC5 按注册时电话号码的国家或地区代码分配，例如德国的 +49 对应 DC2，并且都有大量用户。DC3 仍在运行，却几乎没有用户了。作者只找到两个 DC3 账号。它们的旧头像在 DC3，新头像却在 DC1，表明这些账号约在 2020 年迁到了 DC1。用登录的方法检查全球 10,000 多个电话号码，也证实了 DC3 不再接收新用户。文章附有按国家或地区代码查数据中心的表格。作者提醒，Telegram 的服务器端没有开源，很多结论只能靠推测。

## [How I use HTMX with Go](https://www.alexedwards.net/blog/how-i-use-htmx-with-go)

Alex Edwards 用一个实时筛选用户列表的小应用，介绍如何将 HTMX 与 Go 搭配使用，只写很少的 JavaScript 就能做出流畅、类似应用的交互，同时保留用 `html/template` 在服务端渲染 HTML 所带来的一致性和安全性。模板目录分为 `base.tmpl`（公共布局）、`pages/`（各页内容）和 `partials/`（可复用的 HTML 片段），这些模板和静态资源都通过 `//go:embed` 嵌入可执行文件。核心是 `htmlRenderer` 类型。它在启动时预先解析公共模板集，包括基础模板和所有局部模板。其 `render()` 方法会复制该模板集，加入具体页面的模板，再执行指定名称的模板。只要把表格行拆成独立的 `users:rows` 模板，同一个模板文件就既能返回完整的 HTML 页面，也能返回供 HTMX 替换的 HTML 片段。

服务器通过 `HX-Request: true` 请求头区分来自 HTMX 的请求，并始终设置 `Vary: HX-Request`，避免中间缓存返回错误内容。用户点击后退按钮时，需要把 `historyRestoreAsHxRequest` 设为 `false`，否则浏览器会收到 HTML 片段而非整个页面。重定向不能使用普通的 `3xx` 响应，因为浏览器会在 HTMX 处理之前自动跟进。应返回 `2xx` 响应，并带上 `HX-Redirect` 响应头，非 HTMX 请求则仍用 `3xx`。最后，可以通过 `responseHandling` 将 `4xx` 和 `5xx` 错误显示在整页上，只有 `422` 错误仍替换到指定目标位置。

## [Quadrupling code performance with a "useless" if](https://purplesyringa.moe/blog/quadrupling-code-performance-with-a-useless-if/)

purplesyringa 回顾了优化一个专用字符串压缩器的过程。用来寻找最佳编码路径的循环只有一次赋值 `j = next_j[i][j]`，编译后恰好是一条 `mov` 指令，看起来已经没有多少优化余地。现代处理器可以利用指令级并行同时执行多条指令，甚至跨循环迭代，但相互依赖的指令无法同时执行。这里每次迭代都要等上一次算出 `j`，因此限制速度的是内存访问延迟，而不是吞吐量。由于数据块较少，`next_j[i][j]` 往往等于 `j` 本身，作者便用分支预测，把赋值放进条件 `if (j != next_j[i][j])` 里。CPU 预测该分支很少发生时，看不到迭代之间的依赖，就会先推测执行。条件真的成立时，预测失败处理会丢弃错误结果，再用正确的 `j` 重新执行。

难点是，对编译器来说，这个 `if` 完全多余，马上就会被删除。作者不得不通过 `volatile` 指针做类型转换，让条件判断和赋值看上去彼此独立。后来读者发现，`[[unlikely]]` 注解或 `__builtin_expect` 对 LLVM 也有类似效果，不过 `volatile` 生成的代码更好，在 GCC 上也能用。合成基准测试的速度达到了原来的四倍，耗时从 320 微秒降至 80 微秒。实际测试约快一倍，可能是因为 LLVM 生成的代码还不够理想。

## [Reverse Engineering ChatGPT Web: How OpenAI Built for a Billion Users](https://performance.dev/chatgpt)

Dennis Brotzky 从外部分析了约服务十亿人的 ChatGPT 网页架构。首先引人注意的是它的“普通”：React 19、React Router 7、TanStack Query、Tailwind CSS 和 Radix UI，几乎没有自制框架。应用于 2022 年 11 月基于 Next.js 上线，2024 年迁到 Remix，之后随着 Remix 合并而转入 React Router 7。为了服务使用各类设备的用户，网页采用带 Suspense 边界的流式服务端渲染。未登录页面的文档压缩后只有 84 KB，首字节响应时间为 50–65 毫秒。556 个功能开关、144 项配置和 192 个实验都提前在服务端计算好并嵌入文档。页面使用系统字体，按功能拆分 CSS。启动涉及 160 个带内容哈希的代码块，整个过程围绕一个问题来安排：用户能在输入框里打字了吗？为此甚至专门设有 `deferStartupImportsUntilComposerTTFI` 开关。

真正的技术功夫都花在了回答部分。输入框用 ProseMirror 编辑器，代码块用 CodeMirror，数学公式用 KaTeX 渲染，还带一棵隐藏的 MathML 树供屏幕阅读器使用。页面一加载，Cloudflare 的工作量证明挑战和防滥用系统 Sentinel 就在后台运行。未登录的访客也会获得真正的匿名标识，让服务可以限流而无须设置登录门槛。他们测量每位用户何时可以开始交互。无法测量，就无法改善。

## [Broker-Visible vs Client-Local Parallelism](https://jack-vanlightly.com/blog/2026/6/3/broker-visible-vs-client-local-parallelism)

Jack Vanlightly 在 Kafka Share Groups 系列的一篇延伸文章里指出，share group 的初衷是在日志上提供队列语义，主要不是为了让消费并行。更重要的问题是并行单元放在哪里。如果以 consumer 作为并行单元，每个单元都会出现在 broker 眼中，并带来协议交互、需要管理的状态，以及一条或多条 TCP 连接。并行如果发生在客户端内部，例如使用虚拟线程、异步任务或操作系统线程，broker 就看不到这些单元，因此所需的 consumer、连接和状态都会少得多。这种区别存在于所有消息系统中，Kafka 只是其中一例。

为了算出所需的并行量，作者用了一个简单公式：总并行量等于消息速率乘以平均处理时间。每秒 60,000 条消息、每条处理一秒，就要求同时处理 60,000 条消息。若每个单元都是串行处理的 consumer，就需要 60,000 个 consumer。如果处理时间是十秒，数量会涨到 600,000 个 consumer，带来超过一百万条 TCP 连接。工作若主要是 I/O，而且每个客户端可同时处理 1,000 条消息，只需 60 个 consumer。管理虚拟线程的成本远低于为每个并行单元管理 TCP 连接和元数据，代价是客户端会更复杂，不过已有库可以帮忙。

## [Work Loudly](https://ben.balter.com/2026/07/14/work-loudly/)

Ben Balter 指出，在办公室里，你的工作自然会被人看到一部分。别人能看见你站在白板前讨论，或在茶水间帮同事排障。远程办公时，这些信号就消失了。工作本身的价值依然在，可见度却下降，甚至连支持你的经理在绩效评估时也说不出你做了什么。事后补一份总结也救不了，因为最有价值的部分，例如推理过程和走过的弯路，已经过去了。办法是“让工作被听见”，也就是一边做一边让人看得到。开工前先建 issue，写拉取请求说明时解释自己的思路，做完 40% 就分享草稿，并在公开频道而不是私信里提问。如果只留在自己脑子里或私信里，就还不够“响”。

作者把这比作到有熊的树林里戴铃铛。响铃不是为了炫耀，而是为了避免大家猝不及防。相关人员在决定已发布后才知道，很可能会本能地防备。让工作提早可见，还会请来别人帮忙发现问题、指出现成的方案，并吸引擅长的人参与。对管理者来说，这也让评估可以依据成果，而非谁看起来在线。最后的检验是：经理只看你留下的记录，就能写出对你的绩效评价吗？

## [Building Service Topology at Scale: Architecture, Challenges, and Lessons Learned](https://netflixtechblog.com/building-service-topology-at-scale-architecture-challenges-and-lessons-learned-f4b792f3f0d8)

Netflix 工程团队分享了构建 Service Topology 的过程。这是一张近实时的服务依赖图，可以加快排障，并在故障时确定影响范围。团队采用流式处理，因为凌晨三点看一张滞后一小时的图，只算得上“考古”。他们通过响应式流的背压机制，在下游过载时把减速信号传回 Kafka consumer，让数据留在 Kafka 里等候，避免丢失。网络流量日志只看得到 App A → 负载均衡器 → App B 这样的分段路径，因此流水线分三层。第一层按五分钟窗口过滤和聚合。第二层重新分配数据，把经过同一中间组件的路径段归到一起，拼成 App A → App B 的关系。第三层补充元数据，再写入图数据库。各层通过 Server-Sent Events 通信，省去 gRPC 带来的 CPU 开销，并用一致性哈希在机器数量变化时自动平衡负载。

最值得借鉴的是生产中遇到的难题。Kafka consumer 落后了几个小时，热点节点收到的流量是其他节点的一百倍，垃圾回收消耗的 CPU 比业务逻辑还多。团队因此打破 Scala 的惯例，在热点路径使用可变数据结构。他们的经验是，规模会改变一切。解决一个瓶颈，下一个就会显现。“最佳实践”只适合作为起点。

### Bonus

**图片：**
![MCP vs A2A vs ACP: How AI Agents Actually Talk to Each Other](https://substackcdn.com/image/fetch/$s_!lpxK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff9fb99a2-ec71-476d-a9cb-6c1a43339d90_2484x3002.png)
![LLM vs RAG vs Agent evals](https://substackcdn.com/image/fetch/$s_!LZtJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6456348c-5d92-4524-8dd6-d75b4dc7feaf_1280x1547.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!ULeT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe81b4572-820e-4790-8861-8efe14f38700_2252x2752.png)
![The Life of a Redis Query](https://substackcdn.com/image/fetch/$s_!6UyI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9f8ea7bf-2170-4466-92f3-edd7eab11de4_3000x3900.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*
