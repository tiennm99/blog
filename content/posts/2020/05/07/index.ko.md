---
title: "배터리를 더 오래 쓰는 방법"
date: 2020-05-07
tags: [ "Linux", "Battery" ]
---

#### TLP 설치

```shell
yay -S tlp tlp-rdw
```

저는 비교적 최근에 나온 ThinkPad를 쓰므로 다음 두 패키지도 설치했습니다.

```shell
yay -S acpi_call-dkms tpacpi-bat
```

시작할 때 TLP가 실행되게 합니다.

```shell
systemctl enable tlp-sleep.service
```

다른 권장 설정도 몇 가지 있습니다.

```shell
systemctl enable NetworkManager-dispatcher.service
systemctl mask systemd-rfkill.service
systemctl mask systemd-rfkill.socket
```

`cpupower`와 `thermald`도 유용하니 살펴보세요.

이제 끝입니다. 다음에 만나요!
