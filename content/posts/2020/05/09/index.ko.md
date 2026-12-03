---
title: "Docker에서 GUI가 필요한 앱 실행하기"
date: 2020-05-09
tags: [ "Linux", "Docker" ]
---

저는 `matplotlib`을 사용하는 Python 앱을 개발하고 있었습니다. 그래픽 화면을 쓰기 위해 Arch 호스트에 먼저 xhost를 설치했습니다.

```shell
yay -S xorg-xhost
```

`xhost local:root` 또는 `xhost +`를 사용합니다. 후자는 누구나 디스플레이에 접근할 수 있게 하는데, 특정 앱에만 권한을 주는 방법은 잘 모르겠습니다.

그다음 `–env="DISPLAY"` 인자를 추가해 Docker를 실행합니다. 예를 들면 다음과 같습니다.

```shell
docker run -it –rm –net=host –env="DISPLAY" –workdir=/workspace –volume="$HOME/Dropbox/PP:/workspace:rw" ubuntu bash
```

이후 Docker 컨테이너에서 `python3-pip` 패키지도 설치합니다.

잘 되길 바랍니다!
