---
title: "Newsletter #142"
date: 2026-12-10
tags: ["AI-Assisted", "Go", "AI Agents", "Database", "Performance", "Networking", "Systems"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #142。*

## [What good is a best-effort exclusive lock, anyway?](https://gaultier.github.io/blog/what_good_is_a_best_effort_exclusive_lock_anyway.html)

文章解释了在 CockroachDB 中使用 `SELECT ... FOR UPDATE` 时，与 PostgreSQL 或 MySQL 相比出现的一个悖论。在 PostgreSQL 或 MySQL 中，这种排他锁会完全阻止并发事务在当前事务结束前读写同一行数据。相反，CockroachDB 的文档明确指出，在默认的 `SERIALIZABLE` 隔离级别下，`FOR UPDATE` 锁只是尽力而为的，并不能保证正确性。这很容易让开发者想把隔离级别降到 `READ COMMITTED`，但这种选择会引入大量在应用逻辑中极难控制的并发异常。

事实上，正确性本身已经由 `SERIALIZABLE` 隔离级别通过读写和写写冲突检测来保证，发生冲突的事务会被迫从头重试，从而维持串行顺序。那么尽力而为的锁为何还要存在？作者以演唱会抢票为例，一万个并发请求同时更新同一行数据：如果没有锁，几乎所有事务都要从头重试，造成严重争用。借助不复制的内存锁，`SELECT ... FOR UPDATE` 能让大部分事务排队等待，而不是一拥而上地冲突。尽管在租约转移或分片拆分合并时锁可能会失效，它仍然是一项很有价值的性能优化手段。

## [Brownfield Agentic Engineering](https://addyosmani.com/blog/brownfield-agentic-engineering/)

Addy Osmani 分享了将 AI 代理引入老旧软件系统的实战经验：在这类系统里，源代码早已无法完整反映所有业务规则、遗留服务以及其他团队的预期。团队不应放任代理自由修改，而应由人工将代码库划分为三个风险区域：测试完善、彼此隔离的绿区允许代理快速迭代；质量参差不齐的黄区要求在改动前先编写锁定当前行为的特征测试；涉及认证、计费或权限的敏感红区则必须由人工全程结对把关。作者建议只把代码本身无法表达的内容写成文档，例如设计权衡与历史背景，并将调研结果沉淀为持久化产物供后续会话复用。

为了安全地扩大规模，代码审查中反复出现的错误应当转化为自动检查规则、测试或防护机制，而不是只靠文字备忘。在进行架构迁移时，应完整完成单个单元并彻底删除旧路径，以免相互矛盾的范例误导代理，正如 Bun、Stripe、Spotify 和 Asana 的经验所示。最后，只有在单个单元具备可靠的验证机制和快速回滚路径之后，才应该并行运行多个代理，并且应以交付周期、漏网缺陷和已移除的旧代码量来衡量成效。

## [Go JSON v2 Migration: What Breaks in Go 1.27](https://importstatic.com/go/go-json-v2-migration)

Go 1.27 将 `encoding/json/v2` 以及底层语法包 `encoding/json/jsontext` 纳入标准库，同时用 v2 引擎配合兼容选项替换了旧版 `encoding/json` 的底层实现。因此，即使尚未修改导入语句，直接比对固定错误字符串的测试也可能因提示文本变化而失败，应当改为断言错误类型。一旦正式切换到 `encoding/json/v2`，多项默认行为会随之改变：空切片和空映射会编码为 `[]` 和 `{}` 而非 `null`；`omitempty` 不再忽略 `false` 或 `0`，需要改用 `omitzero`；字段名匹配变为区分大小写；重复键和非法 UTF-8 会被直接拒绝；`time.Duration` 不再有默认格式；HTML 转义也默认关闭。

文章演示了如何编写同时兼容两个版本的结构体标签以保持输出完全一致，并利用新增的 `RejectUnknownMembers` 选项在涉及鉴权的请求中拦截未知字段。对于大型项目，稳妥的迁移路径是先改用 v2 函数并传入 `DefaultOptionsV1()`，再逐项开启新行为，或者使用 `jsonsplit` 在真实流量上并行运行两套引擎以排查差异。Go 1.27.1 上的基准测试显示，反序列化速度提升约 25% 且内存分配减少 29%，但序列化在该测试样本上慢了 39%，因此各团队在上线前应在自身热点路径上实测。

## [Don't couple your Go code to GitHub](https://iain.rocks/blog/dont-couple-your-go-code-to-github)

Go 的一大优势是以代码获取地址直接作为包名，使开发者无需中心化包管理系统就能轻松找到仓库并分发库。然而，作者指出把导入路径直接绑定到 GitHub 这类托管商域名会带来危险的耦合。如果组织日后想将代码仓库迁移到 GitLab 或其他平台，所有依赖该库的项目都必须修改导入路径，否则就会继续拉取旧版本。作者曾见过一家公司因为修改导入路径的成本过高，被迫同时为 GitHub、GitLab 和 Azure DevOps 付费，这也促使他编写了在多平台间同步代码的工具。

简单却能长期生效的方案是使用个人或组织自己的自定义域名，就像 Uber 和 MongoDB 所做的那样。当自定义域名作为中间层指向真实代码仓库时，即便底层托管商更换，用户的安装命令和导入语句也完全无需改动。文章给出了轻量的 nginx 配置和示例 HTML 文件：当 Go 工具携带 `go-get=1` 参数发起请求时，服务器返回指向当前 Git 仓库的 `go-import` 和 `go-source` 元标签；而当用户通过浏览器访问时，服务器则直接重定向到 GitHub 上的项目页面。

## [Arch-specific SIMD in Go](https://go.dev/blog/archsimd)

Go 官方博客介绍了 Go 1.27 中的实验性包 `simd/archsimd`，在 Go 1.26 已支持 `amd64` 的基础上新增了 `arm64` 和 `wasm` 两个架构的 SIMD 指令支持。启用构建标志 `GOEXPERIMENT=simd` 后，开发者无需手写汇编就能直接利用硬件宽寄存器。Go 团队没有照搬晦涩难记的底层指令名，而是设计了清晰表达向量形状的结构体类型（如 `Float32x4`、`Uint8x16`）以及一致的方法名（如 `Add`）；当不同架构在边界行为上存在差异时使用不同命名，并为仅在 128 位通道内生效的指令加上 `Grouped` 后缀。该包还改进了零开销类型转换，并提供掩码类型让编译器在 AVX-512、AVX2 或 NEON 上自动融合指令。

通过 `GaloisFieldAffineTransform` 位反转和 AVX2 上的 8x8 矩阵转置两个实例，文章总结了三条关键原则。第一，始终在运行时使用 CPU 特性检测包裹 SIMD 代码，既能避免在不支持的硬件上崩溃，也能提示编译器更高效地融合指令。第二，谨慎编写循环边界条件，让编译器得以彻底消除切片越界检查。第三，避免将多个 SIMD 向量打包进大数组或大结构体，因为当前编译器会把它们溢出到内存而非留在寄存器中；此外，Go 1.28 还将继续推进 SVE、SVE2 及更多架构的支持。

## [cmd/cgo: add cgo without a C toolchain as a GOEXPERIMENT · Issue #81662 · golang/go · GitHub](https://github.com/golang/go/issues/81662)

Go 官方仓库的 81662 号提案要求在 `GOEXPERIMENT` 机制下新增名为 `cgobindings` 的实验开关，以支持 81450 号提案中无需安装 C 语言编译工具链即可使用 `cgo` 的能力。将新功能置于实验开关之后，有助于 Go 团队分阶段把实现代码合入主干、持续打磨设计，并方便社区开发者提前试用和反馈。按照 Go 团队的常规流程，该开关在评估期间默认关闭：若主提案最终获批，功能将默认开启并移除开关；若被否决，相关代码也会一并清除。

讨论记录显示，该提案很快在评审组内达成高度共识并顺利获批。在添加 `cgobindings` 开关的补丁合入且作者确认实现全部完成后，该议题曾短暂重新打开，以确保这项功能被完整写入 Go 1.28 发布说明及 `cgo` 文档。对于经常在交叉编译或打包依赖 C 库的应用时遇到麻烦的 Go 开发者而言，这一里程碑有望在不久的将来大幅降低构建环境的复杂度。

## [Writing Something Real in OctoGo: A PDP-11/40 That Boots Unix V6](https://modern-c.blogspot.com/2026/09/writing-something-real-in-octogo-pdp.html)

作者通过在 Propeller 2 微控制器上构建名为 `p2-11` 的经典 PDP-11/40 模拟器，检验了无动态内存分配的类 Go 语言 OctoGo 的实用性。该程序能够从 SD 卡启动 Unix V6 和 RT-11，以管理员身份登录并在真实硬件上仅用 95 秒完成 C 程序自编译。项目历时四天完成，其中 Claude Code 贡献了 58 次提交中的 57 次。作者强调，让 AI 产出可靠软件的关键不是打字速度，而是工程纪律：以 SimH 模拟器作为近三千个测试用例的基准，只采信真实开发板上的实测数据，在修复前先将每条审查意见写成失败测试，并维护一份超过九千字的详细笔记作为项目记忆。

这个真实项目暴露了 OctoGo 编译器的多处瓶颈，最突出的是函数调用开销过高，按 Go 习惯拆分小函数会让运行速度下降五倍以上。得益于这些反馈，新版 OctoGo 加入了小函数内联，并修复了常量和无符号整数比较的缺陷。微控制器的五个核心在不使用锁或通道的前提下协同处理串口读写、时钟计数和 SD 卡传输，秘诀是规定每个共享变量只由单一方写入。文末作者还饶有趣味地对比了 1976 年近十万美元的机器与如今桌面上一百美元的开发板。

## [Self-hosted HTTP tunnels with SSH and nginx](https://vincent.bernat.ch/en/blog/2026-http-over-ssh)

当需要把本地运行的 Web 服务快速分享给同事预览时，开发者常会使用 ngrok、Cloudflare Quick Tunnels 或 frp 等隧道工具，但它们往往依赖第三方服务或专用客户端。Vincent Bernat 介绍了一种极简的自托管方案，仅使用大多数 Linux 服务器上已有的 OpenSSH 和 nginx。通过在远程端口转发中指定端口 0，SSH 服务器会自动分配一个空闲的随机端口，随后 nginx 利用泛域名正则匹配和 Let's Encrypt 证书，将 HTTPS 流量直接反向代理到本机端口。

由于仅靠随机端口不足以抵御扫描风险，作者借助 nginx 内置的 `ngx_http_secure_link_module` 增加了访问控制。由过期时间、端口号与密钥计算出的 MD5 哈希连同时间戳一起嵌入 URL 的用户名部分，浏览器和 `curl` 会通过 HTTP 基本认证自动发送；密钥错误时 nginx 返回 401，链接过期则返回 410，转发前会清除认证请求头并支持 WebSocket 连接。为实现一条命令即开即用，作者还编写了服务端辅助脚本，自动查找 `sshd-session` 监听的端口、生成限时链接并保持会话开启。文末更新提到，他现已改用 Caddy 搭配一个小型 Go 鉴权服务，把安全令牌直接放进了域名中。

## [Home Page](https://learn.appliedgo.net/)

Applied Go 首页介绍了一条直观且系统的 Go 语言学习路径，面向希望提升软件开发效率、不想在互联网海量零散资料中迷失的开发者。作者分享了学习新语言的切身体会：知识往往零碎到来，每篇文章面向的读者层次各不相同，导致学习者理解支离破碎，不得不花大量时间自行拼凑全局。基于此，Applied Go 将最核心的知识整合成一套连贯的课程体系，带领学习者从入门第一步稳步进阶到 Go 的高级特性。

该平台最鲜明的特色是在动画可视化上投入了大量精力，用动态图形直观阐释切片、通道等关键语言概念。作者认为，人脑处理图像和视觉模式的效率远高于纯枯燥文字，在面对复杂主题时尤为明显。首页重点介绍了两门相辅相成的主力课程：Master Go 和 Concurrency Deep Dive。Master Go 是面向初学者的全面实战课程，而 Concurrency Deep Dive 则面向已有 Go 基础、希望深入掌握 goroutine 编排思维与工具以构建高速响应应用的开发者，且这门课也已包含在 Master Go 之中。

## [Master Go](https://learn.appliedgo.net/courses/mastergo)

Applied Go 的 Master Go 课程介绍页展示了一套全面的 Go 语言自学训练项目，将动画讲解视频、文字资料与实战练习有机结合。课程现已包含并发专题 Concurrency Deep Dive，不过在抓取页面时暂未开放报名。Master Go 没有迫使学习者忍受动辄数小时的冗长讲座或枯燥教材，而是通过精炼、直观且生动的短视频传递知识，让上手 Go 的过程更加轻松有趣，同时不失必要的技术深度。

这套课程专为务实的开发者打造——他们看重高效完成工作，偏爱清晰易读的代码而非炫技式的花哨写法，希望把精力集中在解决业务问题上，而不是与语言本身的复杂性搏斗。课程面向忙碌的学习者强调了三项核心承诺：它不是那种浅尝辄止、留下满腹疑问的速成指南，而是提供所有必要细节；以紧凑结构尊重学习者的时间，拒绝马拉松式授课；并以平易近人的方式讲解错误处理与并发通道等主题，帮助开发者按自己的节奏深入掌握 Go。

### Bonus

**图片：**
![How SSH Works](https://substackcdn.com/image/fetch/$s_!BK7k!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb82e3306-362f-49f6-b2ad-eef6c7c36340_2484x3002.png)
![Top 6 Techniques to Make Your AI System Efficient](https://substackcdn.com/image/fetch/$s_!8hIH!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11e2ea11-7a54-4e06-b5c2-de141a0b64fb_2484x3002.png)
![How do you know if your AI app actually works?](https://substackcdn.com/image/fetch/$s_!6I0C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F45b8fa27-b1f7-4edb-8e55-25f097d5f285_2484x3002.png)

---

-- *由 Antigravity (Gemini 4 Neon) 于 2026 年 12 月 25 日创建* --
