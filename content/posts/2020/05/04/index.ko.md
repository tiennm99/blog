---
title: "Arch Linux에서 Steam으로 게임하기"
date: 2020-05-04
tags: [ "Arch", "Linux", "Game", "Steam" ]
---

Steam은 Linux를 챙겨 주는 드문 게임 플랫폼입니다. 대부분의 다른 플랫폼은 Linux를 지원하지 않지만, Steam에는 게이머를 위한 자체 Linux 운영체제 SteamOS가 있고 Ubuntu도 공식 지원합니다. 《Dota 2》와 《CS:GO》처럼 Steam의 이름을 알린 게임도 많습니다. 얼마 전에는 재미있어 보이는 《Dota Underlords》를 해 보고 푹 빠졌는데, 이제 끊기로 결심했어요 ^^. 요즘은 연인과 가볍게 농장을 꾸미는 《Farm Together》만 합니다 :v. 취향에 맞는 게 별로 없었던 Linux 네이티브 게임을 빼면, 제게는 지금 Steam이 Linux에서 게임하기 가장 좋은 플랫폼입니다.

## multilib 활성화

Steam을 설치하기 전에 Arch의 `multi-lib` 저장소를 켭니다. Steam이나 Wine 같은 플랫폼에 필요한 32비트 라이브러리가 들어 있습니다. `/etc/pacman.conf`를 열고 다음 두 줄의 주석을 해제합니다.

```shell
[multilib]
Include = /etc/pacman.d/mirrorlist
```

그다음 시스템을 업데이트합니다.

```shell
yay (hoặc sudo pacman -Syyu)
```

## Steam 설치

이제 Steam을 설치할 수 있습니다.

```shell
yay -S steam
```

## 외장 그래픽으로 게임 실행

노트북에서 Linux를 쓰면 보통 외장 그래픽까지는 잘 신경 쓰지 않습니다. 그때는 Linux를 깔고 게임을 하는 것부터 조금 별났죠 :v. 그래도 Steam에서 게임의 시작 옵션을 아래처럼 지정하면 외장 그래픽으로 실행할 수 있습니다.

```shell
DRI_PRIME=1 %command%
```

## 게임 성능을 높이는 작은 팁

게임 중 시스템 설정을 조정하도록 gamemode를 설치할 수도 있습니다.

```shell
yay -S gamemode
```

그런 다음 gamemoded 서비스를 실행합니다.

```shell
systemctl start gamemoded --user
```

사용하려면 게임의 시작 옵션에 다음을 넣습니다.

```shell
gamemoderun %command%
```

드디어 게임을 열고 즐길 수 있겠네요!
