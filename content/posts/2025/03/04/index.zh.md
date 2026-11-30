---
title: "Newsletter #5"
date: 2025-03-04
tags: ["AI-Assisted", "Newsletter", "Java", "Reliability", "Soft Skills", "Engineering Career", "AI Coding"]
categories: [ "Newsletter" ]
---

*大家好，上周末 MiTi 有点懒，没发文章。欢迎阅读 Newsletter #5。*

## [5 Advanced Java Reflection Techniques for Dynamic Programming](https://dev.to/nithinbharathwaj/5-advanced-java-reflection-techniques-for-dynamic-programming-4ph1)

文章介绍了五种围绕 Java 反射 API 的进阶技巧。反射 API 让程序在运行时检查和改变类、接口及对象的结构和行为。第一种技巧是访问私有成员。用 `getDeclaredField()`/`getDeclaredMethod()` 获取 `Field` 或 `Method`，再调用 `setAccessible(true)` 跳过访问检查。这在测试或处理旧代码时有用，但容易破坏封装，而且仍受 Java 9 起引入的模块系统约束。第二种技巧是在运行时只知道类名的情况下，借助 `Class.forName()` 和合适的构造函数动态创建对象。这是插件系统的基础，也符合开闭原则（Open-Closed）。第三种技巧是结合自定义注解和反射，把元数据附到代码上并在运行时处理，比如每次调用方法时都记一条日志。框架也借此实现数据校验、依赖注入和 ORM。第四种技巧是用 `Proxy` 类为接口创建动态代理，在无需修改原有类的情况下加入日志记录、事务管理和访问控制等横切功能。最后一种技巧是用 ByteBuddy 之类的库在运行时操作字节码。这不属于反射 API。它可以创建子类来拦截所有方法调用，也能用于类，而非局限于接口。

这些示例展示了构建扩展、处理元数据以及增加日志记录等行为的思路。不过，`setAccessible(true)` 仍受模块系统约束，无法保证能访问所有私有成员。注解本身也无法拦截所有调用，示例需要编写代码来读取注解并主动调用方法。JDK 的 `Proxy` 通过接口工作。ByteBuddy 的示例则创建子类，拦截可重写的方法。需要灵活性时，这些机制很有用，同时也要考虑封装、可维护性和运行开销。

## [Mistakes You Apparently Just Have to Make Yourself](https://medium.com/@mcfunley/mistakes-you-apparently-just-have-to-make-yourself-cc2dd2bfc25c)

Dan McKinley 总结了一些他称为“无法传授的知识”的错误。无论别人劝过多少次，人们还是得自己“摸一下热炉子”才相信它烫。清单罗列了业内一些耳熟能详的想法。代码太糟糕了，必须从头重写。软件难以管理，增加运维复杂度就能改善。问题以前没人遇到过，得用最新技术。增加几次网络调用，系统不知怎么就会更快。运维一个系统和开发一个开源项目是一回事。给命令行工具自己写个封装就能增加价值。编程会花掉大部分精力。功能测试完全靠得住。直接用版本控制工具部署代码。逻辑上要隔离，物理上也必须隔离。行政流程能解决一切，或者什么都解决不了。两个团队用了同一个名词，就该共用代码。

最后一条带着自嘲。人人都以为自己是第一个犯下这 13 个错误的人，还觉得作者说的正是自己。文章最后幽默地给作者的创业公司 Skyliner 打了个广告，把它比作一件防止你伤到自己的“束缚衣”。对刚入行的开发者来说，每次要做重大架构决定之前，这份清单都值得重读一遍。

## [Service Reliability Mathematics](https://addyosmani.com/blog/service-reliability/)

Addy Osmani 认为，服务可靠性经常被简化为一个百分比，实际情况要复杂得多。即使每年的停机总时长相同，一次持续 8 小时的故障，也会造成和 480 次各持续一分钟的故障截然不同的后果。高峰期中断 5 分钟，损失可能超过用户少时中断一小时。每多一个 9，所需的工程投入和运维复杂度就会成倍增加。做到 99.9%（每年约 8 小时 46 分钟的停机时间），在一个区域内部署并配备基本的故障切换机制，可能就够了。达到 99.99% 通常需要多个区域和自动故障切换。要达到 99.999% 或更高，则要在各层提供冗余，并进行实时监控。这些数字还隐含了几个假设，即故障均匀分布、彼此独立且总能被发现，并且没有考虑部分功能退化或连锁故障。一个响应慢到 500 毫秒的服务仍会被计为“运行中”，却几乎没法用。

追求可靠性总要在开发速度和稳定性、成本和冗余程度之间做取舍，还要考虑团队的故障值班负担。工程师可以先问，哪些故障真的会影响业务，再决定是否值得多争取一个 9。现在的趋势是使用错误预算（error budget）、服务级别目标（SLO，Service Level Objectives）和衡量用户体验的指标，稳定地提供价值，同时维持可持续的工作节奏。

## ~~[How to write a good design document](https://grantslatton.com/how-to-design-document)~~

~~《How to Design Document》这篇文章就如何写出有效的设计文档给出了一些实用建议。作者认为，设计文档是一份技术报告，用来概述在现有取舍和约束下实现一个系统的策略。它的主要目标是让读者相信，尤其是让作者自己相信，这个设计是当前情况下的最优解。~~

