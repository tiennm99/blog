---
title: "Newsletter #117"
date: 2026-07-05
tags: ["AI-Assisted", "Newsletter", "Performance", "Go", "PostgreSQL", "Security", "Linux"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #117。*

## [Should you normalize RGB values by 255 or 256?](https://30fps.net/pages/255-vs-256-division/)

Pekka Väänänen 拆解了图像处理中一个看似微小却常引发争论的问题：将 8 位 RGB 颜色值转成浮点数时，该除以 255，还是先加半个步长再除以 256？常见的 `img / 255.0` 把 0 映射成 0.0、把 255 映射成 1.0，纯黑与纯白的含义得以保留，后续处理也方便。另一种写法 `(img + 0.5) / 256.0` 将每个值放在量化区间的中点。它在量化模型上更工整，理论重建误差也略低，但前提是读写数据的两端都由你控制。

作者的实用结论是，外部传入的图像直接除以 255 即可。反对除以 255 的常见理由，如两端的量化区间较窄、浮点数无法完全精确表示，以及似乎浪费了一点精度，在实际应用中都影响不大。反过来，把按 255 约定量化的图像除以 256，可能引入偏差，还会让代码依赖于 8 位取值范围。真正要警惕的是编码和解码混用两种约定。只有在读写流程完全可控、不需要把 0 精确映射到 0.0，并且所有组件都遵循同一约定的封闭系统中，才值得考虑除以 256。

## [Jira is Turing-Complete](https://seriot.ch/computation/jira.html)

Nicolas Seriot 把一个关于 Jira 的老玩笑变成了严肃的证明：Jira Automation 可以模拟已被证明图灵完备的 Minsky 寄存器机。在他的实现中，每个寄存器由某个类型的关联事项数量表示，例如 Bug 或 Task；指令指针是某个 Epic 的当前状态；指令表是一组自动化规则；每个运行节拍对应于自动化触发的一次状态迁移。仅靠创建、删除和检查关联事项，Jira 就能表示 `INC`、`DEC` 和条件分支。

最简例子是加法：用 `TODO`、`DEV`、`PROD` 等状态，把寄存器 A 的 Bug 数全部转移到寄存器 B 的 Task 数。只要 A 还有 Bug，规则就删除一条，然后转到使 B 递增的状态；A 为 0 时则转到停止状态。作者还通过更改事项类型，把一次减一和一次加一合并，将斐波那契程序缩短到三个状态、三个寄存器。程序运行到 Jira Cloud 的自动化链深度上限，之后需要操作人员重新触发。配额限制不否定这个论证，因为物理计算机也都有上限。文章并不是建议用 Jira 编程，而是想说明，复杂的自动化规则确实有程序的形态，具备状态、内存、分支和循环。

## [USB for Software Developers: An introduction to writing userspace USB drivers](https://werwolv.net/posts/usb_for_sw_devs/)

WerWolv 写了一篇面向软件开发者的 USB 入门文章，帮助读者在不深入电信号或编写内核代码的情况下与设备通信。贯穿全文的例子是一部处于引导加载模式的 Android 手机，因为 Fastboot 协议简单、文档清楚，一般也不会被操作系统预先绑定驱动。文章先用 `lsusb` 查看 `VID`、`PID`、设备类别以及已绑定的驱动，再用 `libusb` 直接在用户空间查找并打开设备。

文章最实用的部分，是把 USB 概念逐一对应到实际代码。设备枚举时，主机会通过控制端点 `0x00` 发送 `GET_STATUS`、`GET_DESCRIPTOR` 等标准请求，从描述符中得知设备有哪些配置、接口和端点。端点可类比为通信端口，但 USB 由主机发起查询，设备并不主动发送数据。作者介绍了 Control、Bulk、Interrupt、Isochronous 四种传输方式，以及始终从主机角度定义的 `IN` 和 `OUT` 方向。最后，程序通过 Bulk OUT 端点发送 Fastboot 命令 `getvar:version`，再从 Bulk IN 端点收到 `OKAY0.4`。对协议明确的设备来说，用 `libusb` 写用户空间驱动更像套接字编程，没有内核项目那么吓人。

## [Everything you need to know about Sourcemaps](https://neciudan.dev/everything-you-need-to-know-about-sourcemaps)

Neciu Dan 介绍了源码映射（sourcemap）的两面性：它是重要的排错工具，也可能造成源码泄露。打包后，浏览器运行的是已合并、压缩并改过变量名的代码，`bundle.min.js:1:48211` 这样的报错几乎无法解读。源码映射是一个 JSON 文件，把压缩后的每个位置映射回原来的文件、行、列和名称，让堆栈跟踪重新可读。但如果 `.map` 文件被公开，`sources`、`names`、`mappings`，尤其是 `sourcesContent` 等字段，也可能暴露目录结构、模块名、注释、API 端点，甚至全部原始代码。

核心观点是，代码压缩无法保护源码。生产包通过 `sourceMappingURL` 或 HTTP 响应头 `SourceMap` 指向映射文件时，只要服务器允许，任何人都能用 DevTools 或 `curl` 下载。作者列举了 2025 年 Apple 网页版 App Store，以及附带近 60 MB 的 `cli.js.map` 的 npm 包 `@anthropic-ai/claude-code` 2.1.88，说明这通常只是打包配置失误，用不着复杂的攻击手法。防范措施包括在用不到时关闭生产环境的源码映射，把文件私下上传到 Sentry，在服务器上阻止访问 `.map`，从构建产物或 npm 包中排除 `.map`，并在 CI/CD 或 `npm pack` 之后加检查，阻止包含源码映射的发布。隐藏源码映射只是去掉引用，并不限制访问。

## [Extended Statistics in Postgres](https://www.valerieparhamthompson.com/posts/extended-statistics-postgres/)

Valerie Parham-Thompson 解释了扩展统计信息如何帮助 Postgres 查询规划器识别默认统计看不到的列间关系，从而给出更准确的估算。规划器依赖 `pg_class` 和 `pg_stats` 等内部统计信息估算行数、不同值的数量、直方图和频率，但这些统计通常逐列处理，并隐含地假定各过滤条件相互独立。例如，`zip='91605'` 几乎意味着 `state='CA'`，规划器却依然像对待独立变量一样把两者概率相乘，大幅低估行数，还可能选出较差的执行计划。

文章介绍了三类扩展统计。`dependencies` 描述列间依赖，例如邮编几乎决定所属州。执行 `CREATE STATISTICS ... (dependencies)` 和 `ANALYZE` 后，行数估算明显更接近实际。`mcv` 保存多列中的常见值组合，适合类别与子类别等组合 `WHERE` 条件。`ndistinct` 帮助规划器估算多列 `GROUP BY` 得到的组数，避免直接将每列的不同值数量相乘。实际经验是，知道数据列之间相关时，可以用扩展统计把这层关系告诉规划器，索引并非唯一手段。

## [Finding a needle in a 4 GB haystack: from 0.75 GB/s to 49 GB/s in Go](https://segflow.github.io/post/fast-file-search-go/)

Assel Meher 刻意选了一个很简单的任务来分析 Go 读取和扫描文件的性能：在一个 4 GiB、几乎全为零的文件末尾，找出一个非零 `int64`。没有解析或复杂算法，测量得以揭示 Go 运行时、标准库、系统调用、页缓存、内存、`mmap`、`pread`、多线程和 SIMD 各层的实际开销。起步方案用 `os.ReadFile` 读文件，再用 `range` 逐字节遍历。由于需要分配并复制 4 GiB，还要逐字节处理，速度只有约 0.75 GB/s。`bufio.ReadByte` 也差不多，每个字节都多一次函数调用。

第一次显著提速来自消除每字节开销：改用 1 MiB 的块读取，再按 `uint64` 扫描，速度超过了 13 GB/s。`mmap` 并不会自动胜出。它避开了复制，但触碰每个页面会产生超过一百万次次要缺页。并行化有帮助，而并行 `pread` 明显超过并行 `mmap`，后者受缺页处理的竞用限制，在约 28 GB/s 停滞，因为按块顺序复制比大批缺页更便宜。用 AVX2 或 Go 1.26 的 `simd/archsimd` 实现 SIMD，扫描循环本身几乎没了开销，但一旦碰到内存带宽上限，读取策略和并行度才是决定因素。在 Ryzen 5 9600X 和 WSL2 上，预热缓存后，并行 `pread` 配合 SIMD 达到约 49 GB/s。想再快，只能少读数据或换硬件。

## [HTTP caching, a refresher](https://danburzo.ro/http-caching-refresher/)

Dan Cătălin Burzo 重读 RFC 9111，梳理现代 HTTP 缓存的关键概念。缓存既包括浏览器的私有缓存，也包括客户端和源服务器之间的共享缓存，如代理、CDN 和 Varnish。重点是 `Cache-Control` 响应头。`max-age`、`s-maxage`、`no-cache`、`no-store`、`private`、`public`、`must-revalidate`、`stale-while-revalidate` 和 `stale-if-error` 等指令，决定响应能否存储、何时必须重新验证，以及共享缓存能否存储带 `Authorization` 请求对应的响应。响应是否仍「新鲜」，取决于已存放的时间与 `max-age`、`s-maxage`、`Expires` 或通过 `Last-Modified` 估算出的新鲜期之间的关系。

作者也厘清了易混淆的细节。响应过期后不一定会被丢弃，缓存可以用 `If-None-Match` 搭配 `ETag`，或用 `If-Modified-Since` 搭配 `Last-Modified` 发送条件请求，通过 `304 Not Modified` 继续使用旧内容，省去重新下载。`Vary` 将 `Accept-Language` 等请求头纳入缓存键，但值的种类太多时会降低缓存效率。`No-Vary-Search` 从另一头解决问题，允许忽略不影响内容的查询参数。文章最后比较了浏览器的普通刷新与强制刷新，说明 `immutable` 的作用，并提醒，误用 `public`、`s-maxage` 或 `must-revalidate` 可能让共享缓存存储已认证请求的响应，需要阻止时用 `private`。无论是做服务器、CDN，还是自写客户端，都值得复习。

## [How to Use ss as a Replacement for netstat to View IPv4 Sockets](https://oneuptime.com/blog/post/2026-03-20-ss-replacement-netstat-ipv4-sockets/view)

Nawaz Dhandala 介绍了 Linux 上用 `ss` 查看套接字的方法。它是老工具 `netstat` 的现代替代品。`ss` 直接向内核查询套接字信息，在有成千上万条连接的繁忙服务器上尤其快。文章主要用 `-4` 查看 IPv4，并列出常见操作：查看所有 TCP、UDP 和原始套接字，查看 TCP 连接和监听端口，在有权限时显示进程名和 PID，用 `state established` 等状态过滤，用 `dport = :443` 等表达式筛端口，用 `src 192.168.1.100` 等条件筛地址，以及用 `ss -s` 看总览。`-t`、`-u`、`-l`、`-n` 和 `-p` 分别表示 TCP、UDP、监听套接字、以数字形式显示和进程信息。

文章最实用的是从 `netstat` 到 `ss` 的对照表。熟悉的 `netstat -an`、`netstat -tnp`、`netstat -tlnp` 几乎可以直接换成 `ss -an`、`ss -tnp`、`ss -tlnp`。日常排查时，`ss -4tulnp` 能用简短命令查看正在监听的 IPv4 TCP 和 UDP 套接字以及所属进程。要看已建立的 IPv4 TCP 连接，则适合用 `ss -4tn state established`。这份简短的对照表可以用来处理 Linux 运维中的常见问题。

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
