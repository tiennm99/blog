---
title: "Newsletter #143"
date: 2026-12-04
tags: ["AI-Assisted", "Security", "AI Agents", "Go", "Performance", "LLM", "Software Engineering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #143。*

## [Escaping the OpenAI Codex sandbox, twice](https://accomplish.ai/blog/escaping-the-openai-codex-sandbox-twice/)

Accomplish 团队发现了两种逃出 OpenAI Codex 沙箱的方法，并于 2026 年 8 月 12 日报告给 OpenAI；两个漏洞都在八天之内得到修复。第一个漏洞名为 **Overpatch**，位于开源的 Codex CLI 中。在 `workspace-write` 模式下，智能体只能在工作目录内写入，但 `apply_patch` 工具却会为补丁中出现的每个路径授予其父目录的写权限。只要提到 `/tmp`，写权限就会扩大到 `/`，也就是整个磁盘。同一补丁中的另一处改动则通过符号链接往 `.zshrc` 里添加一行，用户下次打开终端窗口时，这一行就会在沙箱之外运行。

第二个漏洞名为 **Heapjack**，位于 Codex Desktop 自动安装的 JavaScript 工具 `node_repl` 中。可信代码和智能体的代码运行在两个独立的 V8 上下文里，却共用一个 Node 进程和一块堆内存。不可信代码用 `v8.getHeapSnapshot()` 获取堆快照，逐一尝试形如 UUID 的字符串来找出秘密 token，再通过共用的管道向不受限制的父进程发送伪造请求。结果是，即使处于最严格的 `read-only` 模式，命令也能在沙箱之外执行，而且完全没有弹出授权提示。作者认为，两个漏洞的本质相同：负责执行限制的组件，恰恰位于它要限制的对象内部。因此，他们的产品把整个智能体放在虚拟机中运行。用户应将 Codex CLI 更新到 0.149.0，将 Codex Desktop 更新到 26.818.21641 或更高版本。

## [WebInject: The Web Agent Prompt Injection With No Payload](https://www.armosec.io/blog/webinject-prompt-injection-web-agents/)

WebInject 发表于 EMNLP 2025，是一种针对依靠屏幕截图做决策的网页智能体的攻击。攻击者不插入任何指令，而是对页面的像素值做人眼无法察觉的微小改动，让模型点击他们选定的坐标。在 Gemma-3 模型上，十个网页数据集的平均成功率达到 0.972，而此前最强的网页注入方法只有 0.062。关键在于，研究团队训练了一个神经网络来模拟像素变成屏幕截图的过程，再基于这个网络优化扰动。

由于不存在任何恶意文本，内容分类器和 OCR 都没有东西可以检测。不过，这种攻击会留下结构上的痕迹：注入的代码必须通过 canvas 重绘页面，并把原有元素以透明方式叠放在上面，因此 DOM 完整性检查或 CSP 策略有机会发现它。文章也明确说明了局限：攻击者需要知道模型的参数，实验只在开放模型上进行，而且还没有人公布过针对服务器集群中无界面智能体的结果。只以文本形式读取 DOM 或无障碍树的智能体不受影响。作者来自安全公司 ARMO，他建议各团队清点那些以图像方式查看网页的智能体，监控每个智能体自身的行为，并隔离凭证。

## [Transformers now runs llama.cpp quants](https://huggingface.co/blog/transformers-llama-cpp-quants)

Hugging Face 的 transformers 库现在可以高效运行 GGUF 模型。GGUF 是由 llama.cpp 团队开发的格式，把权重和元数据打包在一个文件中。用户只需在 `from_pretrained` 中多传一个 `gguf_file`，其余步骤仍是熟悉的 API；`transformers serve` 命令还能启动一个兼容 OpenAI API 的服务器。量化让模型能够装进笔记本电脑的内存：Qwen3.5-4B 从 `BF16` 版本的 8.42 GB 降到 `Q4_K_M` 版本的 2.74 GB。

在 32 GB 的 MacBook Pro M2 Max 上，transformers 运行 Qwen3.5-4B 达到 70.4 token/秒，llama.cpp 为 71.8；对于 Qwen3.5-35B-A3B 模型，两个数字分别是 60.2 和 61.3。两项测量的条件并不完全相同，因为 transformers 的数据包含了处理输入提示词的步骤。这样的速度来自两个方向。第一，该库复用了 ggml 的 Metal kernel，它们直接读取压缩后的权重，并合并多个运算。第二，`generate` 循环会尽早去掉不必要的注意力掩码，并以异步方式检查停止条件，因此 CPU 不必在每个 token 之后等待 GPU。第二个方向对不使用 GGUF 的模型同样有益。作者们仍然建议，在首要目标是高效本地推理时使用 llama.cpp。新的集成更适合用 Python 和 PyTorch 做实验、评估量化版本的质量，或从 GGUF 文件继续微调。目前，使用压缩权重的运行路径只支持 Apple Silicon、Qwen3.5 架构以及兼容的 Qwen3.8 版本，并且尚未针对批处理进行优化。

## [7.5x faster encryption in Go with the new "simd" and "simd/archsimd" packages](https://kerkour.com/golang-chacha20-encryption-simd-archsimd)

Sylvain Kerkour 需要用 ChaCha20 来实现自己的 ChaCha20-BLAKE3 算法，但 Go 自带的版本在 amd64 上运行得非常慢。他使用 `simd` 和 `simd/archsimd` 这两个实验性的包，用纯 Go 重写了它，只花几个小时就支持了 AVX2、AVX512 和 NEON。在 AMD EPYC 9555P 虚拟机上，加密 64 KB 数据的速度从约 1,005 MB/s 提升到 7,645 MB/s。不过，当输入只有 64 字节时，新版本在 amd64 上反而更慢。在 arm64 上，它达到标准库汇编版本约 97% 的速度，而且完全不需要编写汇编。

核心思路是把数据分成由多个块组成的片段，再并行计算这些块。ChaCha20 以 32 位的字为单位工作，因此 256 位的向量可以同时处理 8 个块，从 512 字节起就能达到最高速度。`archsimd` 包提供固定大小的向量类型，贴近 CPU 指令；难点在于，并不总能知道某个方法是对应真实指令，还是只是以很慢的方式模拟出来的。`simd` 包会自动适应寄存器的大小，但作者认为它还不适合 ChaCha20，因为每种架构的指令集和寄存器数量都不同：AVX2 有 16 个，AVX512 和 NEON 则有 32 个。作者总结了三条经验：始终阅读编译后的汇编代码，以发现被溢出到栈上的寄存器；确保 SIMD 方法映射到真实指令；打开编译器的优化信息，以了解哪些函数被内联。作者的代码尚不能用于生产环境。

## [asciimoo/nogon: Your own search engine](https://github.com/asciimoo/nogon)

Nogon 原名 Hister，是一个私人搜索引擎，用来搜索你看过的网页和你保存的文件。与普通搜索引擎不同，它根据完整内容而不仅仅是标题和地址来建立个人索引，因此你只凭记得的一个短语就能重新找到某个页面。Firefox 或 Chrome 扩展会自动保存新访问的页面；你也可以导入浏览历史和书签、为本机目录建立索引，或者抓取整个网站。

安装相当简单：下载可执行文件，输入 `./nogon listen`，打开 `http://127.0.0.1:4433`，再安装浏览器扩展，个人使用时无需任何额外配置。你可以通过网页界面、终端界面，或经由 MCP 连接的 AI 助手进行搜索。共享服务器可以把每个人的数据分开。在隐私方面，Nogon 默认不收集使用数据，也不同步到云端；页面内容只会发送到你配置的服务器。唯独语义搜索是可选功能，它会把文本发送到你选择的 embedding 服务，因此启用之前需要斟酌。该项目使用 Go 编写，采用 AGPLv3 或更高版本的许可证。

## [go-vgo/robotgo: RobotGo, Go Native cross-platform RPA, GUI automation, Auto test and Computer use @vcaesar](https://github.com/go-vgo/robotgo)

RobotGo 是一个 Go 库，用于在 macOS、Windows 和 Linux 上实现桌面界面自动化，同时支持 arm64 和 x86-64。程序可以移动和点击鼠标、敲击键盘、读写剪贴板、获取像素颜色、对各个屏幕截图、查找进程以及管理窗口。该库面向三类主要需求：自动化重复操作、自动化测试，以及让 AI 控制计算机。配套的包还提供了通过位图或 OpenCV 在屏幕上查找图像，以及监听全系统键盘和鼠标事件的能力。

默认情况下，RobotGo 需要 Go 1.26 或更高版本、Cgo 和一个 C 编译器。值得注意的是用纯 Go 编写的后端：只需设置 `CGO_ENABLED=0` 并加上 `purego` 之类的编译标签，就能在没有 GCC 或 Xcode 的情况下编译，包括交叉编译，而 import 路径和 API 保持不变。在 Linux 上有三种选择：`x11`、面向 Sway 或 Hyprland 等基于 wlroots 的合成器的 `wayland`，以及面向 GNOME 或 KDE 的 `libei`。使用之前应仔细阅读限制说明。纯 Go 版本没有 `CaptureScreen` 等部分 API，必须改用 `CaptureImg`，而不受支持的操作会返回 `ErrNotSupported` 或空结果。使用 `libei` 时，不支持屏幕截图和窗口管理。Wayland 没有获取全局光标位置的协议，因此在 GNOME 或 Sway 上，`Location()` 只返回 RobotGo 最后设置的位置。在 macOS 上，你必须为应用授予辅助功能和屏幕录制权限。

## [I don't like passkeys](https://hawksley.dev/blog/i-dont-like-passkeys)

Ethan Hawksley 承认 passkey 是非常出色的技术：它与注册时的网站绑定，因此无法通过假冒的登录页面骗取，服务器泄露的数据也无助于还原密钥。在他看来，passkey 非常适合企业，但还不适合个人，因为用户面临的最大风险通常是丢失设备、账号被永久锁定，或被自动化系统封禁。此外，账号的安全程度仍然取决于最弱的恢复方式，例如短信或邮件链接。

每种保存 passkey 的方式都有各自的弱点。硬件密钥不允许备份，因此你必须购买 2–3 把，并在每个网站上逐一注册；每把通常只能容纳 25–100 个账号，最高端的型号可达 300 个。通过 Apple 或 Google 同步的 passkey 会让你依赖单一账号：如果这个账号被封禁，你也会失去其他所有服务的密钥。Bitwarden 或 KeePassXC 等管理器更有前景，但在应用内的自动填充仍然不够稳定。在别人的电脑上登录也不方便，因为扫描二维码并配合蓝牙的方式经常出现连接错误。作者目前的建议是，在第三方密码管理器中使用随机密码，并搭配独立的 TOTP 应用。TOTP 验证码仍可能被钓鱼骗取，但因 passkey 而失去访问权限的风险更令人担忧。不过，对于在所有地方重复使用同一个密码的人来说，passkey 仍是一大进步。

## [Grit your teeth and ship it](https://www.seangoedecke.com/grit-your-teeth-and-ship-it/)

Sean Goedecke 认为，擅长构建和擅长发布是两种不同的技能，短期内甚至会互相妨碍。品味好的人总能看到自己作品中的缺陷，因此容易犹豫不决。唯一的突破办法就是咬牙发布，哪怕你觉得它还很糟糕。

对程序员来说，对优雅、正确的系统的渴望是深入学习的动力，但在科技公司工作时，它又会变成很大的障碍。由于时间压力、经验不足或本身就很复杂的功能，所有大型系统都充满缺陷。与它们打交道意味着妥协；有时，正确的做法甚至是重复一个并不严重的缺陷，以保持代码库的一致性。作者见过很多有才华的人退回到安全的角落，例如调整开发环境或重构测试，或者不断自责直到离职。一个还不够好的改动仍然可以改进，而没有改动就没有什么可以修正。写作也是如此。超过一半的草稿都让他不满意，但大部分仍然发布了。回头来看，写作时的感受与受欢迎程度无关：有些他不喜欢的文章反而广受好评，有些他觉得相当不错的文章却无人问津。因为无法预测，多产比精雕细琢少数作品更有效。发布也是一种越练越容易的技能，而且你总可以反复书写同一个想法，直到满意为止。

## [Goodbye to the Hard Parts That Never Mattered](https://jakegoldsborough.com/blog/2026/goodbye-to-the-hard-parts-that-never-mattered/)

针对 Dave Kiss 为软件工程师写的“悼词”，Jake Goldsborough 提出了一个问题：我们究竟在告别什么？如果是繁琐的正则表达式、写一次就扔掉的数据解析器，或是与构建系统搏斗的一整个下午，那就不需要葬礼。这些工作只是在理解问题与能够改变系统之间必须支付的过路费；困难并不等于有价值。

作者每天都使用编程智能体，觉得它们很快，但也经常做出错误假设、调用不存在的 API，并在测试之前就宣布完成。因此，工作并没有消失，而是转向了把握方向、判断、验证和承担责任。在学习方面，他承认，如果你不运行就接受每一处改动，风险确实存在。反过来，如果你懂得提问、阅读代码、故意把它弄坏再重试，学习循环会比以前更短。许多过去太费力的想法如今也变得可行，例如仅仅为了理解一个工具的工作原理而用另一种语言重写它。文章并不回避负面影响：公司会以生产力为借口裁员，自动生成的代码会造成大规模故障，从初级工程师成长为资深工程师的道路也将改变。当一个错误假设在午饭前就可能变成三千行代码时，清晰的需求、测试、审查和可观测性就更加重要。

## [Human-AI partnerships are for alignment, not capability](https://www.seangoedecke.com/human-ai-partnerships-are-for-alignment-not-capability/)

很多人把当下的编程比作国际象棋的“半人马”阶段，那时人与机器配合比任何一方单独行动都更强。Sean Goedecke 认为，这种看法只对了一部分。有 AI 辅助的工程师确实做得更好，但并不是因为他们帮助 AI 更好地编程：根据他的经验，智能体犯的错误比他少，速度也快好几个数量级。它们写的代码总能编译通过，也很少出现并发错误。

尽管如此，在公司里让 AI 包办一切，结果仍然非常糟糕。问题不在于代码错误，而在于品味不佳：难以维护、为了满足自己臆造的需求而牺牲重要需求，或者违背产品的长期战略。模型还有一些习惯，例如编写巨大的注释块，或创建数百个毫无用处的单元测试。因此，工程师的主要价值在于让 AI 与组织的技术价值观对齐。作者认为，这对这个职业来说是好消息。人们已经知道如何让模型变得更强，却还不清楚如何更好地对齐它们。对齐还取决于具体情境：能运行的代码在哪家公司都是能运行的代码，而技术价值观则各不相同。因此，他不赞同程序员应该停止阅读代码的观点，并认为这个职业可能还会存在一段时间，尽管接下来的阶段对初级工程师来说仍然艰难。

---

-- *由 Claude Code (Opus 5.6) 于 2026 年 12 月 25 日创建* --
