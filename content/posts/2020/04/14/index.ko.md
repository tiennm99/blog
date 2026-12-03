---
title: "Arch Linux의 Cinnamon 꾸미기"
date: 2020-04-14
tags: [ "Arch", "Linux", "Cinnamon" ]
---

Linux Mint를 설치했을 때의 Cinnamon은 방금 설치한 것보다 훨씬 예쁩니다. 지금 모습은 정말 볼품없죠. Mint처럼 한번 꾸며 봅시다! 😀

## Slick Greeter

Mint가 쓰는 LightDM 로그인 화면입니다. Arch에 설치하면 기본값은 GTK+ Greeter입니다. 다음 명령으로 설치하세요.

```shell
yay -S lightdm-slick-greeter
```

이것도 설치하면 GUI에서 설정을 다듬을 수 있습니다. 물론 .conf 파일을 직접 만져도 되죠 :v.

```shell
yay -S lightdm-settings
```

/etc/lightdm/lightdm.conf 파일을 수정합니다. `[Seat:*]` 아래에서 `greeter-session=example-gtk-gnome`을 찾아 주석을 풀고 `greeter-session=lightdm-slick-greeter`로 바꾸세요.

## 테마와 아이콘

Cinnamon은 처음에 GNOME의 Adwaita를 써서 조금 투박해 보입니다. Mint의 테마와 아이콘을 설치해 봅시다.

```shell
yay -S mint-themes mint-x-icons mint-y-icons
```

설치한 다음 설정의 Appearance → Themes에서 테마와 아이콘을 바꾸면 됩니다.

## 소리

처음에는 효과음조차 없어서 심심하죠. 아래 패키지를 추가합니다.

```shell
yay -S cinnamon-sound-effects mint-sounds
```

설정의 Hardware → Sound에 있는 Sounds 탭에서 조정하세요. (적용되지 않으면 Cinnamon을 다시 시작해 보세요.)

## 필요한 소프트웨어

갓 설치한 Cinnamon에는 쓸 만한 것이 거의 없습니다 :/. 그래서 Cinnamon 전에 gnome 그룹부터 설치하는 것을 권했어요. 스크린샷, 터미널, 소프트웨어 관리 도구처럼 필요한 것들은 아래와 같습니다.

```shell
yay -S gnome-screenshot gnome-terminal gnome-software
```

다만 GNOME은 다른 프로그램도 꽤 많이 ‘덤으로’ 설치합니다 :v. Arch의 목표는 ‘Keep It Simple’이니 GNOME을 통째로 설치하지 않아도 괜찮습니다. 필요한 것만 설치하세요.

Arch의 Cinnamon에서 조금 아쉬운 부분입니다. 다른 데스크톱 환경에는 보통 추가 패키지가 있습니다. `deepin`에는 `deepin-extra`, `gnome`에는 `gnome-extra`, `mate`에는 `mate-extra`가 있습니다. 가볍기로 유명한 `xfce4`도 `xfce4-goodies`가 있는데 `cinnamon`에는 아직 없습니다. Cinnamon용으로 기본 앱을 한꺼번에 갖추고 싶다면 이 정도면 될 것 같습니다.

```shell
yay -S xed xviewer xreader xplayer pix blueberry
```

## Nemo-fileroller

Nemo에 ‘여기에 풀기’ 옵션을 추가하는 패키지입니다. 다음 명령으로 설치하세요.

```shell
yay -S nemo-fileroller
```

설치한 뒤 `nemo -q`로 Nemo를 다시 시작합니다.

이번에는 Mint처럼 꾸미는 것까지만 했습니다. Arch Cinnamon을 더 개성 있고 화려하게 꾸미는 방법은 다른 글에 남겨 둘게요. 다음에 만나요!
