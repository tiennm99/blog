---
title: "Newsletter #65"
date: 2025-12-08
tags: ["AI-Assisted", "Engineering Leadership", "Incidents", "Linux", "Build Systems", "Claude Code", "AI Coding"]
categories: ["Newsletter"]
---

*~~最近 OpenRouter 上的免费模型不太稳定，时而能用，时而用不了。正好上面还剩几美元额度，今天就抓紧用完，然后彻底转到 iFlow（直到 iFlow 也不再免费 :v）。~~ 欢迎阅读 Newsletter #65。 ~~本文由 [Claude Code](https://github.com/anthropics/claude-code)、[Claude Code Router](https://github.com/musistudio/claude-code-router)、[OpenRouter](https://openrouter.ai) 和 [Anthropic: Claude Sonnet 4.5](https://openrouter.ai/anthropic/claude-sonnet-4.5)（这回用的是“高级”模型，嘿嘿）共同完成~~*

## [Scaling Engineering Teams: Lessons from Google, Facebook, and Netflix](https://greenido.dev/2025/09/25/scaling-engineering-teams-lessons-from-google-facebook-and-netflix/)

Ido Green 曾在 Google、Facebook 和 Netflix 担任技术领导职务，累计超过十年。他认为，工程团队从 10 人扩张到 1,000 多人时，能否发展顺利取决于三件事：有条理地制定目标、把代码质量放在首位，以及主动建设团队文化。Google 的 OKR 定得很有挑战性，每个团队有 3–5 个目标，每个目标配有 2–4 个可衡量的结果。完成 60–70% 才算理想，完成 100% 说明目标定低了。代码质量方面，Facebook 要求每行代码都经过审查，代码库的每一部分都有负责人，新代码的测试覆盖率至少达到 80%。Netflix 则用 Chaos Monkey 主动制造故障（随机关闭服务器），开展故障演练，并先向 1% 的用户做金丝雀发布。

文化方面，Google 每月留出一个下午做实验。Facebook 让新员工参加为期 6 周的 Bootcamp，先在系统各处修复问题，再自己选团队。Netflix 招聘优秀人才，支付高薪，并像对待成年人一样对待他们。作者建议跟踪四项 DORA 指标，包括部署频率和恢复时间。最重要的经验是，英雄文化、手动流程和口口相传的知识，在 10 人团队里还行，到了 100 人就会变成灾难。能随团队一起扩展的是系统、文档、自动化和明确的责任归属。落实做法时要保持一致，衡量真正重要的指标，避免照搬别人的做法。

## [The Trap of Excessive AI Use](https://dpereira.substack.com/p/the-trap-of-excessive-ai-use)

《Untrapping Product Teams》的作者 David Pereira 认为，过度使用 AI 会让我们变得平庸，而不是更出色。他并不反对 AI，反对的是“凡事都要自动化”的思维：只要 AI 能做，自己就不用过问。AI 可以让我们更快，却不会让我们更明智。他指出了几种令人担忧的习惯：把排定优先级的工作交给 AI，请 AI 写产品需求文档以省去自己思考什么重要的过程，凡事读摘要而少了慢慢学习的过程，以及用 AI 生成的判断取代实际调研。批判性思考、理解人的行为和质疑假设，都得由自己来做。矛盾的是，越多人急着把一切交给 AI，仍坚持自己思考的人就越有价值。

Pereira 说起自己一些“过时”的习惯：每条消息都读，自己写邮件以便留出思考时间，每本书都读完，手写笔记，一次只做一件事。他把这些习惯视为竞争优势。AI 也有用武之地，例如加快起草会议纪要、汇总竞品功能等低价值工作的进度，探索备选方案并质疑假设，为不同受众改写信息，以及提出多个实验方案，让人更快学到东西。他的原则是“AI 可以起草，由我来决定”。任务可以委派，责任仍由自己承担。一旦让 AI 替你做决定，使用工具就变成了放弃责任。

## [How Google, Amazon, and CrowdStrike Broke Millions of Systems](https://newsletter.techworld-with-milan.com/p/how-google-amazon-and-crowdstrike)

