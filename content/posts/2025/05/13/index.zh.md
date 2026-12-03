---
title: "Newsletter #26"
date: "2025-05-13"
tags: [ "AI-Assisted", "Software Design", "Java", "Structured Concurrency", "Git", "Local Development", "AI Agents" ]
categories: [ "Newsletter" ]
---

*欢迎阅读 Newsletter #26。*

## [The Philosophy of Software Design – with John Ousterhout](https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design)

在这期 The Pragmatic Engineer 播客中，斯坦福大学教授、《A Philosophy of Software Design》作者 John Ousterhout 解释了软件设计为什么在 AI 时代更加重要。他把现在的 AI 代码生成工具比作“战术龙卷风”（tactical tornado）。它们生成代码很快，也容易留下技术债，而高层设计仍需要人来思考。他认为，软件设计的本质是分解，把复杂系统拆成可独立构建的小单元。他还建议“设计两次”，也就是在敲定方案前总要再考虑另一种方案，因为第二种往往好得多。

Ousterhout 的许多看法与 Robert Martin 的《Clean Code》一派不同。他认为，除非是在修复 bug，否则 TDD 容易让开发者把注意力放在细枝末节上，忽视整体架构。方法拆得太细会增加接口的复杂度，因此应优先采用接口简单的“深模块”。他也认为，需要用注释说明接口和成员变量的含义。在斯坦福，他像教写作一样教软件设计，仔细评审代码，并比较不同学生的作业。目前，他正通过实现 Homa 传输协议为 Linux 内核做贡献。这期播客值得初级开发者听一听。

## [20 years of Git. Still weird, still wonderful](https://blog.gitbutler.com/20-years-of-git)

Git 迎来 20 周年之际，GitHub 和 GitButler 的联合创始人 Scott Chacon 回顾了这一工具的发展历程。2005 年，Linus Torvalds 创建了 Git，把它当作一个“笨拙的内容追踪器”，用来改善 Linux 内核社区借助补丁和 tarball 文件协作的方式。第一次 commit 只包含 `write-tree` 和 `commit-tree` 等七个底层工具，对用户一点也不友好。早期的 Git 主要是底层“管道”（plumbing），易于使用的外层界面（porcelain）则由 Cogito 等 shell 脚本套件提供。不少常用命令就这样逐渐形成。最初的 `git log` 只是个三行脚本，把 `git-rev-list` 的输出传给分页器。“rebase”的概念则源于 Junio 和 Linus 在 2005 年关于工作流程的交流。

作者也分享了个人经历。在编写教程并参与创立 GitHub 之前，他曾用 Git 给广告屏幕分发内容，恰好符合 Git 最初的设计理念。还有一个有趣的细节，名为“octopus merge”的合并策略为 GitHub 的吉祥物 Octocat 提供了灵感。20 年后，Git 已在软件开发行业占据主导地位，却仍保留着“古怪而出色”的特色，命令语法与众不同，底层架构却很强大。

## [A Modest Critique of Optional Handling](https://mccue.dev/pages//4-5-25-optional-critique)

Ethan McCue 分析了许多 Java 开发者在重构原本返回 `null` 的方法时，如何用错了 `java.util.Optional`。在作者看来，`Optional` 最适合用在流式操作链和 API 设计中，把它当作 `null` 的全面替代品并不合适。常见建议是避开 `.isPresent()`/`.get()`，改用 `.map()` 或 `.ifPresent()` 等方法。但一旦需要处理受检异常、同时组合多个 `Optional` 值，或在 lambda 内修改局部变量，就会遇到麻烦。嵌套调用 `.ifPresent()` 也会加深缩进，使代码更难读。

作者提出的办法很简单，用 `.orElse(null)` 把 `Optional` 转成可空的局部变量，再按传统方式做空值检查。这样，静态分析工具更容易追踪局部变量，受检异常也不再构成障碍，值可能缺失这一点仍在各个使用处清晰可见。文章给出了多种具体的转换示例，也提醒初级开发者优先选择清楚、好维护的写法，避免机械套用“别用 .isPresent/.get”的规则。

## [Project Loom: Structured Concurrency in Java](https://rockthejvm.com/articles/structured-concurrency-in-java)

Rock the JVM 的 Riccardo Cardin 写了一份关于结构化并发（structured concurrency）的详细指南。这项能力属于 Project Loom，在 Java 23 中需要用 `--enable-preview` 启用。文章先指出传统 `ExecutorService` 用法的弱点。父任务失败后，子任务仍可能继续运行，造成线程泄漏和资源浪费。结构化并发让代码的语法结构如实反映并发执行的结构，所有子任务都必须在父任务离开其作用域前结束，从而解决这个问题。

文章的核心是 `StructuredTaskScope` 类。它实现了 `AutoCloseable`，可用于 try-with-resources。`fork()` 用来创建子任务，`join()` 按作用域的策略等待，`shutdown()` 则请求中断尚未完成的任务。取消是协作式的，关闭作用域时，父线程仍会等待子任务结束。作者以一个调用 GitHub API 的客户端为例，并行获取用户信息和代码库列表，并使用内置的 `ShutdownOnFailure` 和 `ShutdownOnSuccess` 策略。随后，文章演示如何继承 `StructuredTaskScope` 并重写 `handleComplete()` 来定义自己的策略，再利用协作式线程中断机制实现 `par()`、`race()`、`timeout()` 等辅助函数，以及嵌套的父子任务树。这篇指南适合用来了解怎样用现代 Java 编写更安全、更易懂的并发代码。

