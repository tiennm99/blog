---
title: "Docker의 OpenClaw에 접속할 때 Pairing Required 오류 해결하기"
date: 2026-04-05
tags: ["AI-Assisted", "OpenClaw", "Docker", "Self-hosted"]
categories: ["Sharing"]
---

Docker로 [OpenClaw](https://github.com/open-claw/open-claw)를 자체 호스팅하다가 브라우저에서 **“disconnected (1008): pairing required”** 오류가 뜰 때 해결하는 방법입니다.

## 문제

Ubuntu에서 Docker로 OpenClaw를 설치했더니 브라우저에 다음 오류가 표시됐습니다.

```
disconnected (1008): pairing required
```

CLI에서 장치를 승인하려고 하면 **“gateway token mismatch”** 오류가 납니다. Docker 컨테이너 안의 CLI가 구성 파일에서 인증 토큰을 제대로 읽지 못한 것입니다.

## 원인

호스트와 Docker 컨테이너의 인증 토큰이 일치하지 않습니다. 컨테이너 안의 CLI가 `openclaw.json`에서 올바른 토큰을 읽지 못해 장치 목록을 표시하거나 승인할 수 없습니다.

## 해결 방법

### 1단계. 호스트의 게이트웨이 토큰 확인

```bash
cat ~/.openclaw/openclaw.json | grep -A5 '"auth"'
```

`gateway.auth` 아래의 토큰 값을 복사합니다.

### 2단계. 컨테이너의 토큰 확인

```bash
docker ps  # openclaw-gateway의 CONTAINER_ID 확인
docker exec -it <CONTAINER_ID> cat /home/node/.openclaw/openclaw.json | grep -A5 '"auth"'
```

호스트와 컨테이너의 토큰이 일치하는지 확인합니다.

### 3단계. 토큰을 지정해 장치 목록 확인

컨테이너에서 명령을 실행할 때 `-e`를 사용해 환경 변수로 토큰을 직접 전달합니다.

```bash
docker exec -e OPENCLAW_GATEWAY_TOKEN=<YOUR_TOKEN> -it <CONTAINER_ID> \
  openclaw devices list
```

이 명령은 승인 대기 중인 장치와 **Request ID**를 표시합니다.

### 4단계. 장치 승인

```bash
docker compose exec openclaw-gateway \
  openclaw devices approve <REQUEST_ID>
```

### 5단계. 결과 확인

브라우저에서 `http://localhost:18789`에 다시 접속하면 페어링 오류가 사라집니다.

## 참고

이 방법의 핵심은 명령줄 옵션 대신 환경 변수(`-e OPENCLAW_GATEWAY_TOKEN=...`)로 토큰을 전달하는 것입니다. Docker 안의 CLI가 토큰 옵션을 제대로 처리하지 못하기 때문입니다.

## 참고 자료

- [Fixing OpenClaw Docker's "Pairing Required" Dead End on Ubuntu - Rik Banerjee](https://www.linkedin.com/pulse/fixing-openclaw-dockers-pairing-required-dead-end-ubuntu-rik-banerjee-j09de/)