~~作者把编写设计文档比作写数学证明。要达到最佳效果，文档需要像代码一样组织得当。写作者应确保每句话都和上下文衔接，而且容易理解，避免写出一团乱麻的设计文档。目标是让读者顺理成章地理解方案，即使方案背后有许多复杂的思考。~~

~~文章还强调，要了解读者在想什么，并预判可能出现的反对意见。另外，读者的注意力有限，编辑时应删掉所有多余的字词。作者建议通过评审其他文档来练习，并把想法提炼成简短的推文。~~

~~最后，文章建议把文档组织成条目列表，每一条都能用一句话概括。复杂细节可以放进脚注，让正文的思路保持连贯。~~

## [Picking your battles when you are hyper-rational](https://newsletter.weskao.com/p/picking-your-battles-hyper-rational)

Wes Kao 分享了逻辑性很强的人（hyper-rational）常见的一种习惯。他们忙着证明自己“技术上没说错”，却失去了实际效果，赢了小仗却输了整场战争。她用两封差点发出去的邮件来说明。第一个例子里，一位招聘人员约她“今天上午”通电话，但 Wes 那边已经快 13 点了。她直接确认了时区，并给出几个有空的时间段，迅速敲定日程，省去了逐一列举时区的各种解读。第二个例子里，客户的财务部门告诉她无需在付款系统中填写信息，尽管这个系统刚发过邮件让她填写。她差点写下一大段解释自己为什么会弄错，最后只发了一句谢谢对方澄清。

这里的教训是，别急着表明自己看出了情况的每一处细微之处，也别挑别人的用词。这既耗费时间，也容易让你看起来像是在找麻烦。发送解释之前，先问问自己，这能让大家离目标更近吗？它对读者有用，还是只证明你在一个无关紧要的点上是对的？它是在推进对话，还是在满足自己的自尊心？有些误会当然需要澄清，但遇到小事，最好放过去，把注意力留给主要目标。

## [Measuring Programmer Influence, Kinda Sorta](https://tidyfirst.substack.com/p/measuring-programmer-influence-kinda)

Kent Beck 问，数据能告诉我们谁在大团队里贡献最多吗？如果你需要一个确定的结论，他坦言数据做不到。数据只能提示一些可能的影响范围。他开篇就警告，你第一次用这些数字来发奖金、决定晋升或解雇，也将是它们最后一次值得信赖的时候。他分析了 React 项目的 Git 历史，发现每个人创建的文件数、每个文件被修改的次数都呈帕累托分布。多数人只创建一个文件，少数人则创建几百甚至几千个。把一个人创建的文件数和别人修改这些文件的次数放在一起，图表呈现出明显的趋势。位于右上角的人创建了别人会继续在其上开发的东西，因此可能具有较大的影响力。

他认为，这些数据适合用来了解自己相对于同事的位置、寻找可以请教的人，以及发现实际影响力超出其职权的人。把指标和奖金、考核指标、晋升或解雇挂钩，就用错了地方。数据本身也有限制。许多重要的贡献无法用数字衡量，参与项目时间长的人自然得分更高。文章最后提醒读者，始终记得真正的目标是产生影响，也要反复核查结果，因为用数据编程也是编程。

## [Building personal software with Claude](https://blog.nelhage.com/post/personal-software-with-claude/)

Nelson Elhage 讲述了用 Claude 将 Emacs 的 obsidian.el 包部分移植到 Rust 的经历。运行时间缩短了 1,000 多倍（在一个具体案例中，从 90 秒缩短到约 15 毫秒），他本人几乎没写一行代码。问题出在 `obsidian-update` 函数。它用 elisp 重新扫描整个笔记库，运行得越来越慢。只用一条提示词，Claude 就读了约 1,000 行 Emacs Lisp，找出约 200 行相关代码，接着写了一个以 JSON 输出元数据的 Rust 程序。代码第一次就编译通过，运行结果也正确。Claude 随后又编写了一段 elisp，用“advice”机制给 obsidian.el 打补丁。整个过程只遇到一个小错误，很快就修复了。整个项目大约花了一下午。虽然作者在 Anthropic 工作，他原先也只期待 Claude 能当一个更好用的 Stack Overflow。

这次经历让作者有了几点体会。围绕 LLM 的工具和界面还跟不上模型的实际能力。他也发现，自己会自然地沿着清晰、易于测试的接口来切分问题，由人负责拆解系统，Claude 来做“中间”的工作。最重要的是，如今编写代码的成本比以往都低，而深入理解、架构和好的设计反而更加珍贵。也许把代码写得容易删除会变得很重要，需要时就能让 LLM 从头重写。Claude 能接手那些枯燥的工作，也让他重新找回了给自己写小软件的乐趣。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![Git vs GitHub](https://substack-post-media.s3.amazonaws.com/public/images/1112c07d-db40-484e-917b-0071ed7cf354_1280x1532.gif)
![A Cheatsheet on Database Performance](https://substack-post-media.s3.amazonaws.com/public/images/5fd8bdda-52dd-454f-be79-ad548f17810b_1280x1557.gif)
![18 Common Ports Worth Knowing](https://substack-post-media.s3.amazonaws.com/public/images/35ae3f82-afa0-47b9-a2a0-58b6c6d8cfb1_1280x1476.gif)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
