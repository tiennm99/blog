---
title: "Zsh 和 Antibody"
date: 2020-04-16
tags: [ "Arch", "Linux", "Zsh", "Antibody" ]
---

这篇文章想介绍一下 Zsh。它是 Bash 之外的另一种 shell，可定制的地方很多，用起来很方便，尤其适合经常用命令行的人。

## 安装 Zsh 并设为默认 shell

先安装 Zsh。

```shell
yay -S zsh
```

再把 Zsh 设为默认 shell。

```shell
chsh -s /bin/bash/zsh
```

## 定制 Zsh

默认的 Zsh 和 Bash 一样，只是个普通的 shell。定制之后，它就变成“超级 shell”了 :v

如果你是高手，可以自己写代码，按喜好手动定制 Zsh。我没那么厉害，所以想给大家介绍比较有名的框架 oh-my-zsh 和插件管理器 Antibody。以前有 Antigen，不过我看它已经停止开发了，后来接替它的是 Antibody，性能比较起来更好。不过，我觉得在 Antibody 里集成 oh-my-zsh 比在 Antigen 里更别扭。想了解更多，可以去看看这几个项目的主页。

- <https://github.com/robbyrussell/oh-my-zsh>
- <https://github.com/getantibody/antibody>
- <https://github.com/zsh-users/antigen>

在 Arch 上可以这样安装 Antibody。

```shell
yay -S antibody
```

（这条命令项目主页上就有哦 ^^，来源可靠。）

这里我只讲 Antibody 的基本配置。Zsh 会读取 `~/.zshrc`，就像 Bash 会读取 `~/.bashrc` 一样。不过 Antibody 建议把插件列表另写到一个文件里，比如 `~./.zsh_plugins.txt`，然后从静态和动态两种方式中选一种来加载。
下面是我的 `~./.zsh_plugins.txt` 的示例内容。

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

这只是个示例，有些插件得另外装工具才能用。接下来说说怎么加载。简单来说，静态加载就是运行 Antibody，让它生成一个 `config.sh` 之类的文件。

例如，可以运行 `antibody bundle < ~/.zsh_plugins.txt > ~/.zsh_plugins.sh`。

然后在 `~/.zshrc` 里加上 `source ~/.zsh_plugins.sh` 就行了。

静态加载比动态加载快，但插件有新版本时不会自动更新。所以我用的是动态加载。我觉得它慢不了多少，而且依然比 Antigen 快，还能经常更新，每次运行都会检查更新。在 `~/.zshrc` 里加上下面这些就行。

```shell
export ZSH="$(antibody home)/https-COLON--SLASH--SLASH-github.com-SLASH-robbyrussell-SLASH-oh-my-zsh"

source <(antibody init)
antibody bundle < ~/.zsh_plugins.txt
```

我用的是 Oh-My-Zsh，Antibody 又识别不了，所以才需要第一行。用 Antigen 时只要写 `antigen use oh-my-zsh` 就行。在 Antibody 里加载 oh-my-zsh 的插件也麻烦得多 :/，得写一大堆行。我也不知道有没有别的办法，懒得试，用 VS Code 的多光标编辑改起来也快，就不费脑筋了 :v

如果你不太熟悉这些，也不想自己定制，可以用 Arch 的 grml-zsh-config 软件包。

```shell
yay -S grml-zsh-config
```

这个软件包会把 Zsh 配置成和安装 Arch 时用的安装环境一模一样。
如果想自己定制，最好把它卸掉，因为它会和主题配置冲突。倒也可以改，但太麻烦了，干脆卸掉就完事了 :v

大家再见，下篇文章见！^^
