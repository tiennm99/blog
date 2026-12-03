---
title: "AI 크롤러가 제가 운영하는 Gitea를 샅샅이 훑고 갔습니다"
date: 2026-10-29
tags: ["AI-Assisted", "Cloudflare", "Self-hosted", "Gitea", "AI Crawler", "Security"]
categories: ["Sharing"]
---

GitHub 저장소의 사본을 보관하려고 OCI Always Free 서버에서 Gitea를 직접 운영합니다. 저만 드나드는 작은 공간인 줄 알았는데, ClaudeBot, GPTBot, Reflectionbot이라는 "손님" 셋이 꾸준히 들르고 있었습니다. 로그에 남은 이상 징후를 따라가다 비공개 저장소 하나가 의도치 않게 공개된 사실을 알게 됐습니다. 그리고 기존 애플리케이션은 계속 동작하게 두면서 크롤러를 차단할 방법을 찾았습니다. 처음 발견한 순간부터 대응과 이후 모니터링까지의 이야기입니다.

## 발견

2026년 10월 29일 아침, 일본에서 Gitea를 실행하는 서버의 부하가 평소보다 높았습니다. Traefik의 액세스 로그를 열어 보니 로그가 워낙 빠르게 순환해 10월 28일 17:55부터 22:22 UTC까지 약 4시간 반 분량만 남아 있었습니다. 그 사이에만 요청이 **86,765건** 들어왔습니다.

| User agent | 요청 수 |
| --- | --- |
| ClaudeBot (Anthropic) | 39,860 |
| GPTBot (OpenAI) | 26,901 |
| Reflectionbot (Reflection AI) | 16,412 |
| Bun (제가 운영하는 gitea-mirror의 동기화 작업) | 3,587 |
| 기타 (DuckDuckBot, OAI-SearchBot) | 5 |

HTTP 200 응답의 약 95%는 미러 저장소 86개의 `src`, `commit`, `raw` 페이지에서 나왔습니다. 크롤러는 **저장소마다 커밋을 하나하나** 훑었고, 커밋마다 읽어 갈 페이지가 몇 개씩 있었습니다. 그러다 보니 요청 수가 빠르게 불어났습니다.

한 달 치 데이터를 돌아보니 10월 10일까지는 트래픽이 거의 없었습니다. 10월 11일부터 급증한 뒤 계속 높은 수준을 유지했습니다.

![Số request theo ngày, từ 30/9 đến 28/10](requests-by-day.png)

저 혼자 쓰던 Gitea에서 요청이 거의 **1,390만 건**, 데이터 전송량이 **1.48 TB**에 달했습니다.

![Tổng quan traffic: request, unique visitor, băng thông, error rate, P95 latency](traffic-overview.png)

**VPS에서 직접 호스팅한다면 데이터 전송 비용도 살펴봐야 합니다.** 봇이 내려받은 데이터도 서버의 전송량에 포함됩니다. 제공업체와 요금제에 따라 한도를 넘기면 추가 요금을 내거나 속도가 제한될 수 있습니다. 다행히 OCI의 전송량 한도가 넉넉해 이번에는 추가 비용이 발생하지 않았습니다. 한도가 낮은 VPS였다면 크롤러가 쓴 1.48 TB만으로도 예상치 못한 비용이 들 수 있었습니다.

요청은 거의 전부 봇이 보냈고, 접속 출발지도 거의 전부 미국이었습니다.

![Tỉ lệ loại client: gần như toàn bộ là Bot](client-types.png)

![Traffic theo quốc gia: United States chiếm 13,51 triệu request](traffic-by-country.png)

ClaudeBot 하나가 요청 1,082만 건과 전송량 1.4 TB를 차지했습니다. GPTBot도 요청을 252만 건 보냈습니다.

![Bảng AI agents & bots: ClaudeBot và GPTBot](ai-bots.png)

## 원인 살펴보기

가장 먼저 계정이 유출된 건 아닌지 걱정했습니다. 로그를 다시 확인하니 다음과 같았습니다.

