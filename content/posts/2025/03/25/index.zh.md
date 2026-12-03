---
title: "如何用 Google NotebookLM 解答关于《Anh trai nhân vật chính》的问题"
date: 2025-03-25
tags: [ "NotebookLM", "Hako", "ATNVC"]
---

最近刚买到《Anh trai nhân vật chính》第 2 卷，才突然发现，之前读的故事太多，好多角色我都记不住了，甚至连……剧情也忘了。近来 AI 发展得很快，Google 也推出了人人都能免费用的 NotebookLM。正好借这个机会，跟大家分享怎么用 NotebookLM 对《Anh trai nhân vật chính》的内容提问。

__说明 1。我是开发者，有些偏技术的地方也懒得细讲，不过还是会尽量写得好懂、好上手。难免会写错，有不清楚的地方可以留言，或者私信我聊聊。我平时挺忙，回复是快是慢就看运气了。__

__说明 2。我用来问答的内容来自 [Hako](https://ln.hako.vn/) 上连载的网络小说版，和纸质书会有些出入哦！__

## 准备资料

### 给技术读者
_如果你不是搞技术的，可以直接跳到[下一节](#给非技术读者)，我已经替你准备好了资料。这一节是留给喜欢技术的读者自己折腾的。_

1. 克隆我的这个仓库 <https://github.com/tiennm99/atnvc-crawler>，照着 README 设置环境并抓取资料。
   __说明。__ 这个脚本是我很早以前写的，最近发现 Hako 有时会被屏蔽。开始前，先确认你的设备能访问 <https://ln.hako.vn/>。也可以用 VPN 或 Cloudflare WARP 绕过屏蔽。
2. 默认情况下，NotebookLM 会限制每个笔记本里的文件数量和大小。Hako 上的《Anh trai nhân vật chính》网络版已经有 133 章了，所以需要用工具合并章节。我建议把同一篇章的各章合到一起，比较好管理。用什么工具都行，自己写一个也可以。我用的是自己写的[这个脚本](https://github.com/tiennm99/utils/raw/refs/heads/main/join.bat)。
3. （可选）给合并后的文件重命名。

### 给非技术读者

我已经把处理好的文件上传在下面了，可以把这些链接当作网页来源使用。

[Arc 1](data/Arc%201.txt)
[Arc 2](data/Arc%202.txt)
[Arc 3](data/Arc%203.txt)
[Others](data/Others.txt)

也可以用这个 Google Drive 链接。

https://drive.google.com/drive/folders/1r85mnSVMGtEz2WBMq3fUBUIcOKqUpc7N?usp=sharing

_我经常清理文件，有时候可能忘了文件夹还在共享，就顺手删了。遇到问题的话，叫我一声就好。_

__目前只更新到了 Hako 上的第 133 章。如果有不少人感兴趣的话，以后我可能会再更新。__

## 设置 NotebookLM

1. 打开 NotebookLM 网站 https://notebooklm.google.com/
2. 用 Google 账号登录。
3. 创建一个新笔记本。名字随便取，不过最好取个容易记住的名字，方便区分。
3. 上传准备资料时处理好的文件。
   - 如果用我准备好的网页链接，就选“链接／网站”。
   - 如果用我的 Google Drive 文件夹，就选“Google Drive／Google 文档／与我共享”。
4. 可以开始用了 :D

_小窍门。有时候你只想了解已经读过的篇章，免得被剧透。前面建议按篇章分组，就是为了方便这一步。你不想让 NotebookLM 参考哪个篇章，在来源（`Nguồn`）里取消勾选就行。_

## 几张演示截图

![Lai là ai? Sao lại trung thành với Khan như vậy?](img/1.png)

![Lauriel là ai? Khan và Lauriel có phải vợ chồng không?](img/2.png)

![Linh hồn sơ khai là gì? Khan đã sở hữu mấy linh hồn sơ khai? Ngoài Khan ra còn ai khác có linh hồn sơ khai không?](img/3.png)

## 更多用法

这篇用《Anh trai nhân vật chính》做演示，其实换成任何故事都可以。再往外扩展一点，工作文档、其他书籍和报刊也能用。看得出来，AI 正在快速发展，潜力很大。像 Google 这样的一些科技大公司，也提供 NotebookLM 这样的免费服务。无论是工作还是休闲娱乐，它都挺有用。我也怕哪天 AI 就让我丢了饭碗。哪位富婆读完要是觉得感动，求包养这个开发者 🥺🥺
