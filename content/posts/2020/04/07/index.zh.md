---
title: "在 UEFI 启动模式下安装 Arch Linux"
date: 2020-04-07
tags: [ "Arch", "Linux" ]
---

## 简介

开始前先说一句：如果你敢尝试装 Arch Linux，想必早就不是「新手」了，不看我的文章也能自己装好。我写这篇主要是想分享自己安装 Arch 的经验，算不上安装或排错指南。遇到困难的话，可以在文末留言，我看到后会尽力帮忙。如果你刚入门，或打算踏进 Linux 的世界，我建议先试试适合新手的 [Ubuntu](https://ubuntu.com/)。想先感受一下 Arch 的话，[Manjaro](https://manjaro.org/) 也不错，它基于 Arch，还多次登上排行榜榜首。接下来是我的安装步骤。

## 制作安装介质

这里用 U 盘制作安装介质。如果用光盘，可以自行查找相应方法。

先从 Arch Linux 官网下载最新的安装镜像：<https://www.archlinux.org/download/>

如果用 Windows，可以用 Rufus 制作安装介质。保留默认的 BIOS 启动选项即可，生成的介质能识别 BIOS 和 UEFI 两种启动方式。只选 UEFI 有时反而不行 :v。如果用 Linux，可以执行 `dd if=<đường dẫn đến file .iso> of=/dev/sdX bs=1MB`（将其中的 ISO 路径和 U 盘设备名换成实际值），也可以在「磁盘」（`gnome-disks`）里选择「还原磁盘镜像……」。

## 设置网络

从安装介质进入 Live 环境后，运行 `systemctl start dhcpcd` 启动服务。如果用有线网络，到这一步就可以了。如果要用 Wi-Fi，例如在笔记本电脑上，还要执行：

```shell
systemctl start iwd
iwctl
device list
```

这会列出无线网卡的名称。以下假设名称是 `wlan0`，如果不同，请把后续命令中的 `wlan0` 换成你机器上的名称：

```shell
station wlan0 scan
station wlan0 get-networks
```

这会列出无线接入点。假设要连接的是 `SSID`，运行：

```shell
station wlan0 connect SSID
```

如果无线网络有密码，系统会提示输入。连上后就可以继续。用 `ping google.com -c2` 试试网络是否通畅。

## 更新系统日期和时间

`timedatectl set-ntp true`

## 磁盘分区

我这里用 `fdisk`，你也可以用其他工具。  
**注意：** Arch Linux 建议 EFI 分区为 260–512 MiB，交换分区至少为 512 MiB。交换空间是必需的，不过我安装完成后打算用交换文件，所以这里不建交换分区。

```shell
fdisk -l
fdisk /dev/sda</code
```

（输入 `m` 可以查看帮助。）

### 格式化分区

```shell
mkfs.fat -F32 /dev/sda1
mkfs.ext4 /dev/sda2
```

### 挂载分区

**注意：** Arch Linux 建议把 EFI 分区挂载到 `/efi`，而许多其他系统（例如 Ubuntu）用的是 `/boot/efi`。

```shell
mount /dev/sda2 /mnt
mkdir /mnt/efi
mount /dev/sda1 /mnt/efi
```

## 开始安装

哈哈，做完这么多「热身」步骤，总算可以安装了。

先设置镜像服务器，让下载更快。我在越南，用 archlinuxvn 的镜像速度比较好。运行 `nano /etc/pacman.d/mirrorlist`，在第一行前加入：`Server = http://f.archlinuxvn.org/archlinux/$repo/os/$arch`。

然后保存（_Ctrl+O_，_Enter_），再退出（_Ctrl+X_）。

运行 `pacstrap /mnt base linux linux-firmware` 安装所需的软件包。

## 配置系统

下面做几项配置，让系统可以正常运行。

### 生成 fstab 文件

要在开机时挂载分区，运行 `genfstab -U /mnt >> /mnt/etc/fstab`。也可以把 `-U` 换成 `-L`，用分区标签代替 UUID。

#### 切换到新系统的根目录

`arch-chroot /mnt`

#### 设置时区

在越南可以选胡志明市：`ln -sf /usr/share/zoneinfo/Asia/Ho_Chi_Minh /etc/localtime`。再运行 `hwclock --systohc` 同步硬件时钟。

#### 设置区域与语言

先用 `pacman -S vim` 安装 Vim，方便编辑文本文件。接着执行 `vim /etc/locale.gen`，取消 _en_us.UTF-8 UTF-8_ 一行的注释（愿意的话，也可以取消 _vi_VN UTF-8_ 一行的注释 :v）。按 _i_ 进入插入模式才能编辑。改完后按 _Esc_，输入 `:wq` 保存并退出，再运行 `locale-gen`。接着用 `vim /etc/locale.conf` 编辑另一个文件，加入 _LANG=en_US.UTF-8_。

#### 设置网络中的主机名

编辑 `/etc/hostname`，填入 _myhostname_，把它换成你想给这台电脑起的名字。再按下面的内容编辑 `/etc/hosts`：

```shell
127.0.0.1   localhost
::1         localhost
127.0.1.1   myhostname.localdomain  myhostname
```

#### 生成 initramfs

（通常不需要做这一步。）

`mkinitcpio -P`

#### 设置 root 密码

输入 `passwd`，然后把密码输入两遍。

#### 安装微码（可选）

根据 CPU 是 AMD 还是 Intel，安装对应的软件包。AMD 用 `pacman -S amd-ucode`，Intel 用 `pacman -S intel-ucode`。

#### 安装引导加载程序

我这里用比较常见、可调整选项也很多的 `grub`，再装上 `efibootmgr`，毕竟是在 UEFI 模式下安装嘛 :D。

```shell
pacman -S grub efibootmgr
grub-install --target=x86_64-efi --efi-directory=/efi --bootloader-id=Archlinux
```

如果 EFI 分区的挂载位置和我的一样，就照着做；否则把 `/efi` 改成实际挂载点。命令里的「Archlinux」可以改成你喜欢的名称，它会出现在 BIOS 的启动选项里，前提是没有锁定启动顺序。我用的 ThinkPad 就有锁定功能。

更新 GRUB：`grub-mkconfig -o /boot/grub/grub.cfg`。

这样就把 Arch Linux 装到电脑上了，可以重启体验：

```shell
umount -R /mnt
reboot
```

不过，我建议重启前先做一些安装后的配置。现在机器上只有基础软件包，还不能当桌面系统直接用。我会尽快另外写一篇聊聊这部分。下篇见！

参考资料：<https://wiki.archlinux.org/index.php/Installation_guide>

祝安装顺利！遇到困难可以在下面留言，我会尽力帮忙。
