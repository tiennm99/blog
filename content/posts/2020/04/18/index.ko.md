---
title: "Firefox를 조금 더 편하게 쓰는 설정"
date: 2020-04-18
tags: [ "Arch", "Linux", "Firefox" ]
---

## 캐시를 RAM에 두기

Firefox는 기본적으로 캐시를 RAM과 디스크에 모두 저장합니다. RAM에 두면 캐시를 더 빨리 읽고 디스크 쓰기도 줄일 수 있어 SSD에 특히 좋습니다. 다음과 같이 설정하세요.
Firefox 주소 표시줄에 `about:config`를 입력합니다.  
`browser.cache.disk.enable`을 `false`로 바꿉니다.  
`browser.cache.memory.enable`이 `true`인지 확인합니다.  
`browser.cache.memory.capacity`에서 Firefox가 캐시에 쓸 RAM 용량도 조절할 수 있습니다. 기본값인 -1을 두면 Firefox가 알아서 정합니다.

## Pocket 끄기

Firefox에 Pocket이 기본으로 들어 있지만 저는 잘 안 쓰니 끕니다 :D. 앞서 연 `about:config`에서 `extensions.pocket.enabled`를 찾아 false로 바꾸면 됩니다! 😀

## tmpfs로 프로필 전체를 RAM에 두기

**프로필을 올릴 메모리가 충분해야 합니다. 부족하면 메모리 오류가 납니다!**

tmpfs(`tmp.mount` 서비스)는 기본으로 시작됩니다. /tmp가 RAM에 마운트되는 것을 활용해 Firefox 프로필 전체도 tmpfs에 둘 수 있습니다. 우선 Profile-sync-daemon을 설치합니다.

```shell
yay -S profile-sync-daemon
```

그다음 `~/.config/psd/psd.conf`를 편집해 BROWSERS 목록에 firefox를 넣습니다. 예를 들면 다음과 같습니다.

```shell
BROWSERS=”firefox”
```

Profile-sync-daemon은 google-chrome도 지원합니다. 설정 파일에서 더 확인하고 사용하는 브라우저를 위 목록에 추가하세요.
시스템과 함께 Profile-sync-daemon이 시작되도록 설정합니다.

```shell
systemctl --user enable psd.service
```

이제 끝입니다. 다른 설정은 <https://wiki.archlinux.org/index.php/Firefox/Tweaks>에서도 볼 수 있습니다.

다른 글에서 또 만나요!
