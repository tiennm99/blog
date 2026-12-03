---
title: "UEFI モードで Arch Linux をインストールする"
date: 2020-04-07
tags: [ "Arch", "Linux" ]
---

## はじめに

始める前にひと言。Arch Linux のインストールに挑もうという物好きなら、きっと初心者ではなく、私の記事がなくても自力でインストールできると思います。この記事は手順書やトラブル解決のためのガイドというより、私が Arch をインストールしたときの経験を共有するものです。困ったことがあれば、記事の下にコメントしてください。目を通して、できる範囲でお手伝いします。まだ初心者だったり、これから Linux を使ってみようと思っていたりするなら、まずは [Ubuntu](https://ubuntu.com/) のような初心者向けのディストリビューションを試すのがおすすめです。Arch の雰囲気を先に知りたいなら、[Manjaro](https://manjaro.org/) も悪くありません。Arch がベースで、ランキングでも何度も上位に入っています。それでは手順に移ります。

## インストールメディアを作成する

ここでは USB メモリでインストールメディアを作ります。ディスクを使う場合は、作り方をご自身で調べてみてください。

まず、Arch Linux の公式サイトから最新のインストールイメージをダウンロードします。<https://www.archlinux.org/download/>

Windows なら Rufus を使ってインストールメディアを作成します（デフォルトの BIOS ブートモードを選べば OK です。BIOS と UEFI の両方に対応し、UEFI のみにすると逆に起動できないこともあります :v）。Linux なら `dd if=<đường dẫn đến file .iso> of=/dev/sdX bs=1MB`（sdX は USB ドライブ）を使うか、Disks（`gnome-disks`）などの GUI ツールで「Restore Disk Image...」を選びます。

## ネットワークを設定する

ライブ環境を起動したら、`systemctl start dhcpcd` でサービスを起動します。有線ならこれで十分ですが、ノートパソコンなどで Wi-Fi を使う場合は、次のコマンドも実行します。

```shell
systemctl start iwd
iwctl
device list
```

Wi-Fi デバイスの名前が表示されます。ここでは `wlan0` とします。名前が違う場合は、以下のコマンドの `wlan0` をお使いのマシンのデバイス名に置き換えてください。

```shell
station wlan0 scan
station wlan0 get-networks
```

Wi-Fi アクセスポイントの名前が表示されます。接続先を `SSID` とすると、次のコマンドで接続できます。

```shell
station wlan0 connect SSID
```

Wi-Fi にパスワードがあれば、ここで入力を求められます。入力したら次へ進めます。
インターネットに接続できるか、`ping google.com -c2` で試します。

## システムの日時を更新する

`timedatectl set-ntp true`

## ディスクをパーティション分割する

ここでは `fdisk` を使いますが、別のコマンドでも構いません。  
**注意：** Arch Linux では EFI パーティションに 260〜512 MiB、スワップパーティションに 512 MiB 以上を推奨しています。スワップは必要ですが、私はインストール後にスワップファイルを使うので、スワップパーティションは作りません。

```shell
fdisk -l
fdisk /dev/sda</code
```

（`m` を入力して、操作のヘルプも見てみてください。）

### パーティションをフォーマットする

```shell
mkfs.fat -F32 /dev/sda1
mkfs.ext4 /dev/sda2
```

### パーティションをマウントする

**注意：** Arch Linux では EFI パーティションを、Ubuntu などの多くの OS が使う `/boot/efi` ではなく、`/efi` にマウントすることを推奨しています。

```shell
mount /dev/sda2 /mnt
mkdir /mnt/efi
mount /dev/sda1 /mnt/efi
```

## インストールする

さて、長い「準備運動」を終えて、いよいよインストールです。

まず、ダウンロードが速くなるようミラーサーバーを設定します。ベトナムからなら、archlinuxvn のミラーが効率的です。`nano /etc/pacman.d/mirrorlist` を実行し、ファイルの先頭に次の行を追加します。`Server = http://f.archlinuxvn.org/archlinux/$repo/os/$arch`

保存して（_Ctrl+O_、_Enter_）、終了します（_Ctrl+X_）。

次のコマンドで必要なパッケージをインストールします。`pacstrap /mnt base linux linux-firmware`

## システムを設定する

ここからはシステムを動かすための設定です。

### fstab ファイルを作成する

起動時にパーティションがマウントされるよう、`genfstab -U /mnt >> /mnt/etc/fstab` を実行します（`-U` を `-L` に置き換えると、パーティションの指定に UUID の代わりにラベルを使えます）。

#### 新しいシステムにルートを切り替える

`arch-chroot /mnt`

#### タイムゾーンを設定する

ベトナムではホーチミン市を選びます。`ln -sf /usr/share/zoneinfo/Asia/Ho_Chi_Minh /etc/localtime` を実行し、`hwclock --systohc` で時計を同期します。

#### ロケールを設定する

まず、テキストファイルを編集できるよう `pacman -S vim` で Vim をインストールします。次に `vim /etc/locale.gen` でファイルを開きます。
_en_us.UTF-8 UTF-8_ の行のコメントを外します（お好みで _vi_VN UTF-8_ の行も :v）。編集するには _i_ を押して挿入モードに入ります。保存して終了し（_Esc_ を押して `:wq` と入力）、`locale-gen` を実行します。続けて `vim /etc/locale.conf` で別のファイルを開き、_LANG=en_US.UTF-8_ の行を追加します。

#### ホスト名を設定する

`/etc/hostname` を編集して _myhostname_ を書き込みます（_myhostname_ はコンピューターにつけたい名前です）。同じように `/etc/hosts` を次のように編集します。

```shell
127.0.0.1   localhost
::1         localhost
127.0.1.1   myhostname.localdomain  myhostname
```

#### initramfs を生成する

（通常、この手順は不要です。）

`mkinitcpio -P`

#### root のパスワードを設定する

`passwd` を実行し、パスワードを 2 回入力します。

#### マイクロコードをインストールする（任意）

CPU が Intel か AMD かに応じてパッケージを選びます。AMD なら `pacman -S amd-ucode`、Intel なら `pacman -S intel-ucode` を実行します。

#### ブートローダーをインストールする

ここでは、広く使われていて設定の自由度が高い `grub` と、UEFI モードでインストールするための `efibootmgr` パッケージを使います（UEFI モードですからね :D）。

```shell
pacman -S grub efibootmgr
grub-install --target=x86_64-efi --efi-directory=/efi --bootloader-id=Archlinux
```

EFI パーティションを私と同じ場所にマウントしたなら、上のコマンドをそのまま使えます。違う場所なら `/efi` をお使いのマウントポイントに置き換えてください。上のコマンドの「Archlinux」は好きな名前に変えられます。ブート順をロックしていなければ、BIOS の Boot Options にその名前が表示されます（私の ThinkPad にはブート順をロックする機能があります）。

`grub-mkconfig -o /boot/grub/grub.cfg` で GRUB を更新します。

これでマシンへの Arch Linux のインストールは完了です。再起動して使ってみましょう。

```shell
umount -R /mnt
reboot
```

とはいえ、快適に使い始めるためには、再起動する前に「インストール後の設定」も済ませておくのがおすすめです。今は基本的なパッケージしか入っていないので、まだデスクトップとしては使えません。その手順もできるだけ早く記事にします。それではまた。

参考資料は Arch Linux のインストールガイドです。<https://wiki.archlinux.org/index.php/Installation_guide>

インストールがうまくいきますように。困ったことがあれば、下のコメント欄で知らせてください。できる範囲でお手伝いします。
