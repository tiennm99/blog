---
title: "라우터 로그인 페이지가 열리지 않을 때 (Inet Center 사례)"
date: 2020-05-13
tags: ["Issue", "Docker", "Networking"]
---

지금은 호찌민시 국가대학교 A 구역 기숙사에서 Inet Center 인터넷을 쓰고 있습니다. 기숙사에 돌아와 이용 카드를 샀는데 로그인 페이지에서 `ERR_CONNECTION_REFUSED` 오류가 나서 인터넷을 쓸 수 없었습니다. 제 경우에는 이렇게 해결했습니다.

제 경우에는 Docker가 라우터 페이지의 IP 주소를 쓰고 있어서 문제가 생겼습니다. 다음 명령을 실행합니다.

```shell
sudo ip link set dev docker0 down
sudo systemctl disable docker
```

그다음 재부팅하면 됩니다.

Docker 서비스는 자동으로 시작하게 두지 말고 필요할 때만 켜세요. 그러면 불필요한 서비스가 시스템 자원을 잡아먹는 일도 줄일 수 있습니다(Windows처럼요 :v).
