---
title: "Oracle Cloud Infrastructure(OCI)의 Ubuntu에서 방화벽 끄기"
date: 2024-09-25
tags: [ "Linux", "OCI" ]
---

Oracle Cloud에서 Ubuntu를 쓸 때 서비스가 실행 중인데도 인터넷에서 접근하지 못할 때가 있습니다. 기본 방화벽 설정이 일부 연결을 차단하기 때문입니다. OCI의 Ubuntu에서 방화벽을 끄는 방법을 소개합니다.

**주의:** 아래 방법으로 방화벽을 끄면 심각한 보안 문제가 생길 수 있습니다. 먼저 필요한 연결만 허용하도록 방화벽을 구성할 수 있는지 검토하세요.

## 방화벽을 끄는 방법

OCI의 Ubuntu 방화벽은 `iptables`를 사용합니다. 다음과 같이 규칙을 비우고 저장합니다.

1. **방화벽 규칙 지우기**

   ```bash
   sudo iptables -F
   ```

   **설명:** `iptables -F`는 현재 규칙을 비웁니다. 연결 허용 여부는 기본 정책에도 달려 있습니다.

2. **규칙 저장하기**

   ```bash
   sudo netfilter-persistent save
   ```

   **설명:** 이 명령은 규칙을 비운 상태를 저장해 재부팅할 때 이전 규칙이 자동으로 적용되지 않게 합니다.

## 마무리

Ubuntu 방화벽을 끌 경우 Oracle Cloud 쪽의 보안 설정을 제대로 구성해야 합니다. `VCN`의 `Security Lists` 설정이 올바른지 확인하세요.