## [Go's HTTP Server Patterns in Java 25](https://mccue.dev/pages/4-5-25-go-http-server)

Ethan McCue 用 Java 25 构建了一个简单的 wiki 应用，展示现代 Java 也能用和 Go 很相似的方式编写 HTTP 服务器。应用允许创建、查看和编辑页面，并以文本文件保存它们。基础是 JDK 内置的 `jdk.httpserver` 模块，再搭配几个库。`dev.mccue.jdk.httpserver` 提供 `Body` 抽象，让返回响应的写法更简洁。JMustache 用来把 HTML 界面与 Java 代码分开，`dev.mccue.urlparameters` 则用来解析表单数据。

作者用一个 `Page` record 表示页面，通过 `save()` 和 `load()` 保存和读取它们。他还为查看、编辑和保存页面分别编写处理程序，用户打开尚不存在的页面时，则用 302 状态码重定向。这篇文章展示了怎样用标准库和几个小型库搭起简单的 Web 应用，省去重量级框架。作者建议生产环境考虑使用 Jetty 这样的服务器。还要区分 `jdk.httpserver` 中的 HTTP/HTTPS API 与 `SimpleFileServer` 和 `jwebserver` 工具。JDK 文档把测试、开发和调试列为简单文件服务器的用途，这一限制并未加在整个 API 上。

## [Java is dying and it paid off my mortgage](https://alyosha.net/posts/java-is-dying-and-it-paid-off-my-mortgage/)

Alyosha 回顾了自己还是一名初级 Java 开发者时的担忧。在 Hacker News 或 YouTube 上，比起 JavaScript 等热门技术，Java 几乎没有存在感。作者担心自己把职业前途押在一门快过时的语言上。但真正踏入就业市场后，情况恰好相反。Java 岗位的薪酬和福利领先，而且很多来自仍在默默用 Java 运行系统的稳定企业。

作者认为，Java 已进入成熟技术的阶段。网上谈得少，实际创造的价值却很多。它被视为“不时髦”，恰恰让开发者供给减少，从而推高了薪酬待遇。凭借 Java 技能，作者买了房，也负担起了房贷。给初级开发者的启示是，网上的声量无法反映真实的市场需求。掌握一个扎实的平台，即使没有光环，也可能比追赶潮流带来稳定得多的职业生涯。

## [.localhost domains](https://inclouds.space/localhost-domains)

Charles Chamberlain 分享了在个人电脑运行多个 Web 应用时，如何省去记住 `localhost:4333` 和 `localhost:5050` 等一堆端口的麻烦。可以为每个应用分配一个好记的 `.localhost` 域名，例如 `inclouds.localhost`。macOS 上的设置分三步。先用 launchd 把各应用作为后台服务运行，让它们分别监听独立端口。然后在 `/etc/hosts` 中添加一行，把域名指向 `127.0.0.1`。最后用 Caddy 做反向代理，把各域名的请求送到对应端口，并由它处理内部 TLS 加密和 gzip、zstd 压缩。下面是一个运行在 5050 端口的应用的配置示例。

```bash
# /etc/hosts
127.0.0.1 inclouds.localhost

# Caddyfile
inclouds.localhost {
    reverse_proxy localhost:5050
    tls internal
    encode gzip zstd
}
```

作者承认，手动修改多个配置文件仍较繁琐，希望把整个过程简化成一条安装或卸载命令。也有读者建议用 dnsmasq 管理 DNS，让做法更简洁。这个小技巧能让本地开发环境更有条理，尤其是在同时处理多个项目时。

## [AI 50: AI Agents Move Beyond Chat](https://sequoiacap.com/article/ai-50-2025/)

![](https://sequoiacap.com/wp-content/uploads/sites/6/2025/04/ai-50-2025.png)

Sequoia Capital 的 Konstantine Buhler 分析了 2025 年 AI 50 榜单，指出了一项显著变化，AI 正从回答问题走向直接完成工作。借助智能体（agent）和推理模型，上榜公司能处理整个业务流程，让 AI 成为企业中能实际采取行动的工具。典型例子包括 Harvey，能承担从文件审查、起草到案情分析的整套法律工作流程。Sierra 能自动化客服，Cursor 则能根据自然语言描述做出完整的软件功能。

文章也强调了把 transformer 模型与硬件结合的机器人浪潮。Figure AI 用新的 Helix 模型制造人形机器人，Skild AI 则在开发可供不同机器人共用的基础模型。Nvidia 估计这是一个价值 50 万亿美元的机会。作者视 2025 年为转折点，AI 开始承担真正有价值的工作。他预计，到 2026 年，面向普通用户的 AI 应用将大量涌现，自动管理日程、预订旅行票务或整理文件。企业中正在发生的进步，也将逐步进入日常生活。

## 来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Cheatsheet On OOP Design Patterns](https://substack-post-media.s3.amazonaws.com/public/images/65279cf0-3266-445d-852b-a45d6ac9afa4_2250x2862.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
