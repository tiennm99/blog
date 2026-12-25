---
title: "Newsletter #160"
date: 2026-12-21
tags: ["AI-Assisted", "AI Agents", "Security", "Go", "Rust", "Java", "Performance"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #160。*

## [Your agent is not production-ready until it can recover](https://arpio.io/https-arpio-io-your-agent-is-not-prodution-ready-until-it-can-recover/)

当 AI Agent 成为客户支持的第一道防线时，它就不再是实验项目，而是绑定了服务等级协议的生产基础设施。文章通过一家虚构的 B2C 企业 Digitata 使用 Amazon Bedrock AgentCore 结合 Knowledge Base、Guardrails、AgentCore Memory 以及 ECR、S3、OpenSearch Serverless、IAM 和 VPC 构建客服 Agent 的场景，指出了上线前最大的缺口：目标恢复时间（RTO）为 1 小时的灾难恢复能力。

许多团队以为把所有配置写进 Terraform 就足够了，但基础设施即代码只能重建资源外壳，无法带走内部的状态数据。为了手工搭建恢复方案，Digitata 必须处理五条工作线：重构不依赖区域和账号的 IaC、搭建 Kinesis 管道备份对话记忆、同步 ECR 容器镜像和 S3 文档并权衡 OpenSearch Serverless 向量重建成本、按依赖顺序编写恢复脚本以及定期演练。更令人担忧的是勒索软件攻击，因为常规复制会如实同步损坏或被删除的数据。文章介绍了自动化方案 Arpio：扫描整个 AWS 环境和 Agent 的依赖关系，将历史恢复点保存在生产凭证无法触及的隔离账号中，支持 15 分钟 RPO 和 15 分钟 RTO，并允许随时在隔离环境中演练。

## [EDG is open source.](https://edgcpp.org/)

在作为业内唯一生产级商业 C++ 源码到源码转换前端走过三十年后，EDG 于 2026 年 9 月 30 日在 `github.com/edgcpp/compiler` 正式开源。为了向用户社区长期保持技术质量，EDG 转入非营利组织 The C++ Alliance 的赞助下运作；该组织自 2024 年起负责 Boost 库的财政赞助，并拥有直接向 LLVM 和 Clang 贡献代码的编译器工程师团队。

新的开发模式在同一个代码仓库中沿三条轨道推进：社区通过拉取请求提交修复和新特性，由资深 EDG 开发者评审；The C++ Alliance 的工程师持续维护并立即公开修复；大型功能采用集体众筹资助机制，让企业可以通过资金而非投入自有工程师来支持开发，完成后同时面向所有人发布，不存在提前访问特权。由 John Spicer 担任主席并包含社区志愿者的财政赞助委员会（FSC）负责监督代码评审与优先级，而编译器核心、支持的 C++ 标准以及联系人保持不变。

## [Announcing Rust 1.99.0](https://blog.rust-lang.org/2026/10/01/Rust-1.99.0/)

Rust 团队发布了稳定版 1.99.0，通过 `rustup` 安装的用户可直接运行 `rustup update stable` 升级。本次发布的最大亮点是稳定了使用 `"C"` 和 `"C-unwind"` 约定定义 C-ABI 可变参数函数的能力。此前 Rust 只能调用 `libc::printf` 等外部可变参数函数，如今开发者可以通过与 C 的 `va_list` 兼容并受 `VaArgSafe` trait 类型安全保护的 `VaList` 直接在 Rust 中编写，同时也支持为其他 ABI 使用内联汇编定义裸可变参数函数。

此外，Rust 1.99.0 通过三个新稳定的函数确定了从裸指针获取 `Sized` 和非 `Sized` 类型大小与对齐方式的安全要求：`Layout::for_value_raw`、`mem::size_of_val_raw` 和 `mem::align_of_val_raw`。标准库中 `Box::leak` 及其他 `leak` 函数的文档也已更新，建议不要再将泄漏的内存重新释放，因为这会与编译器优化及即将稳定的自定义分配器冲突，推荐改用 `Box::into_non_null` 或 `Box::into_raw`。该版本还稳定了 `Box<[T; N]>` 的 `IntoIterator`、`VecDeque::retain_back`、`Vec::into_parts`、`Vec::from_parts`、`String::from_utf8_lossy_owned` 以及设置文件时间戳的 `std::fs::set_times` 等实用 API。

## [(Post-Quantum) Cryptographic Right Answers](https://words.filippo.io/right-answers/)

延续 Colin Percival（2009）、Thomas Ptacek（2015）以及 Latacora（2018、2024）的密码学最佳实践传统，Filippo Valsorda 在 2026 年初后量子迁移时间表大幅提前、共识截止期定在 2029 年的背景下，全面更新了推荐清单。对称密码依然安全，因为 Grover 算法在 128 位及以上密钥长度下不构成实际威胁，但所有非对称方案都已改变。除了选用内存安全语言外，作者还加入了 2026 年的新原则：让你负担得起的最佳大语言模型帮忙审查密码学漏洞。

在对称密码方面，云上应使用 KMS，本地则选用带随机 nonce 的 XAES-256-GCM 或 XChaCha20Poly1305；超过数兆字节的数据应使用 Cobblestone-128 等认证分块方案。对称密钥选 256 位，对称签名对原始字节串使用 HMAC-SHA-256，哈希继续用 SHA-2 并在多字段哈希时配合 SequenceHash，随机 ID 从操作系统 CSPRNG 生成 32 字节，密码哈希选用 Argon2id（`m=64 MiB, t=2, p=1`）或 scrypt，但更建议直接转向 passkeys。在非对称领域，密钥交换必须升级到 X25519+ML-KEM-768 以抵御“先截获后解密”攻击，非对称加密选用带 X-Wing 的 HPKE 或使用 `age1pq` 密钥的 `age`，数字签名则从 RSA 或 Ed25519 转向 ML-DSA-44。最后，传输安全优先选择云端 ALB/NLB 或 rustls、Go 的 `crypto/tls`、BoringSSL、AWS-LC 和 s2n-tls 而非 OpenSSL，在线备份则建议用 `restic` 替代 Tarsnap。

## [38 things we've learned about building AI products](https://newsletter.posthog.com/p/38-things-weve-learned-about-building)

在打造了 10 款服务近 10 万月活用户的 AI 产品（包括 PostHog AI、自动安装向导、Replay Vision 和 Scouts）之后，PostHog 总结了 38 条实战经验。首先，并非所有场景都适合硬塞 AI，因为可能拖慢速度且不稳定；为 AI 构建 MCP 服务器往往更有效，PostHog 的 MCP 服务器日活用户已是 PostHog AI 的 5 倍。最好的切入点是重复性任务或 SQL 等专业语言：自动安装向导将两小时的配置缩短至约 8 分钟，付费转化率提升 5 倍，激活速度翻倍。

在架构层面，护城河在于上下文与数据，而不是一年内已更换三次的编排框架。应构建深度融合的系统而非外挂助手，允许 Agent 在沙箱中执行代码，将流程封装为技能包，并赋予其与真实用户相同的操作权限。可靠性永远重于炫酷能力：从第一天起就要建立 LLM 可观测性，核算单位成本，避免滥用无法共享缓存的子 Agent，用具体示例代码替代冗长文档，并防范提示词注入。最后，从小数据集开始做评测，透明展示每一步执行过程，设计面向审批与撤销的界面，因为做好产品的核心原则永远不会过时。

## [Faster Fourier Transforms](https://www.argmin.net/p/faster-fourier-transforms)

Ben Recht 剖析了 OpenAI 数学论文库中一项引人注目的声明：号称发现了一种比 1965 年经典 Cooley-Tukey 算法更快的傅里叶变换算法。作者先回顾了 FFT 在数字信号处理中的价值：相比直接计算所需的 `n²` 次运算，Cooley-Tukey 的递归分治法只需不到 `5 n log₂ n` 次运算，在 `n = 1,000` 时提速 20 倍，在 `n = 1,000,000` 时提速 10,000 倍。由于学界一直试图突破 `log n` 系数，OpenAI 给出的略小渐近上界很快引发关注。

深入检查后，Ben Recht 指出这正是 Richard Lipton 和 Ken Regan 所称的“银河算法”。大 O 记号只关心 `n` 趋于无穷时的增长率，却隐藏了惊人的常数：OpenAI 结果在 `N = 10¹²` 时的估计常数高达 `10¹⁰⁰`，意味着即便 `n = 10¹⁰⁰`，Cooley-Tukey 依然快 `10⁹⁹` 倍。更严重的是，论文的计算模型假设计算机能在单次运算中存储并精确相乘幅值超多项式增长的复数，这在现实中完全不可能，因为所需内存呈指数级膨胀。作者援引 Jacques Morgenstern（1973）以及四十年后 Nir Ailon 的定理，说明不付出巨大系数或严重数值不稳定的代价就无法突破 `n log n` 下界，进而批评了脱离真实计算机的理论计算机科学文化，以及 AI 对这种形式主义风气的放大效应。

## [Native Desktop Themes for Production Apps](https://dev.to/codenameone/native-desktop-themes-for-production-apps-4nfa)

真正的桌面应用绝不只是把手机控件放大：对话框需要独立窗口，标题栏、滚动条和键盘焦点也必须符合操作系统的使用习惯。在每周系列文章的收官篇中，用单一 Java 或 Kotlin 代码库构建跨平台应用的开源框架 Codename One 宣布将 Fluent（Windows）、Aqua（macOS）和 Adwaita（Linux）三套原生桌面主题正式投入生产，完整支持浅色与深色模式，并已应用于 Codename One Settings 工具自身。

在 JavaSE 构建中，开发者只需添加 `desktop.themeMode=native`（或 `auto`）构建提示即可自动匹配宿主系统主题，或直接指定某套主题，不设置时则沿用旧样式以免破坏现有应用；独立的原生 macOS 端口已默认启用 Aqua。应用在 `theme.css` 中通过 `cn1-derive` 继承 `TextField`、`RaisedButton`、`GroupBox` 等原生组件角色，在 `Container` 中放置编译器回退变量，仅在 `#Constants` 中覆盖浅色与深色模式的品牌色。新主题启用了 `defaultNativeWindowModeBool`，让 `Dialog` 在真正的操作系统窗口中打开，同时上下文菜单和下拉框仍保持弹出行为；打包后默认使用原生标题栏，并细化了交互式滚动条以及贴合各平台的悬停状态。作者建议立即在包含长标签、校验错误和对话框的真实界面上进行测试，以尽早发现布局问题。

## [Code Review: When Checkout Success Still Breaks Inventory](https://dev.to/lukman-ss/code-review-when-checkout-success-still-breaks-inventory-3ok3)

结账流程可能在扣减库存后返回成功却根本没创建订单，或者在库存仅剩一件时卖出两次。文章基于 Lab 09 中对比 `CheckoutNaive` 与 `CheckoutImproved` 的 Go 代码，提出了一套代码评审优先级顺序：业务需求、变更行为、故障模式、影响范围、最小可行修复以及测试证据，而不是在库存与权限面临风险时急着讨论变量命名。

文章结合源码与测试集深入拆解了六项技术发现。第一，旧版在循环中扣库存并忽略创建订单的错误；改进版将库存预留与订单创建放进同一个原子事务，出错时整体回滚。第二，内存互斥锁本身无法阻止超卖，除非像 SQL 子句 `AND stock >= $1` 那样校验剩余库存，而 `-race` 标志只能发现数据竞争，无法保障业务不变量。第三，防重放需要按用户隔离的状态机占坑机制（`PROCESSING`、已完成、冲突）而非简单查键，且当前请求哈希尚未包含购物车内容。其余三项发现分别涉及校验购物车归属权限、批量查询商品以消除 N+1 问题，以及业务事务提交后若幂等完成标记或发送通知失败所产生的原子性缺口。作者提醒这只是内存教学模型，评审时必须分清模拟测试真正证明了什么。

## [Porting MIKE, a fast and compact post-quantum non-interactive key exchange, to Go with Assembly & SIMD](https://dw1.io/blog/2026/10/09/mike-for-go/)

Dwi Siswanto 分享了将 2026 年发布、基于椭圆曲线同源的后量子非交互式密钥交换协议 MIKE（Module Isogeny Key Exchange）移植到 Go，并将性能优化到超越原作者手写汇编 C 实现的全过程。与需要来回发送密文的 ML-KEM 不同，MIKE 类似 X25519，双方只需公开一次公钥即可各自算出共享密钥，非常契合 Noise、WireGuard 和 Signal 的 X3DH 等协议。在 NIST 一级安全强度下，MIKE 的公钥仅 80 字节，远小于 SWOOSH 的 220 KB，速度也远胜 CSIDH。

最初的纯 Go 版本贴合 `crypto/ecdh` API，在全部六组参数上通过了 Rust 参考实现测试，速度仅慢约 1.2 倍。由于泛型导致每次计算共享密钥产生约 90,000 次堆分配，且三分之一时间耗在类型分派上，作者改为按每个素数生成独立代码。随后在 Go 1.27 中开启 `GOEXPERIMENT=simd` 使用 AVX2 `VPMULUDQ` 指令，使 `SharedSecret` 提速 25% 至 48%；同时用 `avo` 生成使用 `MULX`（BMI2）和 `ADCX`/`ADOX`（ADX）的 x86-64 汇编，消除了 12 字大数乘法中的栈溢出。再结合四项算法优化——去除多余的点倍乘、寄存器内三阶段平方、动态规划同源策略以及避免 `GF(p^2)` 过度内联——`BMI2 + ADX + AVX2` 配置在 `Fast1` 上达到 3.6 ms、在 `Rigorous5` 上达到 64 ms，超过 `mike_c` 的 4.96 ms 和 70.8 ms。由于 MIKE 仍非常新且未经审计，作者提醒切勿单独用于保护真实数据。

## [How did Apple Silicon get 50% faster in three years?](https://lemire.me/blog/2026/09/19/how-did-apple-silicon-get-50-faster-in-three-years/)

继分析 AMD Ryzen 之后，Daniel Lemire 拆解了苹果基础款 Apple Silicon 芯片从 M2（2022）、M3（2023）、M4（2024）到 M5（2025）如何在短短三年内实现约 50% 的性能提升。根据 Geekbench 6 数据，单核分数从 M2 的 2,401 稳步升至 M5 的 3,642（快了 52%），多核分数则从 9,814 跃升至 17,955（提升 83%），全程没有依赖某一代的剧烈跃迁。

与 AMD 不同，苹果大幅拉高了时钟频率：性能核从 M2 的 3.5 GHz 升至 M5 的 4.6 GHz（提升 30%），能效核从 2.4 GHz 升至 3.0 GHz，单这一项就解释了大部分单核涨幅。即便归一化主频，M5 仍凭借微架构改进明显快于 M2。晶体管数量从 M2 的 200 亿增长 40% 至 M4 的 280 亿（M5 未公布），让 M4 和 M5 得以增加两颗能效核（由 4P+4E 增至 4P+6E），并将解码宽度从 M2 的每周期 8 条指令拓宽至 10 条，高于大多数竞争对手。M4 与 M5 之间的差距还来自内存带宽的跃升：从 100 GB/s（LPDDR5-6400）和 120 GB/s（LPDDR5X-7500）提升到 M5 的 154 GB/s（LPDDR5X-9600）。在数据并行方面，苹果仍保持四个 128 位 NEON 单元，而非像 Zen 5 的 AVX-512 那样扩展到四个 512 位单元，但自 M4 起新增了 512 位 SME 矩阵单元。随着刚发布的 M6 增至 12 核并加入两颗超级核心，作者断言 CPU 仍在快速演进。

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --
