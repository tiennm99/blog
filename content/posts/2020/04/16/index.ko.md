---
title: "Zsh와 Antibody"
date: 2020-04-16
tags: [ "Arch", "Linux", "Zsh", "Antibody" ]
---

이 글에서는 Bash와 다른 셸인 Zsh를 소개합니다. 원하는 대로 세세하게 설정할 수 있고, 특히 명령줄을 자주 쓰는 분들에게 편리한 기능이 많습니다.

## Zsh를 설치하고 기본 셸로 설정하기

다음 명령으로 Zsh를 설치합니다.

```shell
yay -S zsh
```

다음 명령으로 Zsh를 기본 셸로 지정합니다.

```shell
chsh -s /bin/bash/zsh
```

## Zsh 맞춤 설정하기

기본 상태의 Zsh는 Bash와 비슷한 평범한 셸이지만, 이것저것 설정하면 '슈퍼 셸'이 됩니다 :v

숙련자라면 코드를 직접 작성해 Zsh를 마음대로 설정할 수 있습니다. 저는 그 정도는 아니라서 잘 알려진 프레임워크 Oh My Zsh와 플러그인 관리자 Antibody를 소개하려고 합니다. 예전에는 Antigen이 있었지만, 제가 보기에는 개발이 더 이상 진행되지 않습니다. 그 뒤를 이은 Antibody는 성능이 더 좋다는 평을 받습니다. 다만 제 경험으로는 Oh My Zsh를 연동하기가 Antigen보다 조금 까다로웠습니다. 자세한 내용은 각 프로젝트의 페이지를 참고하세요.

- <https://github.com/robbyrussell/oh-my-zsh>
- <https://github.com/getantibody/antibody>
- <https://github.com/zsh-users/antigen>

Arch에서 Antibody를 설치하려면 다음 명령을 실행합니다.

```shell
yay -S antibody
```

(공식 페이지에도 나오는 명령이니 출처는 확실해요^^)

Antibody는 기본 설정만 설명하겠습니다. Bash가 `~/.bashrc`를 읽듯 Zsh는 `~/.zshrc`를 읽습니다. Antibody에서는 플러그인 목록을 `~./.zsh_plugins.txt`처럼 별도의 파일에 작성하는 것을 권장합니다. 그런 다음 정적 또는 동적 방식으로 플러그인을 불러올 수 있습니다.
아래는 제가 쓰는 `~./.zsh_plugins.txt` 예시입니다.

```shell
robbyrussell/oh-my-zsh

robbyrussell/oh-my-zsh path:plugins/archlinux
robbyrussell/oh-my-zsh path:plugins/colored-man-pages
robbyrussell/oh-my-zsh path:plugins/colorize
robbyrussell/oh-my-zsh path:plugins/command-not-found
robbyrussell/oh-my-zsh path:plugins/common-aliases
robbyrussell/oh-my-zsh path:plugins/extract
robbyrussell/oh-my-zsh path:plugins/git
robbyrussell/oh-my-zsh path:plugins/git-extras
robbyrussell/oh-my-zsh path:plugins/github
robbyrussell/oh-my-zsh path:plugins/golang
robbyrussell/oh-my-zsh path:plugins/heroku
robbyrussell/oh-my-zsh path:plugins/history
robbyrussell/oh-my-zsh path:plugins/node
robbyrussell/oh-my-zsh path:plugins/npm
robbyrussell/oh-my-zsh path:plugins/pip
robbyrussell/oh-my-zsh path:plugins/python
robbyrussell/oh-my-zsh path:plugins/screen
robbyrussell/oh-my-zsh path:plugins/sudo
robbyrussell/oh-my-zsh path:plugins/systemd
robbyrussell/oh-my-zsh path:plugins/thefuck
robbyrussell/oh-my-zsh path:plugins/vscode
robbyrussell/oh-my-zsh path:plugins/web-search
robbyrussell/oh-my-zsh path:plugins/yarn
robbyrussell/oh-my-zsh path:plugins/z

desyncr/auto-ls
djui/alias-tips
mafredri/zsh-async
srijanshetty/node.plugin.zsh
srijanshetty/zsh-pip-completion
voronkovich/mysql.plugin.zsh
wuotr/zsh-plugin-vscode
zlsun/solarized-man
zpm-zsh/ls
zpm-zsh/ssh
zsh-users/zsh-completions
zsh-users/zsh-autosuggestions
zsh-users/zsh-syntax-highlighting
zsh-users/zsh-history-substring-search

robbyrussell/oh-my-zsh path:themes/candy.zsh-theme
```

이건 어디까지나 예시입니다. 플러그인에 따라 별도의 도구를 설치해야 사용할 수 있어요. 이제 플러그인을 불러오는 방법을 살펴봅시다. 간단히 말하면, 정적 방식은 Antibody를 실행해 `config.sh` 같은 파일을 만들어 두는 방식입니다.

예를 들어 `antibody bundle < ~/.zsh_plugins.txt > ~/.zsh_plugins.sh`를 실행합니다.

그다음 `~/.zshrc`에 `source ~/.zsh_plugins.sh`를 추가하면 됩니다.

이 방법은 동적 방식보다 빠르지만, 플러그인의 새 버전이 나와도 자동으로 업데이트하지 않습니다. 그래서 저는 동적 방식을 씁니다. 제 경험으로는 속도 차이가 크지 않고 여전히 Antigen보다 빠르며, 실행할 때마다 업데이트가 있는지 확인합니다. `~/.zshrc`에 다음 내용을 넣으면 됩니다.

```shell
export ZSH="$(antibody home)/https-COLON--SLASH--SLASH-github.com-SLASH-robbyrussell-SLASH-oh-my-zsh"

source <(antibody init)
antibody bundle < ~/.zsh_plugins.txt
```

제가 쓰는 Oh My Zsh를 Antibody가 바로 알아보지 못해서 첫 줄이 필요합니다. Antigen에서는 `antigen use oh-my-zsh`만 쓰면 됩니다. Antibody에서 Oh My Zsh 플러그인을 불러오려면 줄을 잔뜩 써야 해서 훨씬 번거롭습니다 :/ 다른 방법은 모르겠어요. 찾아보기에는 귀찮고 VS Code의 다중 편집으로도 금방 고칠 수 있으니, 굳이 머리를 쓸 필요는 없죠 :v

설정에 익숙하지 않고 직접 설정하고 싶지도 않다면 Arch의 grml-zsh-config 패키지를 써도 됩니다.

```shell
yay -S grml-zsh-config
```

이 패키지를 설치하면 Arch 설치 미디어에서 쓰던 Zsh와 똑같이 설정됩니다.
직접 설정하고 싶다면 테마와 충돌할 수 있으니 패키지를 지우는 편이 좋습니다. 설정을 고칠 수는 있지만 번거로우니 그냥 지워 버리세요 :v

그럼 다음 글에서 또 만나요!^^
