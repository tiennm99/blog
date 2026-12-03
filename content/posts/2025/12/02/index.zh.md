---
title: "Newsletter #62"
date: 2025-12-02
tags: ["AI-Assisted", "Claude Skills", "Environment Variables", "Documentation", "Multi-Core", "Performance", "AI Coding"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #62。~~本文使用 VSCode Chat + OpenRouter + xAI: Grok 4.1 Fast（免费版）完成。~~*

## [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/)

Simon Willison 在 2025 年 10 月的文章中介绍了 Anthropic 的 **Claude Skills**。这是一种给模型增加能力的简单做法。每个 skill 是一个目录，里面有一份告诉模型如何完成某项工作的 Markdown 文件，也可以附上资料和现成脚本。真正让它好用的是按需加载。会话开始时，Claude 只读取各 skill 的 YAML 前置元数据中的简短说明，每项只占几十个 token。用户的要求确实与它相关时，才加载全部内容。Simon Willison 用 **slack-gif-creator** 试做了一张比较 Skills 和 MCP 的 GIF。Claude 写了个 Python 脚本，用 PIL 制作动画，再调用 skill 自带的检查函数，确保文件不超过 Slack 的 2 MB 上限。第一张图效果很差，不过这个 skill 很容易调整。

Skills 完全依赖能访问文件系统、运行命令的代码执行环境，如 Claude Code、Codex CLI 或 Gemini CLI。这是它与 MCP 或 ChatGPT Plugins 最大的区别。作者认为，Claude Code 本质上是个通用智能体。一组 Markdown 文件如果说明了怎样获取人口普查数据、导入 SQLite 或 DuckDB、以 Parquet 格式发布，再用 D3 做可视化，就能把它变成一个数据新闻助手。相比 MCP 可能仅工具描述就要数万个 token，还要遵循复杂的协议规范，Skills 只需要 Markdown 和少量元数据，便于分享，也能用于其他模型。简单正是它的长处。

## [Environment variables are a legacy mess: Let's dive deep into them](https://allvpv.org/haotic-journey-through-envvars/)

环境变量是 Unix 时代留下来的接口，至今仍常用来给应用传入运行时参数。它是一份扁平的全局字符串字典，没有命名空间和数据类型。父进程通过系统调用 `execve` 把它传给子进程，三个参数分别是 `filename`、`argv` 和 `envp`。大多数工具默认转发整个环境，少数例外如 `login` 会创建新环境。进程启动后，内核会把变量作为以空字符结尾的字符串放到栈上，各程序要自行复制到自己的数据结构里。Bash 使用一叠哈希表，所以连 `local` 变量也能 `export`。glibc 使用动态数组，因此 `getenv` 和 `putenv` 的复杂度是线性的。Python 的 `os.environ` 只会单向同步到 C 库的 `putenv`。

内核对格式很宽松，重复的名字、不带 `=` 的字符串，甚至表情符号都能接受。Linux 使用 4 KiB 页时，单个字符串的上限通常为 128 KiB。总容量取决于栈限制，并非每台机器都固定为 2 MiB。Bash 会丢弃重复或无效的条目，也会把带空格的名字放在 `invalid_env` 表里并继续传给子进程。Nushell 和 Python 能处理这类名字。与流行印象不同，POSIX 只要求名字不含 `=`，还鼓励使用小写以免与标准工具冲突，实际惯例却仍是大写。作者建议名字符合 `^[A-Z_][A-Z0-9_]*$`，值使用 UTF-8。

## [Examples are the best documentation](https://rakhim.exotext.com/examples-are-the-best-documentation)

作者认为，示例是最管用的文档形式。95% 的查询只要一个简单例子就够了，官方文档却很少提供。技术文档通常按读者已经熟悉生态的假设来写，但开发者得在不同项目、语言和框架之间切换，每次都要重新熟悉上下文。例如，读懂 Python 文档中的签名 `max(iterable, /, *, key=None)`，要先理解 `*`、`/`、仅限位置传参的参数、可迭代对象，以及仅限关键字传参的参数。下面几行示例则能立刻回答最常见的问题。

```
max(4, 6) # → 6
max([1, 2, 3]) # → 3
max(['x', 'y', 'abc'], key=len) # → 'abc'
max([]) # ValueError
max([], default=5) # → 5
```

Clojure 社区项目 clojuredocs.org 树立了一个榜样。用户给每个内置函数贡献示例，常把 `into`、`spit`、`map` 等相关函数一起用上，使例子更贴近实际。很少有项目备齐四类文档，所以作者往往不想点“Documentation”链接，怕打开的是自动生成、枯燥难读的 API 参考。他会改找教程，不是为了让人一步步带着做，而是为了看示例。

## [Hazardous States and Accidents](https://entropicthoughts.com/hazardous-states-and-accidents)

文章区分安全关键系统的两个基本概念，**事故**（实际损害）和**危险状态**。作者认为，系统处于危险状态又遇到不利环境条件时才会发生事故（H ∧ E ⇔ A）。我们能控制系统却控制不了环境，所以保持安全要靠避开危险状态。比如飞机着陆时剩余燃油不足以飞 30 分钟，即使未造成损害，也处于危险状态，因为恶劣天气就可能导致事故。同样，孩子无法保证“不会摔下去”，但能保证下方没人接应时不站到岩石边缘。

维持安全约束是个动态控制问题。多个控制器通过反馈观察当前状态，根据心智模型预测未来，再采取调节措施。三个环节中任何一个不足，系统都可能陷入危险状态，动作太弱或太强也会如此。各层都有控制器，从发动机内的 FADEC，到飞行员、空中交通管制和监管机构。危险状态比事故本身更容易预测，因此应分析险些酿成事故的事件，避免等到事发才调查。这一点航空业做得很好，软件行业却经常忽略。

## [Multi-Core By Default](https://www.dgtlgrove.com/p/multi-core-by-default)

Ryan Fleury 主张默认采用多核编程。现代 CPU 已有 8、16、32 甚至 64 个核心，把多核当成单线程程序里偶尔插入的特殊技巧，会浪费很多性能。“parallel for”和任务系统等常见办法各有代价。要通过内核创建线程或将任务交给线程池，还要手动切分工作。控制流分布在多个核心和时间点，调试变难，资源生命周期也更复杂。受 GPU 着色器启发，作者换了一个方向，预先启动多个线程（lane）执行同一个 `EntryPoint` 函数，再用 `LaneIdx()`、`LaneCount()` 和 `LaneSync()` 均分工作并在屏障处同步。

以数组求和为例，每个 lane 用 `LaneRange` 领取一段数据，先算出自己的和，再通过原子操作累加。读文件、打印结果等必须串行的工作用 `if (LaneIdx() == 0)` 限定在一个 lane 中，再通过 `LaneSyncU64` 将结果（如缓冲区指针）分享给其他 lane。工作量不均匀时，可以用原子计数器让各 lane 自取任务，或改用负载更均匀的算法，例如用基数排序代替比较排序。这种写法所需机制更少，各 lane 都有同样完整的调用栈，更容易调试。把线程数设为 1，也能在单核上运行。作者开发调试器时就用过这个办法。

## [Vibing a Non-Trivial Ghostty Feature](https://mitchellh.com/writing/non-trivial-vibing)

Mitchell Hashimoto 分享了使用 Amp 做智能体编程的完整过程，为 Ghostty 在 macOS 上增加一个低调的更新提示。他先自己规划，再引入 AI。方案原本是定制 Sparkle 更新框架的界面，在标题栏添加一个小按钮。第一次会话只让智能体规划并试做 SwiftUI 界面。方向对了，但它与标签栏冲突，智能体和作者都没解决。作者改用窗口右下角的浮层，隐藏标题栏时也需要这种做法。后端方面，他亲手写了带 TODO 注释的函数框架让智能体补全，后来发现方向不对，只好弃用。等他自己将视图模型重构为带标签的联合类型，后续会话才开始产出好的结果。

他的流程包括与“oracle”一起规划、拆分任务、用独立会话清理代码、写文档和重构，编写模拟脚本测试更新流程，连接前端和后端，最后总要问智能体还有哪里能改进。他强调，必须亲手写一部分，并在合并前认真审查，自己不理解的代码绝不发布。整个过程用了 16 次会话，token 花费 15.98 美元，工作时间约 8 小时。作者认为这样比独自完成更快，尤其在调整 SwiftUI 界面时，而且他忙别的工作时，AI 还能继续做。

## Bonus：来自 [ByteByteGo](https://bytebytego.com/) 的一些有趣图片

![A Guide to Microservices Architecture for Building Scalable Systems](https://substackcdn.com/image/fetch/$s_!lKZF!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fde422306-ef24-4d81-ac91-cb24ff284706_2250x2624.heic)

*这个组合的效果我打 4 到 6 分。结构不错，也抓住了核心内容，就是保留了太多英语。好处是 VSCode 里就能用，可以利用 VSCode 的内置功能，无需另开终端。*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
