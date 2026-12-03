---
title: "systemd-swap"
date: 2020-05-08
tags: [ "Arch", "Linux", "Systemd" ]
---

这个服务会动态创建交换空间。一开始只有 512 MiB，用起来后会**自动**扩容。安装方法如下：

```shell
yay -S systemd-swap
```

在 `/etc/systemd/swap.conf` 中加入以下设置：

```shell
swapfc_enabled=1
```

然后启用 systemd-swap 服务：

```shell
sudo systemctl enable systemd-swap
```

搞定！
