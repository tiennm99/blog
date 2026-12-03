---
title: "Arch Linux 설치 후 설정"
date: 2020-04-08
tags: [ "Arch", "Linux" ]
---

Arch Linux 설치 글에 이어, 재부팅해서 쓰기 전에 해 두면 좋겠다고 생각하는 설정을 소개합니다.

## Arch Linux에 데스크톱 환경 설치

앞의 설치 글에 나온 단계를 마치면 Arch Linux를 쓸 수 있지만 아직 콘솔만 있습니다. 데스크톱 환경을 설치하려면 아래처럼 하세요. 아직 `arch-chroot`에 들어가 있는 상태입니다.

```shell
pacman -S xorg-server
pacman -S cinnamon
```

저는 데스크톱 환경(DE)으로 Cinnamon을 씁니다. 이후 안내도 Cinnamon을 기준으로 할게요. Arch가 지원하는 여러 데스크톱 환경은 <https://wiki.archlinux.org/index.php/Desktop_environment,>에서 볼 수 있으니 GNOME이나 KDE처럼 자신에게 맞는 것을 고르세요. 개발자에게 어울리는 ‘멋진’ 환경이라고 할 만한 i3도 지원하지만, 저는 아직 그렇게 능숙하지 않아서 안 써 봤습니다 :v. Cinnamon도 GTK 기반이므로 GNOME을 설치해 다른 앱을 더 쓸 수도 있습니다.

```shell
pacman -S lightdm lightdm-gtk-greeter
```

저는 디스플레이 매니저로 LightDM을 씁니다. GNOME을 쓰면 기본으로 GDM이 설치됩니다.

```shell
systemctl enable lightdm
```

이렇게 하면 시스템이 시작할 때 LightDM 서비스도 실행됩니다. 다른 디스플레이 매니저를 쓴다면 이름을 바꿔 주세요.

```shell
systemctl enable NetworkManger
```

(네트워크 관리 서비스입니다. 주로 Wi-Fi에 쉽게 연결하는 데 씁니다.)

## 사용자 추가

기본 상태에는 root 사용자만 있습니다. 평소 로그인할 때는 별도 계정을 만드는 편이 좋습니다.

```shell
useradd -m -G wheel -s /bin/bash tien
```

(-m은 /home/tien 같은 홈 디렉터리를 만듭니다. -G wheel은 나중에 sudo 권한을 줄 때 쓰는 wheel 그룹에 사용자를 추가합니다. -s /bin/bash는 셸을 지정합니다. 여기서는 Bash를 쓰고, 나중에 설정을 더 쉽게 바꿀 수 있는 Zsh를 소개할게요. tien은 만들 사용자 이름입니다. 제 이름이 Tiến이라 tien으로 했어요 :v.)

### sudo 권한 주기

```shell
pacman -S sudo
```

(물론 권한을 주려면 sudo부터 설치해야죠 :v.)

```shell
pacman -S neovim
```

(제가 파일을 수정할 때 쓸 편집기입니다. Vim, vi, nano 등 취향대로 골라도 됩니다. 저는 Neovim이 좋아서 설치합니다 :))
`EDITOR=nvim visudo`(visudo는 기본으로 vi를 쓰므로 Neovim을 사용하려면 EDITOR를 지정해야 합니다.)

`wheel ALL=(ALL) ALL` 줄의 주석을 풀고 저장한 뒤 종료하면 끝입니다 :D.

## 터미널 설치

Cinnamon만 설치했다면 처음에는 터미널이 없습니다. 명령을 입력하려면 다른 TTY(Ctrl + Alt + Fx, x는 2~6)로 전환해야 합니다. 여기서는 Terminator를 설치할게요.

```shell
pacman -S terminator
```

이제 ‘쓸 만한’ 시스템이 됐습니다. 다음에는 Arch를 꾸미고 설정을 다듬는 방법도 쓸게요. 또 만나요!