Milan Milanović 分析了三起重大事故，说明在超大规模下，一个很简单的错误也可能演变成灾难。2025 年 10 月，DynamoDB 在 us-east-1 的 DNS 自动管理系统出现竞态条件，导致 AWS 中断 15 小时，波及 113 项服务。一个延迟的 DNS Enactor 用旧方案覆盖了 Route 53，恰逢另一个 Enactor 清理“过期”方案，导致 DNS 记录被删光。这是典型的检查与写入分离错误（TOCTOU）。DNS 约 3 小时后修复，连锁故障又持续了 12 小时。2025 年 6 月，Google Cloud 宕机约 7 小时。作为所有 API 调用入口的 Service Control 中，新代码缺少 null 检查，也没有功能开关。问题潜伏了 14 天，直到一条带空字段的策略被 Spanner 在几秒内复制到全球。

第三起事故发生在 2024 年 7 月。Channel File 291 更新触发了 CrowdStrike 内核模式解释器中的数组越界读取，导致 850 万台 Windows 机器反复重启，每台都要进入安全模式手动修复。这些事故的共同点是速度被放在安全之前，单点故障的影响范围太广，自动恢复机制本身也成了故障来源。经验是，写入数据要用原子操作，为恢复流程加上熔断器和带抖动的退避策略，用金丝雀发布做分阶段部署，在全局复制前校验数据，并像测试代码一样测试配置。

## [The Linux Boot Process: From Power Button to Kernel](https://www.0xkato.xyz/linux-boot/)

文章用易懂的方式解释了 x86 机器上 Linux 的启动过程，从按下电源键到内核开始运行。文章主要沿用传统 BIOS 的启动流程（UEFI 或其他引导程序可能跳过某些步骤）。通电后，CPU 复位到实模式，即从 8086 芯片沿用至今的 16 位模式，接着跳到位于 `0xFFFFFFF0` 的复位向量。固件已经在这里放好一条跳转到自身代码的指令。传统 BIOS 会找第一个 512 字节扇区以 `0x55` `0xAA` 结尾的磁盘。现代 UEFI 则能读取文件系统，并加载更大的启动程序。GRUB 等引导程序将内核加载到内存，填充 setup header，再把控制权交给 setup 程序。该程序会建立一个可预期的环境，包括对齐段寄存器、建立栈、清空 BSS 区域，并通过 e820 调用向固件查询 RAM 内存映射。接着切换两次模式。先进入 32 位保护模式（关闭中断、打开 A20 地址线、加载最小的 GDT 和 IDT、设置 CR0 的 PE 位），再进入 64 位长模式（设置 CR4 的 PAE 位、构建恒等映射页表、把页表地址写入 CR3、设置 EFER 的 LME 位）。

在 64 位模式下，`extract_kernel` 函数解压内核（gzip、xz、zstd 等），读取 ELF 头以确定代码和数据的放置位置。如果内核不在默认地址，它会执行重定位，随后跳转到 `start_kernel`。文章也解释了 kASLR。解压程序从空闲内存区中随机选择物理和虚拟基址，避开 initrd 等需要保留的区域，让攻击者难以猜到内核的位置。找不到合适的空间时，就回退到默认地址。文中还附有术语表，适合初学者阅读。

## [Build System Tradeoffs](https://jyn.dev/build-system-tradeoffs)

正在为 Rust 编译器开发构建系统的 jyn，以一篇概览开启了构建系统系列文章，介绍复杂项目必须考虑哪些问题。比如运行刚构建好的程序（如从集成测试调用 `cargo build`，调用发生在 `cargo test` 内）、准确跟踪依赖、交叉编译（需要目标平台的编译器、标准库和链接器）、选择动态链接或静态链接，以及确保构建可复现，以便安全地使用缓存。作者认为，最常见的错误是把配置强塞进一门专用语言。所谓“声明式”构建只是个幻象。应该用真正的编程语言编写构建逻辑，再把构建图序列化成 Ninja 之类的精简格式。

跟踪依赖有四种做法。手动声明即使有 `gcc -M` 这样的编译器功能辅助，仍然容易出错。每次从头构建都能得到正确结果，但开销很大。Bazel、Buck2 和 Nix 等采用封闭式构建（hermetic build），只允许使用明确声明的输入，因此可以使用远程缓存。Tup 和 Ekam 等采用跟踪式构建（tracing），通过跟踪系统调用自动发现依赖，无须事先声明，但基本上只能在 Linux 上运行，规模一大，就会因为无法预先知道构建图而遇到困难。作者总结，优先保证正确性总要有所取舍。把跟踪式构建和封闭式构建结合起来似乎是最好的办法，用常规编程语言编写构建规则再序列化为构建图，其缺点也少得出人意料。

