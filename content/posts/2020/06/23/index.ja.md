---
title: "Hugo でブログを書く"
date: 2020-06-23
tags: [ "Hugo", "Blog" ]
---

ご存じのとおり、このブログは Hugo で作っています。この記事では、Hugo で同じような静的サイトを作る手順を紹介します。

1. まず Hugo をインストールします。

```shell
yay -S hugo
```

2. 作業ディレクトリに移動し、Hugo で新しいサイトを入れるディレクトリを作ります。ここでは `miti99` を作ります。

```shell
hugo new site miti99
```

すでに Git リポジトリを作ってクローンしてあり、そのディレクトリにサイトを作りたい場合は、末尾に `--force` を付けます。

```shell
hugo new site miti99 --force
```

3. 作成したディレクトリに移動し、サイトのテーマをダウンロードします。テーマは Hugo のテーマサイト（<https://themes.gohugo.io/>）で探せます。ここでは [`Beautiful Hugo`](https://themes.gohugo.io/beautifulhugo/) を選びました。

```shell
cd miti99
git init # サイト用のリポジトリを git clone した場合はこの手順を飛ばす
git submodule add https://github.com/halogenica/beautifulhugo.git themes/beautifulhugo
```

試しに exampleSite をコピーします。

```shell
\cp -rf themes/beautifulhugo/exampleSite/* .
```

4. 次のコマンドでサイトをプレビューします。

```shell
hugo server
```

5. `config.toml` や `content` 内のファイルを編集して、自分のサイトに仕上げます。必要に応じてほかのファイルも変更できます。選んだテーマの機能を活用できるよう、付属のサンプルファイルも参考にしてください！

サイトをビルドして GitLab Pages や GitHub Pages、Firebase Hosting などにデプロイする方法は、別の記事で紹介します。それではまた！
