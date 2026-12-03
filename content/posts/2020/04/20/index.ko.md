---
title: "SSD에서 TRIM 자동 실행하기"
date: 2020-04-20
tags: [ "Arch", "Linux", "SSD" ]
---

`util-linux` 패키지는 `systemd`용 `fstrim.service`와 `fstrim.timer`를 제공합니다. 다음과 같이 `fstrim.timer`를 켜면 됩니다.

```shell
sudo systemctl enable fstrim.timer
```

기본 주기는 일주일입니다.

다음에 만나요!
