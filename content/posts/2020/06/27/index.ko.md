---
title: "Ubuntu 20.04 설치 후 할 일"
date: 2020-06-27
tags: [ "Ubuntu", "Linux" ]
---

**Ubuntu 20.04를 다시 설치한 뒤 제가 한 기본 작업을 정리했습니다.**

1. 시스템 업데이트

```shell
sudo apt update
sudo apt upgrade
```

2. 필요한 소프트웨어 설치

```shell
sudo apt install gdebi
```

`gdebi`로 설치한 프로그램은 다음과 같습니다.
  - [Google Chrome](https://www.google.com/chrome/)
  - [Visual Studio Code](https://code.visualstudio.com/)
  - [Dropbox](https://www.dropbox.com/install)

그 밖에 써 볼 만한 프로그램도 있습니다.

  - Spotify:
  ```shell
  curl -sS https://download.spotify.com/debian/pubkey.gpg | sudo apt-key add -
  echo "deb http://repository.spotify.com stable non-free" | sudo tee /etc/apt/sources.list.d/spotify.list
  sudo apt-get update && sudo apt-get install spotify-client
  ```

3. `zsh` 설치

```shell
sudo apt install zsh
chsh -s /usr/bin/zsh
```

zsh 플러그인 관리 도구인 `zgen`을 설치합니다. `zgen`은 오래됐지만, Ubuntu 저장소의 `zplug`나 `zsh-antigen`과 비교하면 `zgen`이 훨씬 단순하고 가볍다고 느꼈습니다.

```shell
sudo apt install zgen
```

자신에게 맞게 `.zshrc` 파일을 수정합니다. 제 설정은 다음과 같습니다.

```shell
if [[ -r "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh" ]]; then
  source "${XDG_CACHE_HOME:-$HOME/.cache}/p10k-instant-prompt-${(%):-%n}.zsh"
fi

export GTK_IM_MODULE=ibus
export QT_IM_MODULE=ibus
export XMODIFIERS=@im=ibus
export QT4_IM_MODULE=ibus
export CLUTTER_IM_MODULE=ibus

eval $(thefuck --alias)

source "/usr/share/zgen/zgen.zsh"

if ! zgen saved; then

  zgen oh-my-zsh

  zgen oh-my-zsh plugins/alias-finder
  zgen oh-my-zsh plugins/colored-man-pages
  zgen oh-my-zsh plugins/colorize
  zgen oh-my-zsh plugins/command-not-found
  zgen oh-my-zsh plugins/common-aliases
  zgen oh-my-zsh plugins/extract
  zgen oh-my-zsh plugins/git
  zgen oh-my-zsh plugins/git-auto-fetch
  zgen oh-my-zsh plugins/gitignore
  zgen oh-my-zsh plugins/golang
  zgen oh-my-zsh plugins/gpg-agent
  zgen oh-my-zsh plugins/history
  zgen oh-my-zsh plugins/node
  zgen oh-my-zsh plugins/npm
  zgen oh-my-zsh plugins/python
  zgen oh-my-zsh plugins/sudo
  zgen oh-my-zsh plugins/systemd
  zgen oh-my-zsh plugins/thefuck
  zgen oh-my-zsh plugins/ubuntu
  zgen oh-my-zsh plugins/vscode
  zgen oh-my-zsh plugins/wd
  zgen oh-my-zsh plugins/z

  zgen loadall <<EOPLUGINS
    desyncr/auto-ls
    djui/alias-tips
    srijanshetty/node.plugin.zsh
    voronkovich/mysql.plugin.zsh
    zlsun/solarized-man
    zpm-zsh/ls
    zpm-zsh/ssh
    zsh-users/zsh-autosuggestions
    zsh-users/zsh-syntax-highlighting
    zsh-users/zsh-history-substring-search
EOPLUGINS

  zgen load zsh-users/zsh-completions src

  zgen load romkatv/powerlevel10k powerlevel10k

  zgen save

fi

ZSH_AUTOSUGGEST_HIGHLIGHT_STYLE="fg=#120299,bg=cyan"

[[ ! -f ~/.p10k.zsh ]] || source ~/.p10k.zsh
```

4. `tlp` 설치

```shell
sudo apt install tlp
sudo tlp start
```
