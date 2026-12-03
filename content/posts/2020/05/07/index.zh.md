---
title: "让电池撑得更久"
date: 2020-05-07
tags: [ "Linux", "Battery" ]
---

#### 安装 TLP

```shell
yay -S tlp tlp-rdw
```

我用的是比较新的 ThinkPad 笔记本，所以另外装了这两个软件包：

```shell
yay -S acpi_call-dkms tpacpi-bat
```

让 TLP 开机启动：

```shell
systemctl enable tlp-sleep.service
```

其他几项推荐设置：

```shell
systemctl enable NetworkManager-dispatcher.service
systemctl mask systemd-rfkill.service
systemctl mask systemd-rfkill.socket
```

`cpupower` 和 `thermald` 也很实用，可以再了解一下。

就这些，下篇见！
