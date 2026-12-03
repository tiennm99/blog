---
title: "makepkg のビルドを速くする"
date: 2020-05-05
tags: [ "Arch", "Linux", "AUR" ]
---

AUR のパッケージを速くビルドするための調整を紹介します。ただし、メリットにはリスクもつきもので、状況によってはどこかで思わぬエラーが出るかもしれません :v。

前置きはほどほどに、すぐ試せる手順をどうぞ。

必要なパッケージを入れます。

```shell
yay -S ccache lzop xz pigz pbzip2 zstd
```

次に `/etc/makepkg.conf` を開き、大文字の設定項目を探して以下のように変更します。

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

参考：<https://wiki.archlinux.org/index.php/Makepkg>

うまくいきますように！
