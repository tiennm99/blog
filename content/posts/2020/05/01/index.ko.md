---
title: "GRUB에 테마 적용하기"
date: 2020-05-01
tags: [ "Arch", "Linux", "GRUB" ]
---

GRUB 화면을 더 보기 좋게 꾸미고 싶나요? 오늘은 간단한 꾸미기 방법을 소개합니다. 여기서는 Arch 저장소에 있는 litarvan 테마를 예로 듭니다.

```shell
yay -S grub-theme-vimix
```

그다음 `/etc/default/grub` 파일에 아래 줄을 추가합니다.

```shell
GRUB_THEME=”/usr/share/grub/themes/Vimix/theme.txt”
```

GRUB을 갱신하고 재부팅해서 확인해 보세요! 😀

```shell
grub-mkconfig -o /boot/grub/grub.cfg
```

이 테마가 마음에 들지 않으면 다른 테마를 내려받거나 직접 만들어도 됩니다. 위의 `/usr/share`처럼 시스템이 사용자 권한 없이 접근할 수 있는 디렉터리에 두세요.

멋진 GRUB 화면을 만드세요. 다음에 만나요!