## [How I Use Every Claude Code Feature](https://blog.sshh.io/p/how-i-use-every-claude-code-feature)

Shrivu Shankar 总结了自己如何使用 Claude Code 几乎所有的功能。最重要的基础是根目录里的 `CLAUDE.md`，也就是智能体的“宪法”。在公司里，他把文件大小控制在 13 KB，只写入至少 30% 的工程师会用的工具。他建议先根据 Claude 常犯的错误设立约束，省去编写手册的工夫。文档直接用 `@` 嵌入会占用大量上下文，应当避免。写明禁止事项时，也要给出替代办法。面对 200k token 的上下文窗口，他觉得 `/compact` 难以控制，因此平时用 `/clear` 配合自定义命令 `/catchup` 重新读取改过的文件，或让 Claude 把进度写入 `.md` 文件，再开启新会话。他认为自定义子智能体会隐藏上下文，并把人类的工作流程强加给智能体，所以不使用它们。他让主智能体通过 `Task(...)` 自行创建自己的副本，并把这种架构称为“Master-Clone”。

Hook 对企业代码库很重要。测试没通过时，可以用 Hook 阻止提交，再配上只给建议、不阻塞的 Hook。要避免在写文件时阻塞智能体，以免它做到一半就乱了头绪。他和 Simon Willison 一样，认为 Skills 可能比 MCP 更重要，因为 Skills 将“编写脚本”这一层正式纳入工作流程，是在单次提示和工具调用之后的下一步。MCP 则应只用作 Playwright 等有状态环境的安全访问入口。他认为最被低估的功能是 GitHub Action，它让人能完全掌控容器，提供严格的沙箱，还能保留完整日志，以便定期分析并改进 `CLAUDE.md` 和工具。

## [If you don't tinker, you don't have taste](https://seated.ro/blog/tinkering-a-lost-art)

seatedro 将“折腾”视为一种终身学习的方法，也就是动手调整小东西，让它们变得更好。作者曾尝试各种事情，从吉他、美术到武术，却没有在编程上这么折腾过。这个习惯养成得比较晚，如今已是作者学习方法的核心，作者也后悔没早点开始。折腾可以是花几个小时调游戏里的鼠标灵敏度，只因为喜欢就花好几天配置 Linux 窗口管理器，或拆开机械键盘更换键帽、试用不同的轴。有人做事是为了实现目标，有人只是因为喜欢，理想状态是把两者结合起来。作者引用 @ludwigABAP 的说法，折腾完就丢掉，本身也是练习。练习应该是临时的、探索性的，而且要常做。

在作者看来，能直接在命令行使用 Git，不依赖 GitHub Desktop，或是知道 vim 的快捷键，都应该算是基本功，而不是什么稀罕的本事。但折腾也要有个度，作者上次修改 neovim 配置已经是六个月前了。仅用一周，作者就第一次写了 GLSL 片段着色器、Rust 过程宏、C++ 模板和一个 Swift 应用，还用上了 Helix 编辑器，尽管这些事其实都没必要做。文章的核心是，“品味”，也就是分辨平庸与出色的能力，只有在广泛尝试、留下喜欢的东西并舍弃不合适的东西之后才能形成。所以，每天都要质疑惯例，动手试验，试着把东西弄坏。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![10 Key Data Structures We Use Every Day](https://substackcdn.com/image/fetch/$s_!Fxka!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60f07f90-6f22-4b1f-ab2e-d98e8ccc755a_3000x3900.png)
![IP Address Cheat Sheet Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Nizo!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fffa24eaf-4fc7-4278-a0df-faddb41c765f_2048x2662.png)
![Which Protocols Run on TCP and UDP](https://substackcdn.com/image/fetch/$s_!ZdF6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fef416976-ae0f-48f5-86e1-0189c0b9be88_2360x2664.png)

**评价：** *哎呀，正在处理最后一个 URL 就碰到限额了。起初还剩 2 美元（约 52,000 越南盾），结果只处理了 7 个 URL，算下来每篇约 7,500 越南盾。还挺贵的哎 :v 而且结果我也不太满意，英文还是用得太多，看看最后一篇就知道了。也可能是我的 AGENTS.md 有问题，回头我再优化一下。反正我的目的已经达到了，赶紧用完付费额度，又能回去用免费的了 :v 下次发文再见 :D。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
