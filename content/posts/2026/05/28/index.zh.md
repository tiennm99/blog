---
title: "Newsletter #106"
date: 2026-05-28
tags: ["AI-Assisted", "Newsletter", "AI", "LLM", "Software Engineering", "Programming Languages", "Productivity"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #106。*

## [How The Heck Does GPS Work? (An Interactive Exploration)](https://perthirtysix.com/how-the-heck-does-gps-work)

Shri Khalpada 的交互文章解释了 GPS 如何把时间转换成距离。卫星以光速发出无线电信号，手机测量信号在路上花了多久。每纳秒大约对应 0.3 米。一颗卫星只能告诉你自己在某个圆周上，第二颗把范围缩小到两个交点，第三颗确定唯一的位置，这就是三边测量。难点在于时钟：卫星带着原子钟，手机只有廉价的石英振荡器，差几微秒就会偏出数百米。因此还需要第四颗卫星。只有一个时钟修正值能让四个球面相交于一点，接收器据此同时求出位置和准确时间。

接着是「相对论的代价」。卫星运动快，使星载时钟每天慢约 7 微秒（狭义相对论），但在高空引力较弱，时钟每天又快约 45 微秒（广义相对论）。如果不补偿，定位每天会漂移约 10 公里，因此卫星时钟在地面时就被调得略慢。现代接收器实际会同时接收来自 GPS（美国）、GLONASS（俄罗斯）、Galileo（欧洲）和北斗（中国）的 8～12 颗卫星信号来降低误差。在城市里，信号被建筑物反射造成的多径误差仍最难处理。

## [If AI Writes Your Code, Why Use Python?](https://medium.com/@NMitchem/if-ai-writes-your-code-why-use-python-bf8c4ba1a055)

Noah Mitchem 认为，延续了十年的取舍已经不再成立：过去选 Python 或 TypeScript，是因为生态大、好招人、做演示快，可以接受性能比 Rust、Go、C++ 差 10～100 倍。如今 AI 在这些难写的语言上也进步了。截至 2026 年 4 月，Claude Opus 4.7、GPT-5.5、Gemini 3.1 和 DeepSeek V4 在 SWE-bench Verified 上都超过了 80%。Rust 和 Go 的强类型系统与严格的编译反馈，让智能体能不断自行修正错误。文章举了几个例子：Microsoft 把 TypeScript 编译器移植到 Go 后，速度快了约 10 倍；Anthropic 的 Nicholas Carlini 调度 16 个 Claude 智能体，在近 2,000 个 Claude Code 会话中用 Rust 写成一个 10 万行的 C 编译器，花费不到 2 万美元；Andreas Kling 两周内把 Ladybird 的 JavaScript 引擎从 C++ 移植到 Rust，约 25,000 行，没有出现回归。

连 Python 生态也有点像「戴着 Python 帽子的 Rust 生态」：pydantic、polars、tokenizers、orjson 都用 Rust 编写，OpenAI 收购了 Astral（uv、ruff），Anthropic 收购了 Bun。贡献的单位也从补丁变成了移植。Armin Ronacher 用智能体花了 10 小时把 MiniJinja 从 Rust 移植到 Go，自己实际只投入 45 分钟。当然也有例外：Prisma 为了支持无服务器环境改回了 TypeScript/WASM 核心，PyTorch 仍占深度学习研究的约 85%，而 Zig、Haskell、Gleam 缺少训练数据。开发者逐渐转向设计和检查成果，Python 好写的优势随之缩小，难写语言的性能优势则每天都在累积。

## [On Rendering the Sky, Sunsets, and Planets](https://blog.maximeheckel.com/posts/on-rendering-the-sky-sunsets-and-planets/)

Maxime Heckel 详细演示如何用 WebGL 着色器重现大气散射，从基本原理一直讲到接近照片的效果。基础是射线步进（raymarching）：沿视线采样大气密度，按比尔定律计算透光率，再用相函数描述散射方向。方案结合了三种机制：瑞利散射（短波散射更强，因此天空呈蓝色）、米氏散射（灰尘、气溶胶等较大颗粒在太阳周围形成光晕），以及臭氧层吸收（滤掉部分波长，影响晚霞的颜色）。

先做出平面天空后，作者把大气挂到球形行星上：从深度缓冲区重建世界坐标，用射线与球面的相交计算确定大气边界，再处理深度，让大气与已渲染的物体融合。用同一套模拟框架，只要改参数就能呈现日食或火星大气。为了实时运行，文章最后采用了 Sébastien Hillaire 的查找表（LUT）方法。预先将透光率、天空和空气透视存为纹理，渲染时采样纹理，省去每帧嵌套的射线步进循环。文章里还有很多交互组件，可以调整太阳角度、海拔，以及米氏散射和臭氧的强度，很值得亲自看一看。

## [Starting Systems Programming, Pt 1: Programmers Write Programs](https://eblog.fly.dev/startingsystems1.html)

这是 Efron Amber Licht 的系统编程系列开篇，围绕一个朴素的观点：想学好就得亲手做，程序员就得写程序。在作者看来，涉及操作系统或硬件、性能约束严格，或需在字节和寄存器层面操作的问题，就属于「系统」问题。系统程序员把计算机看作可以彻底理解的物理机器，也不怕把东西拆开来看。

文章先编译一个用 Go 写的 hello world 程序，再直接检查二进制文件，打开程序的「黑箱」。读者会亲手编写几个小工具：findoffset 用来定位文件中的字符串，echo 和 cat 用来写入与输出文件，binpatch 可以不经重新编译就直接修改二进制文件，还有 hexdump 类工具用来读取机器指令。由此可以看出，可执行文件就是按结构组织的字节序列。「hello, world!」字符串在固定的位置，ELF 文件头则保存魔数、目标架构和 CPU 开始执行的入口地址。x86-64 上这些值按小端序存放。作者想传达的是，自己造工具、亲眼看数据、弄懂系统本身。追到最后，一切都是字节。

## [Learning Software Architecture](https://matklad.github.io/2026/05/12/software-architecture.html)

一位物理学家来信询问如何学习软件设计。Matklad 在回信里说，这项本领最适合从实践中学。大学里的设计课，在他看来就像「幼儿园小朋友扮消防员」。真正让他学会设计的是意外接手了 IntelliJ Rust 项目的领导工作。他接着谈到康威定律：软件会映照出开发组织的社会结构。作者引用 neugierig 的话：归根结底，代码不如架构重要，而架构又不如社会问题重要。因此，「科研代码」质量往往不高，主要是激励机制造成的，例如三个月内就得发论文的压力，而不是缺乏知识。

有两条路可走。偶尔有机会重设项目的激励机制，但大多数时候只能接受约束并适应。rust-analyzer 就是一个例子：核心虽有编译器的深度，却容易构建，整套测试几秒就能跑完，以便吸引优秀的贡献者。各个范围较大的功能单独隔离，由 catch_unwind 包裹并在不可变的数据快照上运行。周末参与项目的人即使提交不够完善的代码，错误也不会波及其他部分或破坏数据。作者没有一本奉为真理的书可推荐，不过他建议看 Gary Bernhardt 的演讲「Boundaries」、Pieter Hintjens 的文章、Ted Kaminski 的博客和 Jamii 的「Reflections on a decade of coding」。

## [I'm an introvert. This is how I get myself to speak up.](https://newsletter.weskao.com/p/im-an-introvert-this-is-how-i-get-myself-to-speak-up)

Wes Kao 分享了内向者在职场中的经历。开会往往对先开口、能边说边想的人更有利。内向的人需要先消化信息再回应，因此容易处于结构性劣势。等到足够自信才开口，多半等不到。作者建议提前准备，并介绍了自己在用的做法。

会前先决定自己要发言，免得到时候内心反复拉扯。尽早开口，以免一直自我怀疑，错过机会。准备几句顺手的开场白，例如「这个点说得好，我的看法是……」（“That's a great point. My POV on this is…”），更容易加入讨论。文档和笔记也是一种并行的贡献渠道，可以留下长期有用的成果。线上会议对内向的人也有优势，灯光、取景和小小的视频窗口都能减轻压力。还可以请一位同事适时轻声提醒，让自己记得开口。

## [How I use LLMs as a staff engineer in 2026](https://www.seangoedecke.com/how-i-use-llms-in-2026/)

Sean Goedecke 回顾了一年多来担任 Staff 工程师期间使用 LLM 的变化，最大的变化是智能体现在确实好用了。2025 年，他只让 AI 给代码建议、在不熟悉的地方做小修，或者回答问题。如今，每次改代码都先交给智能体，主要用 GitHub Copilot 应用，每天开几十个会话。他花约 30 秒扫一眼结果，大半因为「和我想的不一样」而丢掉，剩下的才细审并做最后一轮修改。他会把每份缺陷报告都交给智能体，因为它能自行正确诊断约 80% 的问题。不过人的专业知识仍很重要。有个缺陷到第 14 次会话才查出来，期间他补充了日志和 Slack 上的背景，自己复现问题，并缩小了排查范围。

他把大量测试和环境配置工作推给智能体：让它自行测试改动后阅读日志、补集成测试，以及排查本地机器配置。测试代码很「便宜」，但他不会把用户界面交给智能体，因为它对视觉感受还不够敏锐。他仍亲自写 PR 说明、ADR、Slack 消息和博客文章。LLM 容易说得太多，却难以点出要害，而自己动笔能让别人知道背后有人在认真思考。在他看来，如今最重要的 AI 技能，是把能交出去的工作尽量交出去，同时知道哪里该停。

## [Interrogatory LLM](https://martinfowler.com/bliki/InterrogatoryLLM.html)

Martin Fowler 介绍了「Interrogatory LLM」：面对复杂任务，可以让 LLM 来采访自己，问完所有必要的问题，再汇总成一份背景报告，交给另一个会话做下一步，那个会话也可以使用不同模型。这样人就不用独自写上好几页背景说明。他是在 Harper Reed 的博客里第一次看到这个方法的，其中一点很值得注意：要求 LLM 每次只问一个问题。Fowler 亲自试过后发现，这条要求得经常重申。

这个方法还可以反过来用：把软件规格之类的文档交给 LLM，让它采访领域专家，确认内容是否仍然准确，省去许多人觉得费劲的通读审阅。两种做法也能结合起来，一个 LLM 整理文档，其他 LLM 向不同专家核对。更广泛地说，Fowler 视写作为思考的一部分，但不少人觉得动笔很难。和 LLM 聊一聊，可能有助于把自己的理解变成书面材料。

## [I don't think AI will make your processes go faster](https://frederickvanbrabant.com/blog/2026-05-15-i-dont-think-ai-will-make-your-processes-go-faster/)

Frederick Van Brabant 重读《The Toyota Way》和《The Goal》两本经典后认为，AI 不会像许多人期望的那样加快组织流程，因为我们常常找错瓶颈。从项目进度看，软件开发最费时，所以常见的做法是加人，或者寄希望于 AI 提速。但最耗时的环节未必就是问题的根源。打字更快，项目并不会因此更快。大部分时间其实花在理解只有一个标题的模糊需求上，例如「订单完成后给用户发邮件」：邮件要写什么，出错怎么办，什么才算完成？

AI 能很快生成代码，但未必能生成正确的代码。比较人和 AI 的速度时，人们往往漏算了手把手指导的工夫。要让 AI 做对，领域专家和产品人员必须把每项功能、每个缺陷讲到最细，编写文档的工作也随之增多。这恰恰是开发者一直想要的。如果他们也能拿到这么详尽的材料，生产力同样会大幅提升。要加快流程，应该让做事的人有条件把事做好。正如《The Goal》里的经验，瓶颈环节必须得到质量高、可预期的输入。

## [Using an Engineering Notebook](https://ntietz.com/blog/using-an-engineering-notebook/)

Nicole Tietz 分享了一个也许对她高效工作最重要的习惯：像写实验室记录一样，手写一本工程笔记。笔记详细记下正在做的事和理由，细到其他人可以复现。每条都有日期，在工作时就写下，只追加，不删改。这也是第一手的记录，而非从其他地方誊抄。细节很重要，因为未来的自己也算「别人」，很多事都会忘掉。她从 2016 年同时服务多位咨询客户时开始这样做。现在因为惯用左手，也不想带好几本本子，她换成了电子墨水设备。

笔记有两个主要好处。一是帮忙记忆：工作被打断后可以翻回来看看刚做到哪，手写本身也能加深印象。二是帮助思考：她常在写代码前把想改的东西先写在笔记里，逼自己想清楚，并在敲键盘前发现还没懂的地方。她几乎不重读笔记，也不给别人看，因为「写的过程本身就是工作」。她建议没试过的人可以试试，再根据自己的需要调整格式、媒介和详细程度。

### Bonus

**文档：**
[AI eats the world](https://static1.squarespace.com/static/50363cf324ac8e905e7df861/t/6a0af5d0484fbf5fe9a7743e/1779103184855/2026-Spring-AI.pdf)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
