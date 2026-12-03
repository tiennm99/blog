---
title: "几款实用的 Arch Linux 软件"
date: 2020-04-15
tags: [ "Arch", "Linux" ]
---

这篇文章介绍一些可能用得上的软件。这里说的“用得上”，是从我这个使用 Arch Linux 的信息技术专业学生的角度来说的。

## 网页浏览器

网页浏览器很重要吧？刷 Facebook 和看这篇博客都要用到它 :v。虽然 Edge 已经超过 Firefox，成为第二受欢迎的浏览器，
但它还没有 Linux 版，所以在我们这边，Chrome 和 Firefox 仍然算是两款热门浏览器。安装方法如下：  
Chrome：`yay -S google-chrome`  
Firefox：`yay -S firefox`  
此外还有 Brave（`brave-bin`）、Chromium（`chromium`）、Opera（`opera`）、
Vivaldi（`vivaldi`）等浏览器。  
更多选择可以看这里：<https://wiki.archlinux.org/index.php/List_of_applications/Internet#Web_browsers>！

## 越南语输入法

在 Linux 上用越南语输入法一直是件头疼的事 :v，不过最近我找到了一款还挺好用的输入法，[ibus-bamboo](https://github.com/BambooEngine/ibus-bamboo)。
默认输入模式和 `ibus-unikey` 差不多，不过你可以用快捷键 _Shift+~_ 切换模式，给不同软件选用不同的输入模式。
一共有 7 种，挑适合的就好。比如我写这篇博客用的是第 4 种模式 ForwardKeyEvent II。安装方法如下：

```shell
yay -S ibus-bamboo
```

进入 Ibus Preference，把 ibus-bamboo 添加为输入法，再将下面的命令加到 Startup Application：

```shell
ibus-daemon -drx
```

这样 Ibus 就会随系统一起启动了！

## 截图工具

除了 `gnome-screenshot`，我以前也用 shutter，可惜它已经停止开发了。我找到的替代品是 `flameshot`，也挺方便。
你可以选定截图区域，选好之后还能调整范围。安装方法如下：

```shell
yay -S flameshot
```

## 办公套件

处理文档、电子表格和演示文稿之类的活儿，总得有一套办公软件。我平时用 LibreOffice，装起来也很容易。
Arch 有 fresh 和 still 两个版本，我通常用 fresh：

```shell
yay -S libreoffice-fresh
```

除了 LibreOffice，Arch 上还有不少办公套件可选，包括 Calligra（`calligra`）、Only Office（`onlyoffice-bin`）、
Open Office（`openoffice`）、Softmaker Office（`freeoffice`）和 WPS Office（`wps-office`），也有一些独立软件可以替代套件里的单个应用。
ibus 在 LibreOffice 中已经用得很顺畅了，不过我发现用其他套件时，得往 `/etc/profile` 加下面几行：

```shell
export GTK_IM_MODULE=ibus
export XMODIFIERS=@im=ibus
export QT_IM_MODULE=ibus
```

## 终端

默认的 gnome-terminal 也能用，不过我常用的两个终端是 terminator 和 guake。我已经在装机后的配置文章里讲过怎么安装 terminator，
这里就只装 Guake：

```shell
yay -S guake
```

按 F12 就能快速打开 Guake，还能设置终端自动隐藏、随系统启动等，很方便。

## 更方便地收发消息

用 Rambox 把多个通信服务集中到一起很容易。你可以用它收发 Messenger、Skype、Telegram 的消息，甚至还能管理 Gmail、Outlook 等邮箱。
安装方法如下：

```shell
yay -S rambox-bin
```

## 剪贴板管理

想一口气复制很多段代码 :v，再一起粘贴？不想在标签页之间来回切换，一段段地复制粘贴？
这时候就需要剪贴板管理软件了，我用的是 CopyQ：

```shell
yay -S copyq
```

## 云端同步

坏消息是，学生常用的两大云存储服务 Google Drive 和 OneDrive 都没有官方 Linux 支持。
用学生邮箱可以获得不限容量的 Google Drive，OneDrive 则给 5 TB。虽然有不少替代办法，但效果谁能保证呢，所以我没用那些办法。
我用的是 Dropbox：

```shell
yay -S dropbox
```

此外，也有不少支持 Linux 的服务，比如 MEGA（`megasync`）、Nextcloud（用别人托管的服务时可用 `nextclout-client`）等。
还可以参考这里列出的其他服务：
<https://wiki.archlinux.org/index.php/List_of_applications/Internet#Cloud_synchronization_clients>

## 编程工具

我正在试着熟悉 NeoVim：

```shell
yay -S neovim
```

在用熟之前，我还是用 VS Code。
VS Code 是我目前最喜欢的编辑器：

```shell
yay -S visual-studio-code-bin
```

## Teamviewer

Teamviewer，家家户户都能用的远程连接工具 :v

```shell
yay -S teamviewer
```

记得启用 teamviewerd 服务，这样才能连接：

```shell
sudo systemctl enable teamviewerd
```

然后重启，就能用了。

## 文件比较工具

```shell
yay -S meld
```

## 运行虚拟机的虚拟化软件

装了 gnome 软件包组就已经有 gnome-boxes 了，不过我还是觉得 VirtualBox 在 Linux 上最好用 :v。
如果用的是 Arch 的默认内核，记得另外安装 linux-headers，才能装 dkms！

```shell
yay -S linux-headers
yay -S virtualbox
```

## 系统清理工具

BleachBit 早就出了名，可以和 Windows 上的 Ccleaner 相提并论 :)。安装方法如下：

```shell
yay -S bleachbit
```

## 下载管理器

Uget 比不上 Windows 上堪称神器的 Internet Download Manager（IDM），就先凑合用吧，顺便把 `aria2` 插件也装上：

```shell
yay -S uget aria2
```

以后碰到好用的软件，我会继续更新到这篇文章里。下次见！
