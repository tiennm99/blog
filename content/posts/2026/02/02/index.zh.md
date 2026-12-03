---
title: "Newsletter #79"
date: 2026-02-02
tags: ["AI-Assisted", "Newsletter", "Developer Tools", "Containers", "Claude Code", "LLMs", "Web Browsers"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #79。*

## [ASCII characters are not pixels: a deep dive into ASCII rendering](https://alexharri.com/blog/ascii-rendering)

Alex Harri 介绍了如何把图片转换成边缘清晰的 ASCII 图。常见做法是把图像分成网格，计算每格的亮度，再选笔画疏密匹配的字符。即使在每格内多取几个样本来抗锯齿，效果仍然模糊，因为算法把每个字符当成一个像素，忽略了它的形状。作者提出“形状向量”。在每格内放置若干采样圆，测出字符对每个圆的覆盖程度，再将这些数值组合成描述字符形状的向量。六个交错排列的圆对应六维向量，能区分 `p` 和 `q`，也能区分 `^`、`-` 和 `_`。渲染时用相同方式采样每个网格，归一化向量后，用欧氏距离找出最接近的字符。

为了让不同亮度区域之间的边界更清楚，作者加入两种对比度增强。全局增强先归一化采样向量，再通过幂运算压低暗部的分量。方向性增强则在格子外侧布置采样圆，以消除边界的阶梯感。附录讨论性能优化，包括用 k-d 树加快最近邻查找、用量化后的键做缓存，以及把采样移到 GPU 上，确保手机上也能流畅运行。作者认为，用多维向量描述形状这个想法与词嵌入类似，也能用来解决其他问题。

## [From Bare Metal to Containers: A Developer's Guide to Execution Environments](https://buildsoftwaresystems.com/post/guide-to-execution-environments/)

文章解释了为什么“在我机器上能跑”的问题常常来自执行环境差异，然后按从重到轻的顺序介绍各层。裸机能直接控制硬件，不经虚拟化层，但要自行管理资源和硬件。虚拟机靠管理程序将一台机器分成多个独立环境，各有操作系统，隔离强但资源开销大。容器打包应用和依赖，借助命名空间和 cgroups 共用宿主机内核，启动快，隔离相对弱。进程沙箱（chroot、Linux capabilities、seccomp、bubblewrap）限制单个进程能做的事，以缩小潜在影响范围。最后，`venv` 等虚拟环境只隔离编程语言的依赖，生态正在向 uv、Conda 或 Rustup 配合 Cargo 这类一体化工具发展。

核心观点是，每种工具都有自己的隔离边界，边界以下各层必须已经兼容。容器无法解决内核不兼容的问题，虚拟环境也补不了缺失的系统库。实际中常常叠加多层，例如在云虚拟机上跑 Docker，再在容器里用虚拟环境。作者也提到无服务器和 WebAssembly 带来的新隔离边界，并建议选工具时先问，代码要正确运行，最低需要在哪一层保持一致？

## [Run Your Project in a Dev Container, in Zed](https://zed.dev/blog/dev-containers)

从 v0.218 起，Zed 支持在 Dev Containers 中工作。Dev Containers 是以 Docker 为基础配置开发环境的开放规范。工具版本、数据库和环境变量等可以用基础设施即代码的方式写在 `.devcontainer/devcontainer.json` 中，省去口头传达，也不必依赖容易过时的 README。打开包含该文件的项目时，Zed 会提示在 Dev Container 中打开。用户也可使用 `project: open remote` 命令。重新打开应用时，Zed 会自动连接上次使用的容器。

在实现上，Zed 复用了原来为 SSH 远程开发做的架构。容器里的 Zed Remote Server 负责保存文件、与语言服务器交互和解析语法，本地 Zed 负责界面。两端通过标准输入和输出通信，因此新增一个基于 `docker exec` 的传输层就够了。容器由官方 `devcontainer` CLI 创建（命令为 `devcontainer up`），让功能得以快速推出，但发布时还不支持 `forwardPorts` 和声明 Zed 扩展。后续计划包括在 Zed 内编辑规范、在 `devcontainer.json` 中声明扩展，以及迁移到内部实现后支持 `forwardPorts`。

## [I was a top 0.01% Cursor user. Here's why I switched to Claude Code 2.0](https://blog.silennai.com/claude-code)

作者从 2021 年开始用 AI 编程，曾参与开发 AutoGPT，在 Cursor 的用户排名中进入前 0.01%。他改用 Claude Code，因为在他看来，Opus 4.5 把编程提升到了更高的抽象层，可以验证行为，少逐行读代码。Claude Code 适合在终端里异步工作，针对 Claude 模型做了优化，省钱也容易自定义。需要让界面精确到像素、自学或完成小改动时，Cursor 依然有用。

文章围绕五个支柱展开。第一是管理上下文，为并行工作创建子智能体，使用 `/compact`，质量下降时开新会话，一个会话只做一件事。第二是规划，使用规划模式、按迭代列任务，或先试跑后撤销，再调整计划。第三是自动化重复任务，让流程形成闭环。第四是通过界面测试让结果可验证。第五是系统调试，遵守“三次规则”，解释三次 Claude 还没明白，就换个方法。作者把经验打包为两个命令，每台机器跑一次的 `/setup-claude-code` 和每个项目跑一次的 `/setup-repo`，还分享如何并行运行 12 个终端，以及使用 hooks、skills、MCP 和无界面模式。

## [LLM predictions for 2026, shared with Oxide and Friends](https://simonwillison.net/2026/Jan/8/llm-predictions-for-2026/)

Simon Willison 整理了自己在 Oxide and Friends 播客上分享的未来 1 年、3 年和 6 年技术预测。就今年而言，LLM 编出的代码质量将变得难以否认。Claude Opus 4.5 和 GPT-5.2 推出后，他亲手键入的代码已不到 10%。沙箱问题会得到解决，容器与 WebAssembly 是最有希望的两个方向。他还预测，编程智能体会出现一场“挑战者号”式的安全灾难，因为许多人习惯让智能体以近乎 root 的权限运行，可能出现经 Python 或 npm 软件包传播的提示注入蠕虫。作为调剂，他也预测新西兰的鸮鹦鹉将迎来一个繁殖大年。

三年内，编程智能体上的杰文斯悖论会见分晓。软件工程技能要么贬值，要么因为软件需求成倍增加而更加宝贵。有人主要靠 AI 做出一个浏览器也不会再让人惊讶，因为已有现成的一致性测试套件。六年内，手动敲代码将踏上打孔卡走过的路，但软件工程师仍会是个大职业，因为构建软件依然需要技能、经验和深入理解。

## [How we made Notion available offline](https://www.notion.com/blog/how-we-made-notion-available-offline)

Notion 讲述了如何构建离线模式，这是多年来用户呼声最高的功能。此前应用已用 SQLite 尽量缓存记录，但没有保障。离线模式要求页面断网时也能完整使用，因此缓存被提升为持久存储层，跟踪哪些页面可以离线使用，保存渲染所需全部数据并记录保留理由。自动下载与从父页面“继承离线”加入后，单纯用一个页面集合就行不通了。一个页面可能有多个独立的保留理由，只有最后一个消失才能移除。Notion 用多棵离线页面树解决这个问题，并使用 `offline_page` 和 `offline_action` 两张表。后一张表的每一行是一条保留理由。

为使页面保持最新，服务器会在变更时向页面频道发通知，客户端订阅离线页面的频道并下载改动，避开难以扩展的定期轮询。恢复连接时，客户端比较 `lastDownloadedTimestamp` 和 `lastUpdatedTime`，只下载有新版的页面。页面移动或数据库增删行时，系统将新快照与 `offline_action` 表核对，再应用最少的一组编辑，让页面树逐步与工作区一致，无需从头重建。

## [How Browsers Work](https://howbrowserswork.com/)

How Browsers Work 是一份开放源码的交互指南，面向工程师和每天上网、却还没有形成浏览器工作模型的人。作者用许多可操作的小例子讲解，有意略去 HTTP 版本、TLS 等细节。从地址栏说起，像“pizza”这样的字符串会被转成搜索 URL，“example.com”则规范化为 https://example.com。URL 随后变成带有 `Host` 等头部的 HTTP 请求。浏览器用 DNS 将域名解析为 IP。在示例的 HTTP over TCP 模型中，再通过 SYN、SYN-ACK、ACK 三次握手建立连接，并用序列号确保数据按序到达、丢失时可重传。

收到响应后，浏览器将头部与正文分开，把 HTML 送入按流运行、容错的解析器，构建 DOM 树。DOM 是内存中的文档模型，是 HTML 解析器、CSS 选择器和 JavaScript 共用的约定。最后进入渲染流程。布局（Layout）计算大小和位置，绘制（Paint）给像素上色，合成（Composite）用 GPU 将图层合并。不是每次改动都要重跑全流程。改颜色通常只需重绘，改尺寸则要重新布局，所以布局开销大的页面用起来更慢。

**评价：** *也不知道为什么，我觉得这篇做得挺好 ^^ 大概是昨天更新了 Agents.md，争取保持下去 :)))*

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
