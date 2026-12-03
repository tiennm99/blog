---
title: "LightDM에서 시작할 때 Num Lock 켜기"
date: 2020-05-02
tags: [ "Linux", "Display Manager" ]
---

numlockx를 설치합니다.

```shell
yay -S numlockx
```

`/etc/lightdm/lightdm.conf` 파일을 열어 다음 내용을 추가합니다.

```shell
[Seat:*]
greeter-setup-script=/usr/bin/numlockx on
```

이제 끝입니다!
