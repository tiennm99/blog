---
title: "Arch Linux에 부팅 화면 설정하기"
date: 2020-05-03
tags: [ "Arch", "Linux", "Plymouth" ]
---

이 글에서는 Arch Linux에 Plymouth를 설치해 부팅 화면을 표시하는 방법을 소개합니다. Windows의 빙글빙글 도는 점이나 Ubuntu의 흰색과 주황색 점 다섯 개(20.04에서는 바뀌었지만요), Fedora의 회전하는 원과 비슷합니다.

**참고** 설치 방법을 소개하지만, 저는 부팅이 느려지는 것 같아서 이제 Plymouth를 쓰지 않습니다.

## Plymouth 설치하기

```shell
yay -S plymouth
```

`/etc/mkinitcpio.conf` 파일을 열고 HOOKS 줄의 base와 udev 뒤에 plymouth를 추가합니다.

```shell
HOOKS=(base udev plymouth ...)
```

/etc/default/grub 파일에서 커널 매개변수를 다음과 같이 수정합니다.

```shell
GRUB_CMDLINE_LINUX_DEFAULT="quiet splash loglevel=3 rd.udev.log_priority=3 vt.global_cursor_default=0"
```

그런 다음 GRUB 설정도 갱신하세요!

위 설정은 예시입니다. Silent Boot에 관한 자세한 내용은 <https://wiki.archlinux.org/index.php/Silent_boot>에서 확인할 수 있습니다.

initramfs를 다시 생성합니다.

```shell
sudo mkinitcpio -P
```

## 테마 설치하기

AUR에도 테마가 많지만, GitHub 같은 외부 사이트에서 더 찾아볼 수 있습니다. 원하는 테마를 `/usr/share/plymouth/themes` 디렉터리에 복사합니다.

설치된 테마를 확인합니다.

```shell
plymouth-set-default-theme -l
```

Plymouth를 설치하면 기본적으로 다음 테마가 들어 있습니다.

```shell
details glow solar spinner tribar fade-in script spinfinity text
```

예를 들어 script 테마로 바꾸려면 다음 명령을 사용합니다.

```shell
plymouth-set-default-theme -R script
```

Plymouth 화면을 더 일찍 표시하려면 `/etc/plymouth/plymouthd.conf` 파일에서 `ShowDelay=5`의 값을 5에서 0으로 바꾸세요!

화면 전환을 더 부드럽게 하려면 디스플레이 매니저를 바꿔 보세요. 예를 들어 `lightdm`을 쓰고 있다면 `lightdm-plymouth`로 바꿉니다.

암호화를 사용할 때 적용할 수 있는 설정도 몇 가지 있습니다. 해당하는 분이 많지 않을 것 같아서 여기서는 생략할게요. 필요하면 제 팬 페이지로 메시지를 보내 주세요. 다음에 또 만나요.
