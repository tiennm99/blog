---
title: "makepkg 빌드 속도 높이기"
date: 2020-05-05
tags: [ "Arch", "Linux", "AUR" ]
---

AUR 패키지를 더 빠르게 빌드할 수 있는 설정을 소개합니다. 속도가 빨라지는 대신 상황에 따라 예상 못 한 오류가 생길 수도 있어요 :v.

길게 설명하지 않고 바로 따라 할 수 있는 방법부터 볼게요!

필요한 패키지 몇 개를 설치합니다.

```shell
yay -S ccache lzop xz pigz pbzip2 zstd
```

`/etc/makepkg.conf` 파일을 열고 대문자로 된 항목을 찾아 아래처럼 바꿉니다.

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

참고 자료: <https://wiki.archlinux.org/index.php/Makepkg>

잘 되길 바랍니다!