- 모든 요청이 익명이었고 로그인한 요청은 없었습니다.
- 외부 애플리케이션이 POST나 PATCH 요청을 보내거나, Git 푸시를 하거나, API를 호출한 기록은 없었습니다. 쓰기 작업은 모두 서버 자체에서 gitea-mirror가 동기화하는 과정에서 나왔습니다.
- 크롤러 셋의 출처도 확인됐습니다. GPTBot의 IP는 OpenAI가 공개한 목록에 있었고, ClaudeBot은 Anthropic의 IP 대역에 속했으며, Reflectionbot의 역방향 DNS는 `reflection.ai`를 가리켰습니다.

![Kiểm chứng ba crawler: Reflectionbot, GPTBot và ClaudeBot đều là bot thật](crawler-verification.png)

계정이 침해됐다는 징후는 없었습니다. 봇은 Gitea가 익명 사용자에게 공개한 페이지를 읽고 있었습니다. 먼저 `/robots.txt`를 요청했지만 파일이 없어 404를 받았고, 이어서 HTTP 200을 반환하는 페이지를 수집했습니다. 돌아보니 제가 문을 열어 둔 줄도 몰랐던 셈입니다. 우선 제 설정부터 손봐야 했습니다.

확인하는 과정에서 더 걱정스러운 사실을 발견했습니다. **비공개 저장소 하나가 노출됐습니다.** GitHub 원본은 비공개였지만 Gitea의 미러는 **공개** 상태였고, Reflectionbot이 그곳에서 48개 페이지를 가져갔습니다. 동기화 기록을 추적해 보니 gitea-mirror가 오래된 공개 설정을 재사용한 것이 원인이었습니다.

1. 처음에 이 이름은 공개 저장소의 것이었습니다. 저장소를 가져올 때 gitea-mirror는 `is_private = 0` 플래그를 저장했습니다.
2. 그 후 공개 저장소는 다른 네임스페이스로 옮겨졌습니다.
3. 저는 같은 이름으로 새 **비공개** 저장소를 만들었습니다. gitea-mirror의 기록은 여전히 그 URL을 가리키며 공개 플래그를 유지했습니다. 같은 저장소로 간주했기 때문에 도구는 공개 여부를 다시 확인하지 않았습니다.
4. Gitea는 GitHub 토큰으로 그 URL에서 계속 미러를 가져왔습니다. 그 결과 새 비공개 저장소의 내용이 Gitea의 공개 미러에 동기화됐습니다.

gitea-mirror의 `visibility: "private"` 설정도 이 상황을 막지 못했습니다. 이 설정은 도구가 만드는 조직에만 적용됩니다. 개별 저장소의 공개 여부는 처음 가져올 때 GitHub에서 읽어 온 비공개 플래그를 따릅니다.

전체를 점검한 결과 로그인 없이 읽을 수 있는 저장소가 105개였고, 모두 Gitea의 개인 계정 아래에 있었습니다. 나머지 조직은 모두 비공개였습니다. 공개 저장소 105개 중 GitHub 원본이 비공개였던 것은 이번에 찾은 하나뿐이었습니다.

Cloudflare가 봇을 차단하지 못한 이유는 더 단순했습니다. 애플리케이션의 DNS 레코드는 모두 **DNS only**(회색 구름) 모드의 `A` 레코드였습니다. 봇 요청은 Cloudflare를 거치지 않고 원본 서버에 도달했으므로 필터링할 기회가 없었습니다.

## 대응

**먼저 추가 노출을 막았습니다.** Gitea와 gitea-mirror를 중지하고 노출된 저장소를 비공개로 전환했습니다.

처음에는 모든 애플리케이션을 Cloudflare Tunnel과 Cloudflare Access 뒤에 두려고 했습니다. 그러려면 Coolify의 주소를 `http://`로 바꾸고, 애플리케이션을 하나씩 다시 설정하고, 웹훅도 처리해야 했습니다. 일단 미뤄 두고 변경이 적은 방법으로 DNS 레코드의 **프록시(주황색 구름)를 켜기로** 했습니다. 레코드는 기존 IP를 계속 가리키고 Traefik과 Coolify도 기존 방식대로 동작하면서, Cloudflare가 중간에서 봇을 걸러 줍니다.

