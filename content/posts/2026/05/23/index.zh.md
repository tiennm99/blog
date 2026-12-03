---
title: "Newsletter #103"
date: 2026-05-23
tags: ["AI-Assisted", "Newsletter", "AI", "Career", "Performance", "Algorithms", "Security"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #103。*

## [Drunk Post: Things I've Learned as a Senior Engineer](https://luminousmen.substack.com/p/drunk-post-things-ive-learned-as)

这篇文章保存了 r/ExperiencedDevs 上一个著名帖子。一位有 10 年经验的数据工程师在“微醺”时，写下了自己的职业心得。原账号已删除，但难得的坦率让这篇帖子至今仍广为流传。谈到职业发展，作者认为跳槽是最有效的晋升方式，头衔没有实际能做成的事重要。无论工作多么偏技术，越接近产品和营收，就越受重视。

技术方面，每个领域大约只有 10–20 条核心原则。技术一直在变，基础却变得很慢。初级工程师也读得懂的代码就是好代码，最好的代码则是一行都不用写。文档写作是最被低估的技能，提出变更方案的写作能力也很重要。对新人来说，SQL 是最“划算”的语言。测试很重要，但 TDD 被捧得太高。优秀工程师知道最佳实践，资深工程师知道何时该打破它们。作者最自豪的是帮助别人把工作做得更好，建成过什么大型系统反而在其次。保存这篇帖子的人几乎完全赞同，唯一保留的意见是作者偏爱动态语言。

## [How I Use AI to Code](https://www.chrismdp.com/coding-with-ai-april-2026/)

Chris Parsons 认为，如果还离不开 Cursor 或 Copilot 之类的 IDE，你已经落后了一年。他觉得最好的工具已经从编辑器转向命令行，建议用 Claude Code 或 Codex CLI。编程是 AI 的“主场”，因为代码可以立即运行来验证。他区分了两种做法。“Vibe coding”不检查结果，“agentic engineering”则主动判断哪些改动要亲自审查，哪些可以交给测试和自动化工具。核心观点是，资深工程师应该训练 AI 写出更好的代码，减少逐一审查改动的工作，因为模型外围的运行框架（harness）比单条指令更重要。

一套好的运行框架包括 CLAUDE.md 或 AGENTS.md 中固定的指引、按需施加规则并加载上下文的技能文件、让智能体能自检的验证循环，以及把经验回馈给上述三个部分的反馈循环。全部知识都存放在一个独立的 Markdown 仓库里。作者也收回了从一开始就写完整方案规范的建议，认为那相当于变相采用瀑布式开发。规范要写清问题，把解法留到之后探索。输出质量取决于上下文的分量，太少会让结果流于笼统，太多会让模型“淹没在噪声里”。代码生成不再是瓶颈后，验证就成了新的瓶颈，因此自动化测试和 CI/CD 基础扎实的团队会有很大优势。

## [Email is crazy](https://samkhawase.com/blog/email-is-crazy/)

电子邮件是历史上最成功的通信技术之一，背后却是一套由 100 多份 RFC 拼起来的系统。Sam Khawase 追踪了一封从 Alice 寄给 Bob 的邮件。邮件客户端只负责把邮件“提交”给服务器，负责转发的服务器查询 DNS 中的 MX 记录，找到接收端。邮件实际上靠队列运转，可以在几天内反复尝试投递，并不是实时的。SMTP 诞生于学术网络靠互信运作的年代，因此信封发件地址（`MAIL FROM`）和用户看到的 `From` 头可以不同。这是网络钓鱼和垃圾邮件得以运作的根本缺陷之一。

业界没有修复 SMTP，而是在其上又打了三层补丁。SPF 列出获准发送邮件的 IP 地址，但邮件被转发时会失效。DKIM 使用密码学签名，公钥放在 DNS 上。DMARC 要求 `From` 头中的域名与通过 SPF 或 DKIM 验证的域名对齐，并提供 none、quarantine 或 reject 策略。邮件还要经过各服务商自己的过滤，包括 IP 和域名信誉、内容分析、病毒扫描和链接检查。加密通常采用“机会式 TLS”（Opportunistic TLS）：接收服务器不支持 `STARTTLS` 时，连接会退回明文（MTA-STS 等策略可以强制使用 TLS）。TLS 只加密传输链路，端到端加密则要另行实现。最糟的是，邮件可能悄无声息地被移入垃圾邮件文件夹，无人收到通知，这完全符合 RFC 5321。即便如此，电子邮件每天仍可靠地传递数十亿条消息。

## [High Performance Git](https://gitperf.com/)

《High Performance Git》是 Ted Nyman 关于 Git 内部架构和大型代码仓库运维的书。它把 Git 看成叠在一起的多层系统：按内容寻址的数据库、文件系统缓存、图遍历器和数据传输协议。除了命令的用法，书中更关注各层的性能开销。

内容从对象、refs、索引和历史遍历讲到 packfile、仓库维护、稀疏检出、部分克隆、传输协议、大规模运维、故障诊断、配置和数据恢复。这本书面向需要在仓库、历史和团队不断扩大的情况下让 Git 保持快速的人，例如构建和 CI 工程师、monorepo 负责人，以及开发者生产力团队。完整内容以 PDF 免费发布，采用 Creative Commons Attribution-ShareAlike 4.0 许可。

## [You can beat the binary search](https://lemire.me/blog/2026/04/27/you-can-beat-the-binary-search/)

Daniel Lemire 想加快在有序的 16 位整数数组中检查某个值是否存在的速度。这是 Roaring Bitmap 格式常用的操作，现有做法是二分查找。他有两点观察：现代 CPU（包括 64 位 ARM 和 x64）都有能同时比较八个 16 位数的 SIMD 指令，而内存级并行能力也很强，所以每次将数组分成四部分可能比一分为二更有效。由此产生了 SIMD Quad 算法。它把数组分成每块 16 个元素，用每块最后一个元素进行四路插值查找来缩小范围，再用 SIMD 一次检查对应块的全部 16 个元素。

在 Apple M4 和 Intel Emerald Rapids 上的测量显示，SIMD Quad 在文中的测试里快于二分查找。Intel 的热缓存场景中速度超过两倍，Apple 的冷缓存场景中也超过两倍。“四路”这一步在 Apple 上几乎没有区别，但在 Intel 上用大数组和冷缓存测试时有明显帮助。作者认为，经典算法设计时并未针对今天的计算机具备的并行能力，因此仍有很大的性能改进空间。

## [How might a browser be developed?](https://aifoc.us/how-might-a-browser-be-developed/)

Paul Kinlan 问，在 AI 时代，浏览器会怎样开发？从用 AI 开发浏览器的实验和能极快运行模型的芯片出发，他发现，完整的规范和大量单元测试是让模型沿正确方向工作的有效约束。短期内，标准组织可以构建一个“参考浏览器”来找出规范和测试套件的缺漏，浏览器厂商则可以用 AI 按经过充分测试的规范实现功能。届时，重点将转向写出好的规范。各家浏览器的差异，也将更多来自各自对 Web 的愿景，技术能力和预算的影响会相对减小。

更长远的设想带有科幻色彩。浏览器在运行时根据标记代码生成实现，甚至只要描述意图即可。例如，浏览器可以依据现有硬件文档，自行与心率监测设备建立连接，省去依赖 WebBluetooth。这可能让 polyfill 变得多余，让无障碍和多语言支持成为默认能力，但也会威胁 Web 的核心承诺：同一个 URL 应该为所有人提供大致相同的体验。届时，体验将取决于各人的设备和模型。Kinlan 呼吁行业及早认真思考这个方向。

## [Agentic Coding is a Trap](https://larsfaye.com/articles/agentic-coding-is-a-trap)

Lars Faye 对“agentic coding”趋势提出警告。在这种模式里，AI 编写全部代码，人只负责计划和协调。核心问题是 Anthropic 也承认过的“监督悖论”：要用好 AI，就得监督它，而有效监督恰好需要那些因过度使用 AI 而日渐生疏的编程技能。Anthropic 的另一项研究发现，调试能力最多下降了 47%。与过去从汇编转向 FORTRAN 等变化相比，这一次的影响已经在资深工程师身上显现，初级工程师则失去了亲手和代码较劲的过程，这原本是最重要的学习方式。

作者认为，AI 在错误的地方提速。我们并不真的缺更快的编码速度，尤其是生成自己不理解的代码。对很多人来说，写代码本身就是思考和规划的方式。还有供应商依赖的风险。Claude 出故障时，很多团队不得不停下工作。token 支出也难以预测，人力成本则是固定的。他建议让 AI 回到辅助角色，用它写规范和计划，自己根据任务编写 20% 到 100% 的代码。单次生成的代码量应控制在一次坐下来就能审完的范围内。自己没做过或没能力独立完成的事，也别交给 AI。

## [Be the Idiot](https://luminousmen.substack.com/p/be-the-idiot)

luminousmen 认为，工程中的大多数失败都源于有人怕显得愚蠢，主动提问澄清其实是一项专业技能。作者从军事通信规程得到启发。接收者总会复述命令以确认，准确理解比显得聪明更重要。他把两条原则用在工程上。第一，通过数据类型、docstring 和明确的参数名等多个渠道重复重要信息。第二，用不会被误解的措辞，例如用 `timeout_seconds: 30` 代替 `timeout: short`。

作者分享了四个多次帮自己避坑的“傻”问题：它失败时会怎样？怎么知道它运行正常？怎样才算“做完”？能给我看个例子吗？问法也很重要。可以问“我们在这里用 X，有什么特别的考虑吗？”，避免用“我们为什么要干这种蠢事？”开场。先假定自己缺了背景信息。约 80% 的情况下，作者确实漏了信息，其余 20% 则开启了有益的讨论。开会时显得愚蠢的代价，远低于因为没人敢问而做错产品。

## [3 constraints before I build anything](https://jordanlord.co.uk/blog/3-constraints/)

Jordan Lord 分享了制作任何产品前都会采用的三项约束。这是他做了 10 年产品、因产品过于复杂或缺乏特色而多次失败后总结出来的。对他来说，约束通过缩小选择范围来激发创造力。第一项是“一页说清，否则不做”。所有想法都必须能放进一页说明，作为与投资者、队友或家人沟通时的参考。写不满一页，说明想法还没准备好。超过一页，说明它太复杂。

第二项约束是核心技术必须能与产品分离。它可以是支撑当前产品的方法、工具或库，即使产品改变方向也能保留下来，正如 Git 最初服务于 Linux 内核开发，以及 Google 的 Kubernetes。产品可以转向，核心技术则会随时间积累价值。第三项是产品必须有一条塑造其形态的约束，而且用户始终能看见它，例如 Minecraft 完全用方块来建造，或 IKEA 销售平板包装、由顾客自行组装的家具。这能防止功能堆积，并形成产品特色。任何想法都必须通过这三项约束才会开工。

## [Swissing a Table](https://philpearl.github.io/post/swissing_a_table/)

Phil Pearl 从一张简单的开放寻址哈希表开始，逐步探索 Swiss table，也就是 Go 新版 map 实现背后的哈希表设计。他先把线性探测换成 Go 那样步长递增的探测序列，然后把 8 个键值对组成一组。接着为每组加入 8 个控制字节，最高位用于标记空槽，低 7 位存储哈希值的一部分。最后，通过在 64 位整数上做位运算，同时匹配 8 个控制字节，省去逐槽检查。

插入耗时的测量表明，Swiss table 并非总是更快。表还比较空时（约有 10–4,000 个元素），它比简单哈希表慢约 19–36%。随着表逐渐填满，它才反超，完全填满时（32,768 个元素）插入耗时最多降低 71.65%。作者认为，最大的好处是在较高的填充率下，性能也只小幅下降。这带来的主要是节省内存的机会，提速反而在其次。目前 Go 的 map 在 amd64（Intel）上使用 SIMD，ARM 上尚未使用。作者把 SIMD 留到下一篇再讨论。

## [The AI engineering stack we built internally — on the platform we ship](https://blog.cloudflare.com/internal-ai-engineering-stack/)

Cloudflare 分享了用 11 个月构建的内部 AI 基础设施。整套系统完全运行在自己销售给客户的产品上。30 天内，有 3,683 名内部用户（占研发部门的 93%）使用 AI 编程工具，AI Gateway 处理了 2,000 多万次请求和 2,410 亿个 token。有一周的合并请求数量几乎达到了上一季度基准的两倍。架构分三层。基础层用 Cloudflare Access 做零信任认证，用 AI Gateway 做路由、成本跟踪和数据存储控制，Workers AI 则以远低于专有模型的成本运行开源模型。只需一条登录命令就能完成全部配置。一开始就决定经由中间 Worker 路由，也让团队后来可以添加功能，无须修改用户端配置。

知识层用 Backstage 做服务目录，并为约 3,900 个代码仓库生成 AGENTS.md，描述结构、约定和边界，省去让智能体自行猜测的过程。执行层由 AI Code Reviewer 审查每个合并请求，对风险分级，把工作分配给专门的智能体，按类别和严重程度呈现发现，并引用 Engineering Codex 中的具体规则。Engineering Codex 是一套封装成智能体技能的内部工程标准。Cloudflare 认为，各个组件都很常见，差异来自把它们连接在一起的方式。

### Bonus

**图片：**
![MCP vs Skills, Clearly Explained](https://substackcdn.com/image/fetch/$s_!7jIm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5632abfa-88b9-4f40-8feb-13b4a7c6e1ce_2484x3002.png)
![5 Way to Defend Prompt Injection](https://substackcdn.com/image/fetch/$s_!gUOK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F32f62036-5c89-4686-941e-57d84297de42_2484x3002.png)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写，由 Codex 使用 GPT 6.1 Sol 于 2026 年 11 月 9 日审阅并修改，并由 Claude Code 使用 Sonnet 5.5 于 2026 年 11 月 16 日再次审阅。*
