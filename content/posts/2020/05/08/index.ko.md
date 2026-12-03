---
title: "systemd-swap"
date: 2020-05-08
tags: [ "Arch", "Linux", "Systemd" ]
---

사용량에 따라 스왑을 동적으로 만드는 서비스입니다. 처음에는 512MiB지만 사용하다 보면 **자동으로** 늘어납니다. 다음과 같이 설치합니다.

```shell
yay -S systemd-swap
```

`/etc/systemd/swap.conf` 파일에 아래 설정을 넣습니다.

```shell
swapfc_enabled=1
```

그다음 systemd-swap 서비스를 활성화합니다.

```shell
sudo systemctl enable systemd-swap
```

이제 끝입니다!
