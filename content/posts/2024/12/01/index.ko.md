---
title: "Oracle Cloud Infrastructure(OCI)에서 디스크 확장하기"
date: 2024-12-01
tags: [ "Linux", "OCI" ]
---

Oracle Cloud에서 설정할 때 부트 볼륨을 200GB로 선택했는데 시스템에서는 50GB만 보이나요?

할당한 공간 전체를 아직 시스템에서 사용할 수 없는 상태입니다. 선택한 용량을 모두 쓰려면 디스크를 확장해야 합니다.

## 확장 방법

다음 명령을 실행합니다.

```bash
sudo /usr/libexec/oci-growfs -y
```

참고 자료
- [https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm](https://docs.oracle.com/en-us/iaas/Content/Block/Tasks/resizingavolume.htm)
- [https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs](https://docs.oracle.com/en-us/iaas/oracle-linux/oci-utils/index.htm#oci-growfs)
