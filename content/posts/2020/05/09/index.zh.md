---
title: "在 Docker 中运行带图形界面的应用"
date: 2020-05-09
tags: [ "Linux", "Docker" ]
---

我在写一个用到 `matplotlib` 的 Python 应用。为了打开图形界面，先在 Arch 宿主机上安装 xhost：

```shell
yay -S xorg-xhost
```

可以用 `xhost local:root`，或用 `xhost +`。后者会让所有人都能访问显示器，我也不太清楚如何只给特定应用授权。

然后给 Docker 补上 `–env="DISPLAY"` 参数。例如：

```shell
docker run -it –rm –net=host –env="DISPLAY" –workdir=/workspace –volume="$HOME/Dropbox/PP:/workspace:rw" ubuntu bash
```

接着在 Docker 容器里安装 `python3-pip` 软件包。

祝运行顺利！
