---
title: "安装 Ubuntu 20.04 后要做的事"
date: 2020-06-27
tags: [ "Ubuntu", "Linux" ]
---

**这篇文章整理了我重装 Ubuntu 20.04 后做的一些基本设置。**

1. 更新系统

```shell
sudo apt update
sudo apt upgrade
```

2. 安装一些必要的软件

```shell
sudo apt install gdebi
```

我用 `gdebi` 安装了这些软件：
  - [Google Chrome](https://www.google.com/chrome/)
  - [Visual Studio Code](https://code.visualstudio.com/)
  - [Dropbox](https://www.dropbox.com/install)

还有一些不错的软件：

  - Spotify:
  ```shell
  curl -sS https://download.spotify.com/debian/pubkey.gpg | sudo apt-key add -
  echo "deb http://repository.spotify.com stable non-free" | sudo tee /etc/apt/sources.list.d/spotify.list
  sudo apt-get update && sudo apt-get install spotify-client
  ```

3. 安装 `zsh`

```shell
sudo apt install zsh
chsh -s /usr/bin/zsh
```

安装 zsh 插件管理工具 `zgen`。虽然 `zgen` 已经有些年头了，但和 Ubuntu 软件仓库里的 `zplug`、`zsh-antigen` 相比，我觉得 `zgen` 简单轻便得多。

```shell
sudo apt install zgen
```

按自己的需要修改 `.zshrc` 文件。下面是我的配置：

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

4. 安装 `tlp`

```shell
sudo apt install tlp
sudo tlp start
```
