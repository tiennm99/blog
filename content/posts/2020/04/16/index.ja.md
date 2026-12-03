---
title: "Zsh と Antibody"
date: 2020-04-16
tags: [ "Arch", "Linux", "Zsh", "Antibody" ]
---

この記事では Bash とは別のシェル、Zsh を紹介します。カスタマイズの自由度が高く、便利な機能も多いので、特にコマンドをよく使う人に向いています。

## Zsh をインストールしてデフォルトのシェルにする

Zsh をインストールします。

```shell
yay -S zsh
```

Zsh をデフォルトのシェルにします。

```shell
chsh -s /bin/bash/zsh
```

## Zsh をカスタマイズする

初期状態の Zsh は Bash と同じように普通のシェルですが、カスタマイズすると「スーパーシェル」になります :v

詳しい人なら、コードを書いて Zsh を自分好みに設定できます。私はそこまで詳しくないので、有名なフレームワーク Oh My Zsh と、プラグインマネージャーの Antibody を紹介します。以前は Antigen がありましたが、私の見る限り開発が止まっていました。代わりに使える Antibody は、比較すると性能が良いとされています（個人的には、Oh My Zsh との連携は Antigen のほうが素直だと感じます）。詳しくは、それぞれの公式ページを見てみてください。

- <https://github.com/robbyrussell/oh-my-zsh>
- <https://github.com/getantibody/antibody>
- <https://github.com/zsh-users/antigen>

Arch に Antibody をインストールします。

```shell
yay -S antibody
```

（公式ページにも載っているので、出どころは確かです ^^）

Antibody の基本的な設定を紹介します。Zsh が読み込む設定ファイルは `~/.zshrc` で、Bash の `~/.bashrc` に相当します。ただし、Antibody ではプラグインを `~./.zsh_plugins.txt` のような別ファイルに書くことが推奨されています。読み込み方は静的と動的の 2 通りです。
私の `~./.zsh_plugins.txt` の例は次のとおりです。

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

これはあくまで一例です。プラグインによっては、使う前に別のツールをインストールする必要があります。では、読み込み方に移ります。ざっくり言うと、静的に読み込む場合は Antibody を実行して `config.sh` のようなファイルを生成します。

例として、`antibody bundle < ~/.zsh_plugins.txt > ~/.zsh_plugins.sh` を実行します。

あとは `~/.zshrc` に `source ~/.zsh_plugins.sh` の行を追加するだけです。

この方法は動的な読み込みより速いのですが、新しいバージョンが出てもプラグインは自動更新されません。そこで私は動的に読み込んでいます。体感ではそれほど遅くならず、Antigen よりは速いままです。起動のたびに更新を確認するので、プラグインもこまめに更新されます。`~/.zshrc` に次のように書くだけです。

```shell
export ZSH="$(antibody home)/https-COLON--SLASH--SLASH-github.com-SLASH-robbyrussell-SLASH-oh-my-zsh"

source <(antibody init)
antibody bundle < ~/.zsh_plugins.txt
```

最初の行が必要なのは、私が使っている Oh My Zsh を Antibody がそのままでは認識してくれないからです。Antigen なら `antigen use oh-my-zsh` だけで済みます。Antibody で Oh My Zsh のプラグインを読み込むには、たくさん行を書かなければならず、ずっと面倒です :/（ほかのやり方もあるかもしれませんが、試すのが面倒でした。VS Code の複数箇所編集ですぐ書けるので、あれこれ考えずに済ませました :v）

設定に詳しくなく、特にカスタマイズするつもりもないなら、Arch の grml-zsh-config パッケージを使えます。

```shell
yay -S grml-zsh-config
```

このパッケージを入れると、Zsh が Arch のインストールメディアとまったく同じ設定になります。
自分でカスタマイズしたいなら、テーマの設定と競合するので削除したほうが楽です。調整もできますが、手間がかかるので、いっそ外してしまいましょう :v

それでは、また次の記事でお会いしましょう！ ^^
