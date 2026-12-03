---
title: "加快 makepkg 构建速度"
date: 2020-05-05
tags: [ "Arch", "Linux", "AUR" ]
---

这篇讲讲怎样调整设置，让 AUR 软件包编译得更快。不过这样做也有代价，有些情况下可能会遇到意想不到的错误 :v。

不绕弯子，直接来个速成版！

先安装几个需要的软件包：

```shell
yay -S ccache lzop xz pigz pbzip2 zstd
```

接着打开 `/etc/makepkg.conf`，找到大写的配置项，按下面的内容改：

```shell
CFLAGS="-march=native -O2 -pipe -fstack-protector-strong -fno-plt"
CXXFLAGS="${CFLAGS}"
BUILDDIR=/tmp/makepkg
PKGEXT='.pkg.tar.lzo'
COMPRESSXZ=(xz -c -z - --threads=0)
COMPRESSGZ=(pigz -c -f -n)
COMPRESSBZ2=(pbzip2 -c -f)
COMPRESSZST=(zstd -c -z -q - --threads=0)
BUILDENV=(!distcc color ccache check !sign)
MAKEFLAGS="-j$(nproc)"
```

参考资料：<https://wiki.archlinux.org/index.php/Makepkg>

祝设置顺利！
