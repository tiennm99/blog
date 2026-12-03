---
title: "通过 LightDM 在启动时打开 Num Lock"
date: 2020-05-02
tags: [ "Linux", "Display Manager" ]
---

安装 numlockx：

```shell
yay -S numlockx
```

打开 `/etc/lightdm/lightdm.conf`，加入以下内容：

```shell
[Seat:*]
greeter-setup-script=/usr/bin/numlockx on
```

这样就好了！
