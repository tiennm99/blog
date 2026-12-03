---
title: "Windows で Claude Code と Serena MCP をセットアップする"
date: 2025-07-27
tags: ["Claude", "Claude Code", "Serena", "MCP"]
---

_最近は AI で書いた Newsletter を立て続けに出していて、少し単調になってきました。ちょうど Claude Code と Serena の組み合わせを試してみたらなかなかよかったので、今回は気分を変えて自分で記事を書きます。_

## はじめに

最近、Claude Code が使える Claude Pro にお金を払って加入し、いろいろ試してみました。なかなか面白いです。ほかのエージェントより気に入ったのは、CLI から使えて、新しい IDE を入れる必要がないところです（私は VS Code より JetBrains の IDE に慣れています。Cursor や Windsurf はマシン間で設定を同期できないのが不便ですが、Claude Code ではプロジェクトの設定を共有できます）。Anthropic 自身の Claude モデルなので、Claude Code で使うほうがずっとよく最適化されているんじゃないかとも思います :v

この記事では、Windows に Claude Code と Serena をセットアップする方法を紹介します。[Claude Code はすでに Windows に対応しています](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md#:~:text=Added%20support%20for%20native%20Windows)が、最近試したところ、新しいファイルを作るときにまだよくエラーが出ました。パスの `/` と `\` の違いが原因かもしれないので、今は引き続き WSL 経由で使っています。Java プロジェクト向けに Serena を設定する方法も紹介します。

では、さっそく始めましょう！

## WSL をインストールする

これは簡単です。<https://learn.microsoft.com/en-us/windows/wsl/install> の手順に沿って進めます。

要するに、次のコマンドを実行します。

```
wsl --install
```

コマンドが終わったら再起動します。再起動後に Ubuntu がインストールされるので、案内に従ってディストリビューションのユーザー名とパスワードを設定します。

## Claude Code をインストールする

### Node.js をインストールする

[Claude Code に必要な Node.js は 18 以上です](https://docs.anthropic.com/en/docs/claude-code/setup#:~:text=Software%3A%20Node.js%2018%2B)。今 WSL をインストールすると Ubuntu 24.04 が入り、標準の nodejs パッケージもすでに 18.x です。それでも私は、最新の LTS 版（現在は 22.x）を使うほうがいいと思います。将来 Claude Code の動作要件が変わっても、そのまま使えるかもしれません :v。そこで、<https://nodesource.com/products/distributions> の手順に沿って進めます。

コマンドをまとめると、次のとおりです。

```
sudo apt-get install -y curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt-get install -y nodejs
node -v
```

続いて npm のグローバルインストール先を、ホームディレクトリの下に設定します。root 権限なしで実行したときの権限エラーを防ぐためです。手順は <https://docs.anthropic.com/en/docs/claude-code/troubleshooting#alternative-solution%3A-create-a-user-writable-npm-prefix-for-global-installs> にあります。

コマンドをまとめると、次のとおりです。

```
mkdir -p ~/.npm-global
npm config set prefix ~/.npm-global
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc
```

### Claude Code をインストールする

<https://docs.anthropic.com/en/docs/claude-code/setup> の手順に沿って進めます。

コマンドは次のとおりです。

```
npm install -g @anthropic-ai/claude-code
```

その後、`claude` を実行して、Claude Pro アカウントか Anthropic の API_KEY でログインします。

## Serena をインストールする

### uv をインストールする

<https://docs.astral.sh/uv/getting-started/installation/> の手順に沿って進めます。

コマンドは次のとおりです。

```
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### プロジェクトに Serena を設定する

`cd` でプロジェクトのディレクトリに移動し、次のコマンドを実行します。

```
claude mcp add -s project serena -- uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project $(pwd)
```

これで設定は完了です。プロジェクト内で `claude` を実行するたびに Serena MCP も起動します（Claude Code がどの MCP サーバーを起動するか確認してくることがあるので、`claude` を起動したときの表示は確認してください）。

## Java プロジェクトで Serena をセットアップする

[Serena は現在、Linux や macOS で Java プロジェクトを扱うときに問題が出る場合があります](https://github.com/oraios/serena?tab=readme-ov-file#claude-code:~:text=There%20may%20be%20issues%20with%20java%20on%20macos%20and%20linux)。私も Gradle を使うプロジェクトで試しましたが、権限エラーで java コマンドを実行できないことがよくありました。同じコマンドはターミナルから問題なく実行でき、パスや chmod にも問題は見当たりませんでした。そこで、ちょっとした回避策として、Serena サーバーを Windows 側で動かし、Serena MCP クライアントを SSE で接続します。手順は次のとおりです。

### Windows 側

#### Python をインストールする

ここは簡単です。公式サイト <https://www.python.org/downloads/> からダウンロードしてインストールします。

#### uv をインストールする

コマンドは次のとおりです。

```
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
```

または、こちらを使います。

```
pip install uv
```

#### Serena サーバーを起動する

プロジェクトのディレクトリでコマンドプロンプトか PowerShell を開き、次のコマンドを実行します。

```
uvx --from git+https://github.com/oraios/serena serena-mcp-server --context ide-assistant --project . --transport sse --port 9121
```

### WSL 側

#### ホストの IP アドレスを調べる

WSL から接続するためのホストの IP アドレスを、<https://learn.microsoft.com/en-us/windows/wsl/networking> の手順で調べます。

コマンドは次のとおりです。

```
ip route show | grep -i default | awk '{ print $3}'
```

出力された IP アドレスを控えておきます。例えば、私の環境では `172.21.0.1` です。

**補足：** WSL 1 なら IP アドレスは 127.0.0.1 です。

#### Serena MCP クライアントを設定する

`cd` でプロジェクトのディレクトリに移動し、次のコマンドを実行します。

```
claude mcp add -s project --transport sse serena http://172.21.0.1:9121/sse
```

`172.21.0.1` は、前の手順で表示された IP アドレスに置き換えてください。

その後 `claude` を実行すると、ホストで動いている MCP サーバーに接続できます。

**注意：** Java プロジェクトでは Serena のセットアップに時間がかかり、数分ほど待つこともあります。進み具合はダッシュボード（既定では <http://127.0.0.1:24282/dashboard/index.html>）で確認してください。

## まとめ

以上が、Windows で Claude Code と Serena MCP をセットアップする方法です。ここまで読んでいただき、ありがとうございます。何か問題があれば、下のコメント欄に書いてください。後でお返事します。それでは、また次の記事でお会いしましょう。

追伸：今は Claude Code を使ってリファクタリングを試しています。うまく終わって効果があって、書く気力も残っていたら、その話も記事にします。へへ :v

## 2025 年 7 月 29 日の追記

大きなプロジェクトでは、`serena-mcp-server` を起動する前に、次の案内に従って `index-project` を実行しておくのがおすすめです。uvx --from git+https://github.com/oraios/serena index-project

コマンドは次のとおりです。

```
uvx --from git+https://github.com/oraios/serena serena project index
```
