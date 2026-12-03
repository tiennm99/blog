---
title: "UEFI 부팅 모드에서 Arch Linux 설치하기"
date: 2020-04-07
tags: [ "Arch", "Linux" ]
---

## 소개

시작하기 전에 한마디 할게요. Arch Linux 설치에 도전할 정도라면 이미 초보는 아닐 테고, 제 글 없이도 직접 설치할 수 있을 거예요. 이 글은 설치 방법이나 문제 해결을 안내하기보다 제가 Arch를 설치하면서 겪은 일을 공유하려고 썼습니다. 막히는 부분이 있으면 글 아래에 댓글을 남겨 주세요. 확인하고 제가 도울 수 있으면 도와드릴게요. Linux가 처음이거나 이제 써 보려고 한다면 [Ubuntu](https://ubuntu.com/)처럼 입문자용 배포판부터 써 보기를 권합니다. Arch를 가볍게 맛보고 싶다면 Arch 기반이고 순위표에서 여러 번 1위를 한 [Manjaro](https://manjaro.org/)도 좋은 선택입니다. 이제 설치 과정을 살펴볼게요.

## 설치 미디어 만들기

여기서는 USB로 설치 미디어를 만드는 방법을 설명합니다. 디스크를 사용한다면 해당 방법을 따로 찾아서 진행하면 됩니다.

먼저 Arch Linux 공식 사이트에서 최신 설치 이미지를 내려받습니다. <https://www.archlinux.org/download/>

Windows에서는 Rufus로 설치 미디어를 만듭니다. 기본 BIOS 부팅 모드를 선택하면 BIOS와 UEFI에서 모두 부팅할 수 있습니다. UEFI 전용을 고르면 오히려 부팅이 안 될 때도 있어요 :v. Linux에서는 `dd if=<đường dẫn đến file .iso> of=/dev/sdX bs=1MB` 명령을 사용할 수 있습니다. 여기서 sdX는 USB 드라이브입니다. Disks(`gnome-disks`) 같은 GUI 도구에서 Restore Disk Image...를 선택해도 됩니다.

## 네트워크 설정하기

라이브 환경으로 부팅한 다음 `systemctl start dhcpcd`로 서비스를 시작합니다. 유선 네트워크라면 이걸로 충분합니다. 노트북에서처럼 Wi-Fi를 사용한다면 다음 명령도 실행합니다.

```shell
systemctl start iwd
iwctl
device list
```

Wi-Fi 장치의 이름이 표시됩니다. 여기서는 `wlan0`이라고 가정합니다. 이름이 다르다면 아래 명령의 `wlan0`을 내 장치 이름으로 바꿉니다.

```shell
station wlan0 scan
station wlan0 get-networks
```

Wi-Fi 액세스 포인트의 이름이 표시됩니다. 연결할 네트워크 이름이 `SSID`라면 다음 명령을 사용합니다.

```shell
station wlan0 connect SSID
```

Wi-Fi에 비밀번호가 있으면 입력하라는 메시지가 표시됩니다. 입력한 뒤 다음 단계로 넘어가면 됩니다.
`ping google.com -c2`로 인터넷에 연결되는지 확인합니다.

## 시스템 날짜와 시간 업데이트하기

`timedatectl set-ntp true`

## 디스크 파티션 나누기

저는 여기서 `fdisk`를 사용하지만 다른 명령을 써도 됩니다.  
**참고:** Arch Linux에서는 EFI 파티션을 260~512 MiB, 스왑 파티션을 512 MiB 이상으로 만들기를 권장합니다. 스왑은 필요하지만 저는 설치 후 스왑 파일을 사용할 예정이므로 스왑 파티션은 만들지 않습니다.

```shell
fdisk -l
fdisk /dev/sda</code
```

(`m`을 입력하면 추가 도움말을 볼 수 있어요!)

### 파티션 포맷하기

```shell
mkfs.fat -F32 /dev/sda1
mkfs.ext4 /dev/sda2
```

### 파티션 마운트하기

**참고:** Ubuntu를 비롯한 여러 운영체제에서는 EFI 파티션을 `/boot/efi`에 마운트하지만, Arch Linux에서는 `/efi`를 마운트 지점으로 권장합니다.

```shell
mount /dev/sda2 /mnt
mkdir /mnt/efi
mount /dev/sda1 /mnt/efi
```

## 설치 진행하기

ㅎㅎ, 여러 준비 단계를 거쳐 드디어 설치할 차례입니다.

먼저 다운로드 속도가 잘 나오도록 미러 서버를 설정합니다. 베트남에서는 archlinuxvn 미러가 빠릅니다. `nano /etc/pacman.d/mirrorlist`를 실행한 다음 첫 줄 위에 `Server = http://f.archlinuxvn.org/archlinux/$repo/os/$arch`를 넣습니다.

그런 다음 저장(_Ctrl+O_, _Enter_)하고 종료합니다(_Ctrl+X_).

`pacstrap /mnt base linux linux-firmware`로 필요한 패키지를 설치합니다.

## 시스템 설정하기

이제 시스템이 동작하도록 몇 가지 설정을 합니다.

### fstab 파일 만들기

부팅할 때 파티션을 마운트하려면 `genfstab -U /mnt >> /mnt/etc/fstab`을 실행합니다. 파티션을 UUID 대신 레이블로 지정하려면 `-U`를 `-L`로 바꿉니다.

#### 새 시스템에 chroot로 들어가기

`arch-chroot /mnt`

#### 시간대 설정하기

베트남에서는 호찌민시 시간대를 선택합니다. `ln -sf /usr/share/zoneinfo/Asia/Ho_Chi_Minh /etc/localtime`을 실행한 뒤 `hwclock --systohc`로 시간을 동기화합니다.

#### 로캘 설정하기

먼저 `pacman -S vim`으로 텍스트 파일을 편집할 Vim을 설치합니다. 그다음 `vim /etc/locale.gen`으로 파일을 열고 _en_us.UTF-8 UTF-8_ 줄의 주석을 해제합니다. 원한다면 _vi_VN UTF-8_ 줄도 해제해도 돼요 :v. _i_ 키를 눌러 삽입 모드로 들어가야 편집할 수 있습니다. _Esc_를 누른 뒤 `:wq`를 입력해 저장하고 닫은 다음 `locale-gen`을 실행합니다. 이어서 `vim /etc/locale.conf`를 실행해 _LANG=en_US.UTF-8_ 줄을 추가합니다.

#### 네트워크에서 사용할 컴퓨터 이름 설정하기

`/etc/hostname`을 편집해 컴퓨터에 붙일 이름인 _myhostname_을 넣습니다. 마찬가지로 `/etc/hosts` 파일을 다음과 같이 편집합니다.

```shell
127.0.0.1   localhost
::1         localhost
127.0.1.1   myhostname.localdomain  myhostname
```

#### initramfs 만들기

(일반적으로 이 단계는 필요하지 않습니다.)

`mkinitcpio -P`

#### root 비밀번호 설정하기

`passwd`를 실행한 다음 비밀번호를 두 번 입력합니다.

#### 마이크로코드 설치하기 (선택 사항)

CPU가 Intel인지 AMD인지에 따라 알맞은 패키지를 설치합니다. AMD라면 `pacman -S amd-ucode`, Intel이라면 `pacman -S intel-ucode`를 실행합니다.

#### 부트로더 설치하기

여기서는 널리 쓰이고 설정 옵션이 많은 `grub`을 사용합니다. UEFI 모드로 설치 중이므로 `efibootmgr` 패키지도 설치합니다 :D.

```shell
pacman -S grub efibootmgr
grub-install --target=x86_64-efi --efi-directory=/efi --bootloader-id=Archlinux
```

EFI 파티션을 저와 같은 경로에 마운트했다면 위 명령을 그대로 실행합니다. 다른 곳에 마운트했다면 `/efi`를 그 경로로 바꿉니다. 위 명령의 "Archlinux"는 원하는 이름으로 바꿔도 됩니다. 이 이름은 BIOS의 Boot Options에 표시됩니다. 제 ThinkPad에는 Boot Order를 잠그는 기능이 있는데, 순서를 잠가 두지 않았을 때 표시됩니다.

`grub-mkconfig -o /boot/grub/grub.cfg`로 GRUB 설정을 갱신합니다.

이제 Arch Linux 설치가 끝났습니다. 바로 재부팅해서 써 볼 수 있어요.

```shell
umount -R /mnt
reboot
```

다만 더 제대로 써 보려면 재부팅하기 전에 설치 후 설정도 마치는 편을 권합니다. 아직 기본 패키지만 있어서 데스크톱으로 쓰기는 어려워요. 이 내용은 가능한 한 빨리 따로 글을 쓰겠습니다. 다음에 또 만나요.

참고 자료는 Arch Linux 설치 가이드입니다. <https://wiki.archlinux.org/index.php/Installation_guide>

설치에 성공하시길 바랍니다! 어려운 점이 있으면 아래에 댓글을 남겨 주세요. 제가 가능한 한 도와드릴게요.
