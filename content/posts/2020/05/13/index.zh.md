---
title: "无法打开路由器登录页面（以 Inet Center 为例）"
date: 2020-05-13
tags: ["Issue", "Docker", "Networking"]
---

我现在住在胡志明市国家大学 A 区宿舍，用的是 Inet Center 的网络。回宿舍买了上网卡，却打不开登录页面，结果上不了网，报错是 `ERR_CONNECTION_REFUSED`。下面说说我是怎么解决的。

我这里是 Docker 占用了路由器页面的 IP 地址。执行下面的命令即可解决：

```shell
sudo ip link set dev docker0 down
sudo systemctl disable docker
```

接着重启就行了。

总之，建议关闭 Docker 服务的自启动，需要的时候再开。这样也能少跑一些用不上的服务，省点系统资源（Windows 那样的 :v）。
