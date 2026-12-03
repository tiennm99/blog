---
title: "我遇到的几个问题"
date: 2020-04-17
tags: [ "Arch", "Linux", "Trouble" ]
---

这篇汇总了我碰到的一些问题和解决办法。这些方法在我这里能用，但同样的情况在你的机器上未必也能解决。之后用着有新发现，我会再来更新！

#### Arch 上的 Cinnamon 到了设定时间也不会关闭屏幕

可以试试安装 `light-locker`：

```shell
yay -S light-locker
```

#### Totem 及基于 Totem 的播放器无法播放 .mp4 文件

通常是因为缺少相应的编解码器，可以这样安装：

```shell
yay -S gst-libav
```

其他文章里再见啦！
