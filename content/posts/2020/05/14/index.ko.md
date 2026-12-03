---
title: "Linux에서 호찌민시 공과대학교 HCMUT01 Wi-Fi에 연결하기"
date: 2020-05-14
tags: [ "Linux", "Wifi" ]
---

Windows에서는 연결할 때 사용자 이름과 비밀번호를 입력하는 칸이 바로 나옵니다. 이번에는 Linux에서 연결하는 방법을 소개하겠습니다.

각 항목을 다음과 같이 설정하세요.

```shell
Security: WPA & WPA Enterprise
Authentication: Tunneled TLS
Anonymous identity: (myBK에 로그인할 때 쓰는 사용자 이름)
Domain: hcmut.edu.vn
CA cerificate: (None)
CA certificate password: (비워 두기)
Show passwords: (선택하지 않음)
No CA certificate is required: (선택)
Inner authentication: PAP
Username: (위 Anonymous identity와 같은 사용자 이름)
Password: 비밀번호
```

설정은 여기까지입니다. 이제 연결하면 됩니다. 잘 되길 바랍니다!