10월 29일 오후에는 다음 순서로 적용했습니다.

1. **SSL/TLS 모드를 Full에서 Full (strict)로 바꿨습니다.** 프록시를 켠 뒤에도 Traefik은 Let's Encrypt 인증서를 사용하고 HTTP-01로 갱신합니다. Traefik이 이미 HTTP를 HTTPS로 리디렉션하므로 Flexible을 함께 쓰면 리디렉션이 반복됩니다. 그래서 Flexible은 피했습니다.
2. **위험이 낮은 웹 터미널에서 먼저 시험했습니다.** `server: cloudflare` 헤더, 페이지 로딩, WebSocket 연결을 확인했습니다.
3. **Free 요금제에서 쓸 수 있는 봇 차단 기능을 설정했습니다.**
   - **AI bot policies**에서는 Training, Agent, Search를 Block으로 지정했습니다. 제 애플리케이션이 AI 검색 결과에 표시될 필요가 없기 때문입니다.
   - **Bot Preference Sync**(Cloudflare가 관리하는 `robots.txt`)는 AI 봇용 `Disallow` 줄을 `robots.txt`에 자동으로 추가합니다. 애플리케이션에 파일이 없으면 대신 제공합니다.
   - **사용자 지정 WAF 규칙**으로 위 정책이 놓칠 수 있는 경우도 차단했습니다.

     ```text
     (cf.verified_bot_category in {"AI Crawler" "AI Assistant" "AI Search"})
     or (http.user_agent contains "Reflectionbot")
     ```

4. **와일드카드 레코드** `*.miti99.dev`의 **프록시를 켰습니다.** 한 번 바꿔 애플리케이션 약 20개에 적용했습니다. 이 와일드카드 레코드를 사용하는 새 애플리케이션도 기본적으로 프록시를 거칩니다. 예전 구성으로 되돌리려면 프록시를 끄면 됩니다.
5. **Coolify의 프록시는 마지막에 켰습니다.** GitHub에 푸시할 때 배포 웹훅이 동작하는지, 두 번째 서버의 Sentinel이 지표를 보내는지, MCP와 실시간 WebSocket 연결이 동작하는지 확인했습니다.
6. **Traefik이 Cloudflare의 IP 대역을 신뢰하도록 설정했습니다.** `forwardedHeaders.trustedIPs`를 사용하면 애플리케이션이 Cloudflare의 IP만 보는 대신 실제 사용자의 IP를 전달받습니다.

**Bot Fight Mode는 의도적으로 켜지 않았습니다.** Free 요금제에서 이 기능의 챌린지는 자동으로 접속하는 애플리케이션을 막을 수 있고, WAF 규칙에 예외를 추가해 건너뛸 수 없습니다. 제 환경에서는 GitHub 웹훅, Sentinel, MCP, Nextcloud 동기화, Git이 중단될 위험이 있었습니다.

`curl`로 차단 여부를 확인했습니다. 일반 브라우저 요청은 HTTP 200을 받았고, GPTBot, ClaudeBot, Reflectionbot으로 식별되는 테스트 요청은 Cloudflare에서 HTTP 403을 받았습니다. 그런 다음 프록시 뒤에서 Gitea를 다시 시작했습니다.

Cloudflare를 통해 트래픽을 전달할 때도 몇 가지 한계가 있습니다.

- 요청 본문이 100 MB를 넘으면 거부됩니다. Nextcloud는 데이터를 작은 조각으로 나눠 올리므로 이 한도에 걸리지 않았습니다.
- 요청이 응답을 약 100초 넘게 기다리면 524 오류가 발생할 수 있습니다. 중간 결과를 스트리밍하지 않는 긴 LLM 호출이 여기에 해당할 수 있습니다.
- **원본 서버 IP로는 여전히 접속할 수 있었습니다.** 그 IP를 이미 아는 봇은 Traefik에 직접 요청할 수 있습니다. 프록시는 Cloudflare를 거치는 크롤러를 걸러 주지만, 접근 제어는 별도로 필요합니다.

