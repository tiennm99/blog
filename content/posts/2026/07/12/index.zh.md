---
title: "Newsletter #124"
date: 2026-07-12
tags: ["AI-Assisted", "Newsletter", "Go", "Java", "Software Architecture", "System Design", "Career Development"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #124。*

## [Riding Technology Waves](https://staysaasy.com/strategy/2026/06/22/riding-technology-waves.html)

互联网、云计算、移动设备和 AI 等技术浪潮来势越来越猛，也越来越突然。它们催生出巨型企业，也让不少旧行业消失。3D 打印和虚拟现实等技术则逐渐退潮。为了尽早判断方向，又不被炒作裹挟，作者建议依次回答四个问题：这项技术真的重要吗，也就是有没有真正的用户？它怎样运作，能解释给行外人听吗？它带来了哪些新能力，能不能用具体事实而不是口号把它们讲清楚？这些能力会影响企业的产品、成本或客户吗？

两个常见陷阱分别出现在两个极端。抗拒改变会让企业忽略真实信号，不过等技术的重要性显而易见后，这种错误往往会自行纠正。更危险的是害怕被看成落伍。有些领导者并不了解技术，却跟风下注在还没有用户的东西上，或为了贴上 AI 标签而撤掉整条产品路线图，尽管客户实际需要别的功能。作者认为，盲目转型是动荡时期最容易犯的战略错误。最大的错误则是错过一股明显的浪潮后，为了自尊而不肯承认。此时要承认问题、承担责任，调集资源和最得力的人来追赶，并亲自跟进，直到问题解决。

## [Find a new role](https://larahogan.me/blog/identify-new-role/)

考虑跳槽或换岗时，Lara Hogan 建议列四份清单，可以填进一个 2×2 表格。一份写必不可少、没有商量余地的条件。一份写重要但可以放弃一部分的期望。一份写现阶段不重要的因素，即使它们过去对你很重要，或对别人很重要。最后用一句短话写下，你最想优先实现的唯一目标。这种做法把模糊的职业决定变成了具体标准，可以用来找岗位、面试和比较机会。

作者建议别把头衔写进任何清单，因为同一个头衔在不同组织里含义可能差别很大，应当评估岗位的实际内容。必备条件要尽量少。缺了仍能接受的，就归入期望，而你几乎一定要在至少一项期望上作出取舍。标准应反映现在的需求，过去想要的或遥远将来可能需要的都可以先放一边。薪资可以让位于医疗保险，职责也可以让位于工作与生活的平衡。那句“优先优化什么”是最重要的工具。把它贴在电脑旁，告诉你信赖的人，再用它问自己，哪个机会最能让你接近目标。情况变化时，可以重新做一遍这个练习。

## [I Stored a Website in a Favicon](https://www.timwehrle.de/blog/i-stored-a-website-in-a-favicon)

在试过往鼠标里藏进两个字节后，Tim Wehrle 又尝试把一整个网页的内容存进 favicon。想法很简单：favicon 是图像，图像由像素组成，每个像素有红、绿、蓝三个颜色通道，也就是三个字节。作者用 `TextEncoder` 将一段 HTML 转为 UTF-8 字节，再在开头加四个字节记录数据长度。这样，即使图像末尾还有剩余像素，解码器也知道在哪里停止。接着依次将每个字节写入颜色通道。208 字节的内容加上头部共 212 字节，需要 71 个像素，能装进一张 9×9 的 PNG，用掉 87% 的容量。结果看起来像噪点。

读取时，浏览器加载 favicon 并把它绘制到 canvas 上。JavaScript 取出 RGB 值，还原字节数组，读取长度并将 UTF-8 解码成原来的 HTML。需要注意的是，favicon 只存放网页内容，自身无法执行，还需要一小段启动代码来解码，用重建的内容替换当前页面。作者承认，这个实验没有实际用途，容量太小，分发 HTML 文档也有更好的方式。不过它说明，所有文件格式归根结底都是字节，可以用在平常用途之外。文章也提出其他思路，例如把标记直接嵌入 SVG favicon、使用 PNG 文本块，或改用 ICO 格式。

## [AntiPatterns Never Left, We Just Stopped Calling Them by Name](https://dev.to/leonpennings/antipatterns-never-left-we-just-stopped-calling-them-by-name-969)

1998 年出版的《AntiPatterns》整理了软件开发中反复出现的失败模式，给每一种都配上名称、症状和出路。Leon Pennings 认为，这些模式只是换了名字，而且因为系统还跑得起来、也能通过测试，所以难以察觉。眼前的成功让人以为架构选对了，却没人拿更简单的方案来比较。一个方案很流行，并不能证明它适合眼下的情况。准确说出失败模式的名字，能帮助团队看见被掩盖的问题。

作者把现代例子分为四类。第一，按技术层组织系统，导致业务概念被拆散、领域模型缺乏行为，还严重依赖软件框架。第二，未经评估就套用技术，例如把 Kubernetes 或 Kafka 当作万能工具。第三，解决方案重现了同一种问题。比如把杂乱的代码变成杂乱的微服务网络，复杂度只是移到了网络边界，或让平台团队成了新的运维壁垒。第四，承担后果的人没有决策权，例如 Scrum 中的中间角色隔开了开发者与用户。作者最后指出，从长远看，有时自己写几十行代码比引入一个大型依赖成本更低。他并不反对框架、微服务或 Scrum，而是主张结合具体情境评估每一项选择。

## [5 More Advanced Java Tips That Senior Engineers Actually Use](https://dev.to/cyclopt_dimitrisk/5-more-advanced-java-tips-that-senior-engineers-actually-use-bbp)

文章介绍了现代 Java 的五项能力，但它们并非都从 Java 21 起就是稳定 API。Record Patterns 和 Sequenced Collections 在 Java 21 正式推出，Foreign Function and Memory API 在 22 正式推出，Stream Gatherers 则在 24 正式推出。Structured Concurrency 在示例所用的 JDK 24 中仍处于预览阶段，因此要按版本确认 API。它把一组并发子任务放在同一个生命周期范围内。采用 ShutdownOnFailure 等策略时，一个任务失败就会取消其余任务，不过取消仍取决于任务是否响应中断。`try` 块结束时，不会再有任务留在后台运行。自行管理多个独立的 `CompletableFuture` 时，则容易让任务泄漏。Record Patterns 可以在 `switch` 表达式中直接解构嵌套的记录类型。配合密封类型，编译器可以检查分支是否穷尽。新增子类型后，漏掉该类型的地方会报编译错误。

Sequenced Collections 统一了从有序列表、集合和映射中取首尾元素、获取反向视图的方式。`reversed()` 返回视图，无须复制，按时间处理事件日志时很方便。Foreign Function and Memory API（Project Panama）让开发者完全用 Java 访问堆外内存和调用原生函数，从而替代 `Unsafe` 和 JNI。它通过 Arena 模型做边界检查，并以确定的方式释放资源，不过原生代码仍可能不安全。最后，Gatherers 补上了 Stream API 的一处空白。Collectors 定义数据流如何结束，Gatherers 则让开发者自定义有状态的中间变换，例如分批、滑动窗口、去除连续重复元素或计算移动平均，同时保持处理链易读。文章的价值是帮助读者选对工具，并在使用前分清语言特性、稳定库和实验性 API。

## [Go's Type System — Structs, Interfaces, and Life Without Inheritance](https://dev.to/mihirmohapatra/gos-type-system-structs-interfaces-and-life-without-inheritance-2lb7)

用了六年 Java 和 Kotlin 后，作者发现，学习 Go 时最能改变自己设计思路的一点，是 Go 没有类继承。结构体只存数据，没有构造函数，也没有 `implements` 关键字。`NewOrder` 之类的函数只是约定，也可以用默认值直接创建结构体。方法单独声明，可以使用值接收者，在副本上工作，也可以使用指针接收者，修改原对象。要重新给原结构体的字段赋值，需要指针接收者。若副本中含有 map、切片或指针，仍然可以修改共享数据。Go 用结构体嵌入来代替继承，内部结构体的字段和方法会被提升到外部结构体，体现的是组合中的“有一个”关系，而不是“是一个”关系。

最大的区别是接口会被隐式实现。任何类型只要具备所需方法，就自动满足接口，即使该类型不是你编写的。这让设计方向发生了变化。接口通常很小，由使用方按需要的行为来定义，像 `io.Reader` 和 `io.Writer` 都只有一个方法，各类型无须从一开始就符合一份庞大的契约。类型因此可以保持独立，也省去了脆弱的层级结构。作者也坦言，有些地方需要适应。很难找齐实现某个接口的所有类型，嵌入也无法提供继承那样的多态。此外，默认值可能让尚未初始化的数据看起来有效，所以要主动校验必填字段。

## [Conduit: The Gateway I Built to Forget About](https://dev.to/adamthedeveloper/conduit-the-gateway-i-built-to-forget-about-2ann)

作者曾用 Go 为三个服务做一个 API 网关，采用两种认证机制：用户和聊天功能用自行设计的 HMAC 签名会话，管理区用 JWT。网关运行稳定，但难以扩展。公开路径每增加一个例外，就要在 Go 代码中增加一个条件分支，再重新部署。Conduit 把稳定的部分和常变的部分分开。Go 负责接收 HTTP 请求、路由、转发、CORS 和 SSRF 防护。隔离的 Deno 环境运行用 TypeScript 编写的策略模块，负责认证、日志记录和请求转换。更新这些策略只需改文件，无须重新编译。

两个进程通过 Unix socket 交换快照和补丁。Go 发送可序列化的请求快照，模块只返回必要的改动，无须拥有或直接修改请求对象。大于 64 KiB 的内容仍留在 Go 端，通过标识符引用。设计还区分了不同的故障模式。单个处理步骤超时只记录警告，整个 Deno 环境停摆时，则由各路由选择关闭并返回 503，或开放并绕过模块继续转发。作者认为，简单来自清晰的职责边界，而不是代码行数。Conduit 面向少量边缘策略经常变化的服务。它无意取代 Envoy 或 Kong，也不面向超大规模数据流。

## [The Reflect Package](https://internals-for-interns.com/posts/go-runtime-reflect)

Go 会静态编译为机器码，`reflect` 包却仍能在运行时读取字段名、字段类型，甚至结构体标签。文章重点讲如何读取保存在可执行文件里的类型元数据，其他反射 API 仍可能在运行时做计算、分配内存或构造类型。一个 `any` 值包含两个指针，一个指向数据，另一个指向类型描述。类型描述的地址是编译器事先知道的常量。因此，`reflect.TypeOf` 本质上只读取一次指针，省去查表和分配内存。

编译器的 `reflectdata` 组件将每个类型序列化为一个 `type:<类型名>` 符号，链接器将这些符号放入只读区。对可执行文件运行 `strings`，就能看到原样存放的结构体标签。每份类型描述都以一个所有类型共用的固定头部开头，记录大小、对齐、种类、哈希值、供垃圾回收器使用的位掩码、比较函数和名称。接着是各类型特有的数据。例如结构体用数组保存字段的名称、类型和偏移，之后是方法数据。名称和标签只在共享区存一份，各类型描述都能指向它们，以节省空间。`reflect.Value` 把类型描述和数据指针组合起来，再加上存下来的偏移量，就能定位内存里对应的字段。读取时可以用副本，修改时必须传入指针，因为把值传给 `any` 会产生副本，改动不会影响原对象。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
