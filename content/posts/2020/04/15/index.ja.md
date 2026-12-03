---
title: "Arch Linux で役立つソフトウェア"
date: 2020-04-15
tags: [ "Arch", "Linux" ]
---

この記事では、Arch Linux を使う情報技術専攻の学生として、あると便利だと思うソフトウェアをいくつか紹介します。

## ウェブブラウザー

Facebook を見たり、このブログを読んだりするにも、ウェブブラウザーは欠かせませんよね :v。Edge は Firefox を抜いてブラウザーのシェアで 2 位になりましたが、まだ Linux 版がありません。なので、私たち Linux ユーザーの間では Chrome と Firefox が引き続き人気の 2 つと言えそうです。インストールは次のとおりです。  
Chrome：`yay -S google-chrome`  
Firefox：`yay -S firefox`  
ほかにも Brave（`brave-bin`）、Chromium（`chromium`）、Opera（`opera`）、Vivaldi（`vivaldi`）などがあります。  
詳しくは <https://wiki.archlinux.org/index.php/List_of_applications/Internet#Web_browsers> を見てみてください！

## ベトナム語入力

Linux でベトナム語を入力するのは、長いこと悩みの種でした :v。でも最近、なかなかいい入力メソッドの [ibus-bamboo](https://github.com/BambooEngine/ibus-bamboo) を見つけました。デフォルトでは `ibus-unikey` によく似ていますが、ショートカットの _Shift+~_ で、アプリごとに入力モードを切り替えられます。モードは全部で 7 つあり、使い方に合ったものを選べます。例えば、このブログを書くときはモード 4 の ForwardKeyEvent II を使っています。インストールは次のとおりです。

```shell
yay -S ibus-bamboo
```

Ibus Preference で ibus-bamboo を入力メソッドに追加します。それから、次のコマンドを Startup Application に追加してください。

```shell
ibus-daemon -drx
```

これでシステムと一緒に IBus が起動します！

## スクリーンショット

以前は `gnome-screenshot` のほかに Shutter を使っていましたが、残念ながら開発が止まってしまいました。代わりに見つけた `flameshot` は、撮影範囲を選んでから調整もできて、なかなか便利です。インストールは次のとおりです。

```shell
yay -S flameshot
```

## オフィスソフト

文書や表計算、プレゼン資料などを扱うには、オフィススイートが欲しいところです。私は普段 LibreOffice を使っています。インストールは簡単で、Arch には fresh と still の 2 種類があります。私はよく fresh を使います。

```shell
yay -S libreoffice-fresh
```

LibreOffice のほかにも、Arch では Calligra（`calligra`）、OnlyOffice（`onlyoffice-bin`）、OpenOffice（`openoffice`）、SoftMaker Office（`freeoffice`）、WPS Office（`wps-office`）など、いろいろ選べます。スイートの各アプリの代わりになる単体のソフトもあります。LibreOffice では IBus がそのまま快適に動きますが、ほかのスイートでは `/etc/profile` に次の行を追加する必要がありました。

```shell
export GTK_IM_MODULE=ibus
export XMODIFIERS=@im=ibus
export QT_IM_MODULE=ibus
```

## ターミナル

標準の gnome-terminal を使っても構いませんが、私は Terminator と Guake をよく使います。Terminator のインストールはインストール後の設定を扱った記事で紹介したので、ここでは Guake を追加します。

```shell
yay -S guake
```

Guake は F12 ですぐにターミナルを開けます。自動で隠したり、システムと一緒に起動するよう設定したりできて便利です。

## メッセージを一か所にまとめる

Rambox を使うと、複数のメッセージサービスを簡単に一か所にまとめられます。Messenger、Skype、Telegram などのメッセージだけでなく、Gmail や Outlook などのメールも扱えます。インストールは次のとおりです。

```shell
yay -S rambox-bin
```

## クリップボード管理

コードをあちこちから大量にコピーして、一気に貼り付けたいことはありませんか :v？ タブを行き来して、コピーと貼り付けを何度も繰り返したくない。そんなときに便利なのがクリップボード管理ツールです。私は CopyQ を使っています。

```shell
yay -S copyq
```

## クラウド同期

残念ながら、学生にとって大きな選択肢の Google Drive と OneDrive は、Linux を公式にはサポートしていません。学生用メールアドレスなら Google Drive は容量無制限で、OneDrive は 5 TB 使えます。代替手段はいろいろありますが、きちんと使える保証がないので、私は使っていません。代わりに Dropbox を使っています。

```shell
yay -S dropbox
```

ほかにも Linux 対応のサービスはたくさんあり、例えば MEGA（`megasync`）や Nextcloud（他の人が運用するサーバーを使うなら `nextclout-client`）などがあります。
ほかのサービスは、こちらも参考にしてください。
<https://wiki.archlinux.org/index.php/List_of_applications/Internet#Cloud_synchronization_clients>

## 開発ツール

今は Neovim に慣れようとしているところです。

```shell
yay -S neovim
```

慣れるまでは VS Code を使い続けます。
今いちばん気に入っているエディターは VS Code です。

```shell
yay -S visual-studio-code-bin
```

## TeamViewer

誰でも手軽にリモート接続できる TeamViewer です :v。

```shell
yay -S teamviewer
```

接続できるように、teamviewerd サービスを有効にするのを忘れずに。

```shell
sudo systemctl enable teamviewerd
```

再起動すると使えるようになります。

## ファイル比較ツール

```shell
yay -S meld
```

## 仮想マシンを動かすソフトウェア

GNOME のパッケージグループを入れると gnome-boxes が使えますが、私は Linux ではやっぱり VirtualBox がいちばんだと思います :v。Arch 標準のカーネルを使っている場合は、DKMS のために linux-headers もインストールしてください。

```shell
yay -S linux-headers
yay -S virtualbox
```

## 不要ファイルのクリーンアップ

BleachBit は、Windows の CCleaner と並んで昔から有名です :)。インストールは次のとおりです。

```shell
yay -S bleachbit
```

## ダウンロード管理

uGet は Windows の頼れる Internet Download Manager（IDM）には及びませんが、ひとまずこれでいきましょう。ついでにプラグインの `aria2` も入れます。

```shell
yay -S uget aria2
```

また便利なソフトウェアが見つかったら、この記事に追記します。それではまた。
