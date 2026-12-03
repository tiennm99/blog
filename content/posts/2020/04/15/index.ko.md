---
title: "Arch Linux에서 쓸 만한 소프트웨어 몇 가지"
date: 2020-04-15
tags: [ "Arch", "Linux" ]
---

이 글에서는 Arch Linux를 쓰는 IT 전공 학생인 제게 필요할 만한 소프트웨어를 몇 가지 소개합니다.

## 웹 브라우저

웹 브라우저는 중요하죠. Facebook을 둘러볼 때도, 이 블로그를 볼 때도 필요하니까요 :v. Edge가 Firefox를 제치고 브라우저 인기 순위 2위에 올랐지만, 아직 Linux용 Edge는 없습니다. 그래서 Linux에서는 여전히 Chrome과 Firefox가 대표적인 브라우저라고 할 수 있습니다. 다음 명령으로 설치합니다.  
Chrome은 `yay -S google-chrome`  
Firefox는 `yay -S firefox`  
그 밖에도 Brave(`brave-bin`), Chromium(`chromium`), Opera(`opera`), Vivaldi(`vivaldi`) 등의 브라우저가 있습니다.  
다른 브라우저는 <https://wiki.archlinux.org/index.php/List_of_applications/Internet#Web_browsers>에서 살펴보세요!

## 베트남어 입력기

오랫동안 Linux에서 베트남어를 입력하기가 어려웠는데요 :v, 최근에 꽤 괜찮은 입력기인 [ibus-bamboo](https://github.com/BambooEngine/ibus-bamboo)를 찾았습니다. 기본 입력 모드는 `ibus-unikey`와 비슷합니다. 단축키 _Shift+~_로 앱마다 다른 입력 모드를 선택할 수 있고, 모드가 무려 7가지라 상황에 맞춰 바꿔 쓸 수 있어요. 예를 들어 저는 4번 모드인 ForwardKeyEvent II로 이 글을 쓰고 있습니다. 설치 명령은 다음과 같습니다.

```shell
yay -S ibus-bamboo
```

Ibus Preference에서 ibus-bamboo를 입력기로 추가한 다음, Startup Application에 다음 명령을 추가하세요.

```shell
ibus-daemon -drx
```

그러면 시스템이 시작될 때 Ibus도 함께 실행됩니다!

## 화면 캡처 프로그램

`gnome-screenshot` 외에는 예전에 Shutter를 썼지만, 아쉽게도 개발이 중단됐습니다. 대신 찾은 `flameshot`도 꽤 편리해요. 캡처할 영역을 선택하고, 선택한 뒤에도 영역을 조정할 수 있습니다. 다음 명령으로 설치합니다.

```shell
yay -S flameshot
```

## 오피스 프로그램

문서, 스프레드시트, 프레젠테이션 작업을 하려면 오피스 프로그램이 하나쯤 필요하죠. 저는 주로 LibreOffice를 씁니다. 설치도 간단해요. Arch에는 fresh와 still 두 버전이 있고, 저는 보통 fresh를 씁니다.

```shell
yay -S libreoffice-fresh
```

LibreOffice 외에도 Arch에서 Calligra(`calligra`), OnlyOffice(`onlyoffice-bin`), OpenOffice(`openoffice`), SoftMaker Office(`freeoffice`), WPS Office(`wps-office`) 등 여러 오피스 제품군을 선택할 수 있습니다. 제품군의 개별 프로그램을 대신하는 독립 앱도 있습니다. LibreOffice에서는 ibus가 무리 없이 동작했지만, 다른 제품군에서는 `/etc/profile`에 다음 줄을 추가해야 했습니다.

```shell
export GTK_IM_MODULE=ibus
export XMODIFIERS=@im=ibus
export QT_IM_MODULE=ibus
```

## 터미널

기본 터미널인 gnome-terminal을 써도 됩니다. 저는 주로 Terminator와 Guake를 쓰는데, Terminator는 설치 후 설정 글에서 이미 설치 방법을 다뤘으니 여기서는 Guake만 추가합니다.

```shell
yay -S guake
```

Guake는 F12 단축키로 터미널을 빠르게 열 수 있고, 자동으로 숨기거나 시스템이 시작될 때 함께 실행되도록 설정할 수도 있어서 편리합니다.

## 메시지를 한곳에서 관리하기

Rambox를 쓰면 여러 서비스를 한곳에 모아 편하게 메시지를 주고받을 수 있습니다. Messenger, Skype, Telegram은 물론 Gmail이나 Outlook 같은 이메일 서비스도 관리할 수 있습니다. 다음 명령으로 설치합니다.

```shell
yay -S rambox-bin
```

## 클립보드 관리

코드를 잔뜩 복사해 뒀다가 한꺼번에 붙여 넣고 싶으신가요 :v? 복사할 때마다 탭을 옮겨 붙여 넣기 번거롭다면 클립보드 관리 프로그램을 쓸 때입니다. 저는 CopyQ를 씁니다.

```shell
yay -S copyq
```

## 클라우드 동기화

아쉽게도 학생들이 많이 쓰는 두 클라우드 서비스인 Google Drive와 OneDrive는 Linux를 공식 지원하지 않습니다. 학생 이메일로 가입하면 Google Drive는 무제한이고 OneDrive는 5 TB를 제공하는데 말이죠. 대체 방법은 여러 가지지만 제대로 동작할지 알 수 없어 저는 쓰지 않습니다. 대신 Dropbox를 씁니다.

```shell
yay -S dropbox
```

그 밖에도 MEGA(`megasync`)나 Nextcloud(다른 사람이 호스팅하는 서버를 쓴다면 `nextclout-client`)처럼 Linux를 지원하는 서비스가 많습니다.
다른 서비스는 아래 목록을 참고하세요.
<https://wiki.archlinux.org/index.php/List_of_applications/Internet#Cloud_synchronization_clients>

## 개발 도구

요즘 Neovim에 익숙해지려고 써 보고 있습니다.

```shell
yay -S neovim
```

익숙해질 때까지는 계속 VS Code를 쓸 생각입니다.
VS Code는 지금 제가 가장 마음에 들어 하는 편집기입니다.

```shell
yay -S visual-studio-code-bin
```

## TeamViewer

TeamViewer로 누구나 원격 연결을 할 수 있어요 :v.

```shell
yay -S teamviewer
```

연결하려면 teamviewerd 서비스를 활성화해야 합니다.

```shell
sudo systemctl enable teamviewerd
```

그런 다음 재시작하면 사용할 수 있습니다.

## 파일 비교 프로그램

```shell
yay -S meld
```

## 가상 머신을 실행하는 가상화 프로그램

gnome 패키지 그룹을 설치하면 gnome-boxes도 이미 들어 있지만, 제게는 여전히 Linux에서 VirtualBox가 최고입니다 :v. Arch 기본 커널을 쓴다면 dkms를 설치할 수 있도록 linux-headers도 추가해야 합니다.

```shell
yay -S linux-headers
yay -S virtualbox
```

## 불필요한 파일 정리 프로그램

BleachBit은 오래전부터 Windows의 CCleaner에 견줄 만큼 유명했습니다 :). 다음 명령으로 설치합니다.

```shell
yay -S bleachbit
```

## 다운로드 관리 프로그램

Uget은 Windows에서 쓰는 그 훌륭한 Internet Download Manager(IDM)만큼은 아니지만, 아쉬운 대로 쓸 만합니다. 이참에 `aria2` 플러그인도 함께 설치합니다.

```shell
yay -S uget aria2
```

괜찮은 프로그램을 더 찾으면 이 글에 추가할게요! 다음에 또 만나요.
