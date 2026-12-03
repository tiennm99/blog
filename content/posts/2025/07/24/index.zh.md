---
title: "Newsletter #35"
date: 2025-07-24
tags: [ "AI-Assisted", "Redis", "Valkey", "Open Source", "Testing", "SOLID", "WebAssembly" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #35。*

## [The magic of software; or, what makes a good engineer also makes a good engineering organization](https://moxie.org/2024/09/23/a-good-engineer.html)

Moxie Marlinspike 认为，软件开发处在科学与工程的交汇处，产品愿景和对技术的理解会相互影响，而不是从构想到实现的单向过程。一个典型例子是 20 世纪 80 年代游戏中的“颜色循环”（color cycling）动画效果。它并非源自预先设定的构想，而是因为程序员对索引色（indexed color）的工作原理理解得足够深入，能想出别人意料之外的用法。作者认为，优秀的工程师保持好奇心，愿意弄清抽象层内部是怎么运作的，也会让这种理解启发产品的新可能。

这一原则也适用于整个工程组织。各团队各自为政、彼此视为黑箱时，组织就会失去进行重大变革所需的全局视野。作者以 Skype 在转向移动平台时遇到的困难为例。他也提醒读者，别机械照搬大型科技公司的组织方式，许多公司是在现有结构的掣肘下取得成功的，而不是靠它。最后，工程师和组织都需要保持好奇，鼓励大家跨越团队边界了解彼此的工作，避免知识被隔在各个团队里。

## [Redis Is Open Source Again. But Is It Too Late?](https://blog.abhimanyu-saharan.com/posts/redis-is-open-source-again-but-is-it-too-late)

2024 年 3 月，Redis 放弃 BSD 许可证，改用 RSALv2/SSPLv1 双许可证，目的是阻止云厂商在没有回馈的情况下销售 Redis 服务。这个决定引发强烈反弹。Amazon 和 Google 支持以 Redis 7.2.4 为基础的 fork Valkey，由 Linux Foundation 提供支持，Arch Linux 等发行版也彻底转向 Valkey。到了 Redis 8，公司改变方向，加上了真正具备 copyleft 特性的开源许可证 AGPLv3，这部分归功于创始人 Salvatore Sanfilippo 的回归。Redis 8 集成了此前由独立模块提供的 JSON、时间序列和概率型数据类型，还加入了用于相似度搜索的 vector set 测试版。

尽管如此，作者认为受损的信任很难挽回。“信任要多年才能建立，却可能在一瞬间失去。”许多团队已经把基础设施迁到了 Valkey，企业的支持也让 Valkey 继续保持发展势头。Redis 的三许可证模式仍保留 RSALv2 和 SSPLv1，让社区对 Redis Ltd. 的长期承诺心存疑虑。就实际选择而言，已经使用 Valkey 的人没有太多理由迁回去，而对于新项目，Redis 8 仍然值得考虑。

## [Write the most clever code you possibly can](https://buttondown.com/hillelwayne/archive/write-the-most-clever-code-you-possibly-can)

Hillel Wayne 提出了一个看似反常的建议，尽可能写出“聪明”的代码，把它当作刻意练习，留在生产代码之外。这里的“聪明”指使用自己还不熟悉的语言特性或专业概念。练习有四个好处。把多个强大的特性搭配使用，能理解它们如何配合。掌握陌生概念，可以加深对语言的理解。如果有朝一日受性能或工具限制，真的需要精巧的方案，你已经有所准备。把这些“耍小聪明”、不会用在生产环境里的代码分享给同事，也能增进关系。

重要的是把练习和实际运行的代码分开，后者仍要优先考虑清晰性和可维护性。作者建议三种稳妥做法。把同一个问题用两种方式解一遍，只留下简单的实现。在自己的工具里尽情尝试。如果复杂方案确实更好，就把文档写得足够详细。文章中的例子涉及 Python 的模式匹配、JavaScript 的函数组合，以及用 pandas 转换数据。他还指出，列表推导式等常被视为“过于聪明”的技巧，其实只是有效地利用了语言的标准特性。

## [Semantic Unit Testing](https://www.alexmolas.com/2025/04/09/semantic-unit-testing.html)

语义单元测试（semantic unit testing）的思路是用大型语言模型（LLM）检查函数的实现是否符合文档字符串（docstring）描述的行为，省去在传统测试中手写输入和输出配对的步骤。作者的假设是，能力足够强的模型拿到充分的上下文，就可能在不运行代码的情况下找出错误。他的 `suite` 库使用 Python 的 `inspect` 模块取得函数的源代码和 docstring，把函数内部依赖的其他函数追踪到指定深度，再把内容整理成一条详细的提示词发给 LLM。模型会返回结构化结果，包括理由和通过或失败的状态。下面的 `multiply` 函数的 docstring 说它会把 x 和 y 相乘，实际做的却是加法，模型会指出这处不一致。

这种做法补充了语义层面的检查，可以集成 pytest、异步运行，也可以使用本地模型，减少把代码发到外部的需要。不过，作者直言它也有限制。LLM 可能产生“幻觉”，无法完全信赖。成本也可能很高，仅一个 pandas 方法就用了约 11.2 万个 token，而传统测试方法仍然更可靠。因此，语义单元测试只能作为补充，普通单元测试依然必不可少。

```python
def multiply(x: int, y: int) -> int:
    """将 x 与 y 相乘"""
    return x + y  # 故意写错的实现

tester = suite(model_name="openai/o3-mini")
result = tester(multiply)
# LLM 发现实现与 docstring 不符
```

## [SOLID Principles in Java (With Real life Examples)](https://dev.to/chhavirana/understanding-solid-principles-in-java-with-real-life-examples-1ked)

SOLID 是五条面向对象的设计原则，能让代码易懂、灵活、易维护。文章以 Java 点餐系统为背景，逐一解释这些原则。依照单一职责原则（Single Responsibility），可以把包办下单、开票和发通知的 `OrderService` 拆成 `OrderService`、`InvoiceService` 和 `NotificationService`，让每个类各有一项明确的职责。依照开闭原则（Open/Closed），可以把 `PaymentService` 中按支付类型分支的条件代码改成 `PaymentMethod` 接口及 `CardPayment`、`UpiPayment` 等实现，新增支付方式时就无需修改旧代码。依照里氏替换原则（Liskov Substitution），抽象类 `DeliveryMode` 的子类 `BikeDelivery` 和 `ScooterDelivery` 都遵守父类的契约，因此可以互相替换而不会出错。

依照接口隔离原则（Interface Segregation），文章把要求所有餐厅都处理订单、营养信息和反馈的 `RestaurantPartner` 接口，拆成 `OrderAcceptance`、`FeedbackHandler` 和 `NutritionInfoProvider`，小餐馆只需实现适用的部分。最后，依赖倒置原则（Dependency Inversion）的例子是，让 `OrderNotifier` 依赖抽象接口 `Notifier`，从而摆脱与具体类 `EmailService` 的绑定，方便换成 `SmsService` 或其他通知渠道。SOLID 不只是理论，而是编写整洁、易扩展、便于适应新需求的代码的实用工具。

## [A year on, Valkey charts path to v9 after break from Redis](https://www.theregister.com/software/2025/05/15/a-year-on-valkey-charts-path-to-v9-after-break-from-redis/852499)

因许可证变更引发争议而从 Redis 分离一年后，Valkey 展现出明显的发展活力。曾带头离开 Redis 的 AWS 首席工程师、Valkey 共同维护者 Madelyn Olson 说，项目刚发布 8.1 版。此前的 8.0 版加入了按槽位统计的功能，以增强系统的可观测性。这项功能曾被 Redis 的领导层否决。团队现在跳过 8.2，直接准备第 9 版，引入“改动更深”的变化。关于支持政策，所有版本都至少支持三年，每个主版本的最后一个次版本则支持五年，以满足企业对长期稳定性的需求。

Olson 强调，希望扩大维护者队伍和技术指导委员会，让 Valkey 避免成为“一家厂商的项目”。Percona 的 Ricardo Dias 等人现在已全职参与。她承认自己在最初六个月里曾精疲力竭，并认为分担责任有助于避免重蹈覆辙。Valkey 也不收集遥测数据，而是依靠用户和托管服务供应商的直接反馈。Valkey 的经历表明，只要治理开放、背后有社区支持，开源项目就可以持续发展。

## [Stack Overflow is almost dead](https://blog.pragmaticengineer.com/stack-overflow-is-almost-dead)

Stack Overflow 曾是数百万开发者常去的网站，如今却在严重衰退。根据网站自身查询工具的数据，2025 年 5 月的每月提问量已经跌到与 2009 年上线时相当的水平。这一过程分为几个阶段。从 2014 年起，版主有了更高效的工具，问题被关闭得更快，“低质量”帖子被成批删除，许多人尤其是新手觉得不受欢迎。2020 年的疫情曾暂时推高访问量，因为开发者远程办公，用上网搜索代替直接问同事。但下降趋势很快又回来了，比 ChatGPT 出现早了两年，表明问题出在网站的结构上。2021 年，Prosus 收购了 Stack Overflow。

决定性的一击来自 2022 年 11 月发布的 ChatGPT。提问量骤降，因为大型语言模型回复得更快、更礼貌，在作者看来，回答质量也相当。讽刺的是，它们正是用 Stack Overflow 自己的数据训练出来的。作者认为，眼下的问题已不是网站是否会继续衰退，而是它会何时关闭，或者何时以低得多的价格再次出售。即便如此，开发者互相帮助的需求仍会通过 Discord 服务器、聊天群组或新平台延续下去。

## [Why I use WebAssembly](https://nasso.dev/blog/why-i-use-wasm)

作者分享了选择 WebAssembly（WASM）的理由，其中最让他信服的是，它能简化应用状态管理。处理在用户设备上直接完成，应用便无需一直向服务器查询进度，省去了复杂的轮询或流式传输机制。WASM 也能利用现有的原生代码。Figma 把用 C++ 编写的矢量图形渲染器编译成 WASM，把加载时间缩短到原来的三分之一。FFmpeg 在浏览器中运行时，可以完全离线地转换文件，无需上传到任何服务器。

更重要的是，作者把 WASM 当作在多个平台间共享核心逻辑的“通用二进制格式”，Web 只是另一个需要支持的平台。他的项目 Nema Studio 是一款数字音频工作站（Digital Audio Workstation），原生版和 Web 版共用同一核心。产品分成两层。普通用户可以试用拥有约 80% 到 90% 功能的 Web 版，想深入使用的人可以下载功能完整的原生版。因为“一开始没人是常客”，Web 版消除了安装门槛，成了引导用户使用原生版的入口。作者也提到，Tauri 使用系统 WebView，无需捆绑 Chromium，因此是比 Electron 更轻量的选择。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