## 모니터링

프록시를 켠 뒤의 로그에서 마지막 한계가 분명히 드러났습니다. 09:14 UTC, 베트남 시간으로 16:14에 Gitea의 프록시를 켠 다음, 원본 서버의 액세스 로그에서 세 봇이 계속 접속하는지 확인했습니다.

```bash
for ua in GPTBot ClaudeBot Reflectionbot; do
  echo "$ua $(grep -c "$ua" access.log)"
done
```

- **ClaudeBot**은 DNS 레코드를 바꾼 직후인 09:14:20에 완전히 멈췄습니다.
- **Reflectionbot**은 약 6분간 간헐적으로 접속했습니다. DNS 캐시 때문일 수 있습니다.
- **GPTBot**은 1시간 동안 원본 서버 IP로 **요청 7,056건을 더** 직접 보냈고 10:14에야 멈췄습니다. `ClientAddr`에는 Cloudflare가 아닌 OpenAI의 IP가 찍혔습니다. 봇이 DNS 응답을 TTL보다 오래 캐시한 것으로 추정합니다.
- 그때부터 글을 쓴 시점까지 약 4시간 동안 원본 서버에 기록된 세 봇의 요청은 **0건**이었습니다.

이 구성이 계속 효과가 있는지 알아보기 위해 다음 항목을 더 살펴볼 예정입니다.

- **Cloudflare의 Security → Events**에서 AI 봇이 계속 차단되는지, WAF 규칙에 추가해야 할 낯선 User agent가 있는지 확인합니다.
- **원본 서버의 Traefik 액세스 로그**는 위와 같은 방식으로 필터링합니다. 크롤러가 다시 나타나고 `ClientAddr`가 Cloudflare IP 대역 밖이라면 직접 접속한 것입니다. 그때는 방화벽에서 Cloudflare 접속만 허용하거나 터널을 사용하는 방법을 다시 검토하겠습니다.
- **각 호스트의 `robots.txt`**는 `curl https://<app>.example.com/robots.txt`를 사용해 Cloudflare가 AI 봇용 `Disallow` 줄을 넣었는지 확인합니다.
- **새 애플리케이션**을 추가할 때 Coolify는 DNS only 모드로 레코드를 만듭니다. 별도 레코드가 있는 호스트는 수동으로 프록시를 켜야 합니다. 빠뜨리면 봇이 직접 접속할 수 있습니다.
- **Cloudflare IP 대역**은 자주 바뀌지 않지만 변경되면 Traefik의 `trustedIPs`도 업데이트해야 합니다.

남은 일도 있습니다. `REQUIRE_SIGNIN_VIEW`를 켜 Gitea 페이지를 볼 때 로그인을 요구하고, 미러를 모두 정리해 제거하고, gitea-mirror의 GitHub 토큰을 교체해야 합니다. 이 가운데 외부인이 저장소를 읽을 수 있는 문제를 직접 해결하는 것은 로그인 요구이고, 프록시는 추가 보호 계층일 뿐입니다. Reflection AI, OpenAI, Anthropic에 수집된 데이터를 삭제해 달라고 요청하는 것도 검토 중입니다.

## 배운 점

- **공개한 데이터는 세세한 부분까지 수집될 수 있습니다.** AI 봇은 첫 페이지만 읽고 끝내지 않고 커밋 하나하나를 훑을 수 있습니다.
- **시스템 간 동기화에서는 공개 여부를 다시 확인해야 합니다.** 이름이 같은 오래된 기록 하나만으로도 비공개 저장소의 내용이 공개 미러에 나타났습니다.
- **Cloudflare로 트래픽을 거르려면 프록시를 거쳐야 합니다.** 제가 직접 운영하는 작은 시스템에서는 터널을 검토하기 전에 크롤러를 차단하는 첫 단계로 적합했습니다.
- **Bot Fight Mode를 켜기 전에 자동 연결을 검토해야 합니다.** 서버는 웹훅을 받고 브라우저 밖의 애플리케이션에도 응답하므로, 봇을 차단할 때 이런 트래픽도 고려해야 합니다.
