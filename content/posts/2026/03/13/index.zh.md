---
title: "Newsletter #88"
date: 2026-03-13
tags: ["AI-Assisted", "Newsletter", "Debugging", "Web Performance", "Frontend", "Code Quality", "Browser Rendering"]
categories: ["Newsletter"]
---

*欢迎阅读 Newsletter #88。*

## [A Broken Heart](https://allenpike.com/2026/a-broken-heart/)

Allen Pike 回顾了一次难忘的调试经历。他正在开发的 Web 应用有一个仪表盘，原本一秒就能加载完，突然要等十秒。他第一反应是怀疑 React，请 Claude 检查。修正多余渲染和缺少 memo 的地方，几乎没有改善。进一步排查发现，问题只出现在 Safari。性能分析工具显示，浏览器把高达 94% 的 CPU 时间花在布局（Layout）上，每轮布局超过 1,600 ms，比平常慢约 100 倍。他和编程智能体用二分查找的思路逐步移除界面各部分，缩小排查范围。大约十分钟后，他们找到了元凶：“Send Feedback”按钮里的爱心表情 ❤️。移除它后，布局只需 2 ms。

借助编程智能体，他很快做了一个最小复现示例来提交错误报告。真正的原因是 Google 的 Noto Color Emoji 字体，原本是为了让表情在 Linux 上显示一致才加入的。这个字体基于 COLRv1 标准，会为 Safari 等不支持该标准的浏览器提供 SVG。WebKit 团队确认，拖慢布局的是 Apple 的 CoreSVG。问题也因字符而异。❤️ 和 🤯 要花 1,600 ms，🧺 和 🫠 却只花 0.2 ms。临时解决办法是在 font-family 声明里把“Apple Color Emoji”放在 Noto Color Emoji 前面。讽刺的是，最初建议采用这个字体的也是 Claude。为此，作者把编程智能体比作链锯，非常好用，也同样危险。

## [Wrapping Code Comments](https://matklad.github.io/2026/02/21/wrapping-code-comments.html)

matklad 在这篇短文里提出了两点换行建议。代码和注释应该用不同的换行宽度，注释的宽度应该从注释内容的起始位置算起。代码限制在约 100 列是合理的，这样屏幕上仍能并排放下两个编辑器窗口。普通文本在约 60–70 列时读起来最舒服。这种差异是因为缩进已经占去一部分空间，而且代码本身也比普通文本稀疏。因此，作者希望代码行在 100 列处换行，注释内容则在约 70 列处换行。嵌套较深的注释会向右移，内容宽度依然一样，只要整行总长不超过 100 列。

这个想法听起来很自然，但常用工具的支持还不够好。VS Code 的 Rewrap 扩展允许单独设置注释宽度，但按绝对位置计算，所以注释缩进越深，可用宽度就越窄。Emacs 的 `M-q` 命令默认也不会按相对宽度换行。作者还解释了为什么单靠编辑器的自动视觉换行不行。要在合适的地方换行，就得理解文本的结构和含义。例如，较长的 Markdown 列表项换行后要按该列表项的缩进对齐，只有把内容当成 Markdown 来解析才能做到。

### Bonus

**图片：**
![RabbitMQ vs Kafka vs Pulsar](https://substackcdn.com/image/fetch/$s_!h2M_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1d6d88ea-4355-4f29-96fa-9770907beebb_2360x2960.png)
![REST vs GraphQL](https://substackcdn.com/image/fetch/$s_!8P-v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6039d506-e02f-4313-ab97-2c04f8c94d90_2360x2960.png)
![Eventual Consistency in Modern Databases](https://substackcdn.com/image/fetch/$s_!yela!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5ac3310f-e380-48c2-93ff-051f7606b533_2250x2624.png)
![Strong Consistency In Databases](https://substackcdn.com/image/fetch/$s_!vB9v!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbc02c74f-e91f-438a-8ad8-d5ba6831e7f0_2250x2624.png)
![PostgreSQL versus MySQL](https://substackcdn.com/image/fetch/$s_!h8d0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc5f67fe5-0efa-4fc6-98da-d176b60b1a92_2508x3000.jpeg)
![Network Protocols Explained](https://substackcdn.com/image/fetch/$s_!_roW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdbdb9cae-3bda-4a62-9077-3f9d1e13fede_2360x2960.jpeg)

**视频：**
[Video: What Is Redis Really About? - ByteByteGo](https://www.youtube.com/watch?v=z_NbVtbgBJw)

---

*本文由 Claude Code 使用 Opus 5.5 于 2026 年 9 月 27 日重写。*
