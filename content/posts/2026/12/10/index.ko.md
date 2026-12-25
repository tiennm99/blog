---
title: "Newsletter #142"
date: 2026-12-10
tags: ["AI-Assisted", "Go", "AI Agents", "Database", "Performance", "Networking", "Systems"]
categories: ["Newsletter"]
---

*Newsletter #142를 즐겨 주세요.*

## [What good is a best-effort exclusive lock, anyway?](https://gaultier.github.io/blog/what_good_is_a_best_effort_exclusive_lock_anyway.html)

이 글은 PostgreSQL이나 MySQL과 비교할 때 CockroachDB에서 `SELECT ... FOR UPDATE`를 사용할 때 나타나는 흥미로운 역설을 설명합니다. PostgreSQL이나 MySQL에서는 이 배타적 잠금이 트랜잭션이 끝날 때까지 같은 행에 대한 동시 읽기나 쓰기를 완전히 차단합니다. 반면 CockroachDB 문서는 기본 격리 수준인 `SERIALIZABLE` 아래에서 `FOR UPDATE` 잠금이 최선형일 뿐 정확성을 보장하지 않는다고 명시합니다. 이 때문에 개발자는 격리 수준을 `READ COMMITTED`로 낮추고 싶어지지만, 그렇게 하면 애플리케이션 로직에서 통제하기 매우 어려운 다양한 동시성 이상 현상이 열리게 됩니다.

실제로 정확성은 이미 `SERIALIZABLE` 격리 수준이 읽기-쓰기 및 쓰기-쓰기 충돌을 감지해 충돌한 트랜잭션을 처음부터 다시 실행하게 함으로써 직렬 순서를 보장합니다. 그렇다면 최선형 잠금은 왜 존재할까요? 저자는 만 개의 동시 요청이 같은 행을 갱신하는 콘서트 티켓 판매를 예로 들며, 잠금이 없으면 거의 모든 트랜잭션이 처음부터 재시도되어 심각한 경합이 발생한다고 설명합니다. 복제되지 않는 메모리 내 잠금을 사용하는 `SELECT ... FOR UPDATE` 덕분에 대부분의 트랜잭션이 한꺼번에 충돌하지 않고 차례를 기다릴 수 있습니다. 임대권 이전이나 레인지 분할·병합 시 잠금이 해제될 수 있더라도 매우 가치 있는 성능 최적화 기법입니다.

## [Brownfield Agentic Engineering](https://addyosmani.com/blog/brownfield-agentic-engineering/)

Addy Osmani는 소스 코드만으로 모든 비즈니스 규칙, 레거시 서비스, 다른 팀의 기대치를 파악할 수 없는 오래된 소프트웨어 시스템에 AI 에이전트를 도입한 실전 경험을 공유합니다. 에이전트가 자유롭게 수정하게 두는 대신, 사람이 코드베이스를 세 가지 위험 구역으로 나누어야 합니다. 테스트가 잘 갖춰진 그린 구역은 에이전트가 빠르게 반복하도록 두고, 품질이 섞인 옐로 구역은 수정 전에 현재 동작을 고정하는 특성 테스트를 먼저 작성하며, 인증·결제·권한 같은 민감한 레드 구역은 사람이 모든 단계에 함께해야 합니다. 저자는 설계 트레이드오프나 역사적 맥락처럼 코드가 스스로 말하지 못하는 내용만 문서화하고, 탐색 결과를 다음 세션에서도 쓸 수 있는 영속적 산출물로 남기라고 조언합니다.

안전하게 규모를 키우려면 코드 리뷰에서 반복되는 실수를 단순 메모가 아니라 자동 검사 규칙, 테스트, 안전장치로 전환해야 합니다. 아키텍처 마이그레이션에서는 Bun, Stripe, Spotify, Asana의 교훈처럼 한 단위를 끝까지 완료하고 기존 경로를 완전히 삭제해 에이전트가 혼란을 겪지 않게 해야 합니다. 마지막으로 여러 에이전트의 병렬 실행은 단일 단위에 신뢰할 수 있는 검증 체계와 빠른 복구 경로가 마련된 뒤에 도입하고, 생성된 코드 줄 수가 아니라 리드 타임, 유출 결함, 제거된 구 코드 양으로 성과를 측정해야 합니다.

## [Go JSON v2 Migration: What Breaks in Go 1.27](https://importstatic.com/go/go-json-v2-migration)

Go 1.27은 `encoding/json/v2`와 저수준 구문 패키지 `encoding/json/jsontext`를 표준 라이브러리에 포함하고, 기존 `encoding/json`의 내부 엔진도 호환 옵션이 적용된 v2 엔진으로 교체했습니다. 이 때문에 import를 바꾸지 않았더라도 고정된 오류 문자열을 비교하는 테스트는 메시지 변화로 실패할 수 있으므로 문자열 대신 오류 타입을 검사해야 합니다. `encoding/json/v2`로 완전히 전환하면 여러 기본 동작이 달라집니다. nil 슬라이스와 맵은 `null` 대신 `[]`와 `{}`로 인코딩되고, `omitempty`는 `false`나 `0`을 생략하지 않아 `omitzero`로 바꿔야 하며, 필드명 매칭은 대소문자를 구분합니다. 중복 키와 잘못된 UTF-8은 거부되고, `time.Duration`에는 기본 표현이 없으며, HTML 이스케이프도 기본 비활성화됩니다.

이 글은 두 버전에서 동일한 출력을 내는 구조체 태그 작성법과 함께 권한 검사 관련 요청에서 예상치 못한 필드를 차단하는 새 옵션 `RejectUnknownMembers` 활용법을 안내합니다. 대규모 프로젝트에서는 `DefaultOptionsV1()`을 전달해 v2 함수로 전환한 뒤 새 동작을 점진적으로 켜거나, `jsonsplit`으로 실제 트래픽에서 두 엔진을 병행 실행하는 경로가 안전합니다. Go 1.27.1 측정 결과 디코딩은 약 25% 빨라지고 메모리 할당이 29% 줄었지만, 테스트 샘플에서 인코딩은 39% 느려졌으므로 배포 전 핫 패스를 직접 측정해야 합니다.

## [Don't couple your Go code to GitHub](https://iain.rocks/blog/dont-couple-your-go-code-to-github)

Go의 강점 중 하나는 소스 코드를 가져올 위치를 패키지 이름에 직접 연결해, 중앙 패키지 관리 시스템 없이도 저장소를 쉽게 찾고 라이브러리를 배포할 수 있다는 점입니다. 그러나 저자는 import 경로를 GitHub 같은 호스팅 제공자 도메인에 직접 묶으면 위험한 의존성이 생긴다고 지적합니다. 조직이 저장소를 GitLab이나 다른 플랫폼으로 옮기려 할 때 해당 라이브러리를 쓰는 모든 프로젝트가 import 경로를 수정하지 않으면 계속 구버전을 내려받게 됩니다. 저자는 경로 변경 비용이 너무 커서 GitHub, GitLab, Azure DevOps 세 곳에 동시에 비용을 내고 있던 회사를 본 뒤 플랫폼 간 코드를 동기화하는 도구를 직접 만들었습니다.

간단하면서도 지속 가능한 해법은 Uber나 MongoDB처럼 개인이나 조직의 커스텀 도메인을 사용하는 것입니다. 커스텀 도메인이 실제 저장소를 가리키는 중간 계층 역할을 하면, 하위 호스팅 제공자가 바뀌어도 사용자의 설치 명령과 import 문은 그대로 유지됩니다. 글은 가벼운 nginx 설정과 예제 HTML 파일도 제공합니다. Go 도구가 `go-get=1` 매개변수로 요청하면 서버가 현재 Git 저장소를 가리키는 `go-import`와 `go-source` 메타 태그를 반환하고, 사용자가 브라우저로 접속하면 GitHub 프로젝트 페이지로 바로 리디렉션합니다.

## [Arch-specific SIMD in Go](https://go.dev/blog/archsimd)

Go 공식 블로그는 Go 1.27의 실험 패키지 `simd/archsimd`를 소개하며, Go 1.26의 `amd64`에 이어 `arm64`와 `wasm` 두 아키텍처로 SIMD 명령어 지원을 확장했다고 밝힙니다. 빌드 플래그 `GOEXPERIMENT=simd`를 켜면 개발자가 어셈블리를 직접 작성하지 않고도 하드웨어의 넓은 레지스터를 활용할 수 있습니다. 외우기 어려운 하드웨어 명령어 이름을 그대로 옮기는 대신 `Float32x4`나 `Uint8x16`처럼 벡터 형태를 명확히 드러내는 구조체와 `Add` 같은 일관된 메서드 이름을 설계했고, 아키텍처마다 경계 동작이 다르면 이름을 구분하며 128비트 레인 단위로 동작하는 명령에는 `Grouped` 접미사를 붙였습니다. 비용 없는 타입 변환도 개선되었고 AVX-512, AVX2, NEON에서 컴파일러가 명령을 자동 병합할 수 있는 마스크 타입도 제공합니다.

`GaloisFieldAffineTransform`을 이용한 비트 반전과 AVX2에서의 8x8 행렬 전치라는 두 실전 예제를 통해 글은 세 가지 핵심 원칙을 제시합니다. 첫째, 미지원 하드웨어에서의 충돌을 막고 컴파일러에 명령 병합 힌트를 주기 위해 항상 런타임 CPU 기능 검사로 SIMD 코드를 감싸야 합니다. 둘째, 컴파일러가 슬라이스 경계 검사를 완전히 제거할 수 있도록 반복문 조건을 신중히 작성해야 합니다. 셋째, 현재 컴파일러는 큰 배열이나 구조체에 묶인 SIMD 벡터를 레지스터 대신 메모리에 배치하므로 이를 피해야 하며, Go 1.28에서는 SVE, SVE2 및 추가 아키텍처 지원이 이어질 예정입니다.

## [cmd/cgo: add cgo without a C toolchain as a GOEXPERIMENT · Issue #81662 · golang/go · GitHub](https://github.com/golang/go/issues/81662)

Go 공식 저장소의 제안 #81662는 C 컴파일러 툴체인을 설치하지 않고 `cgo`를 사용하는 제안 #81450을 지원하기 위해 `GOEXPERIMENT`에 새 실험 플래그 `cgobindings`를 추가할 것을 요청합니다. 새 기능을 실험 플래그 뒤에 두면 Go 팀이 메인 브랜치에 구현 코드를 단계적으로 반영하며 설계를 다듬을 수 있고, 커뮤니티도 손쉽게 시험해 보고 초기 피드백을 보낼 수 있습니다. Go의 표준 절차에 따라 이 플래그는 평가 기간 동안 기본 비활성화되며, 본 제안이 승인되면 기능이 기본 활성화되고 플래그가 제거되고, 거부되면 관련 코드가 모두 삭제됩니다.

이슈 논의를 보면 제안은 검토 그룹에서 빠르게 높은 합의를 얻어 별다른 장애물 없이 공식 승인되었습니다. `cgobindings` 플래그를 추가하는 패치가 병합되고 저자가 구현 완료를 확인한 뒤, Go 1.28 릴리스 노트와 `cgo` 문서에 해당 내용이 빠짐없이 반영되도록 잠시 다시 열렸습니다. C 라이브러리에 의존하는 애플리케이션을 크로스 컴파일하거나 패키징할 때 자주 어려움을 겪는 Go 개발자에게 이번 이정표는 가까운 미래에 빌드 환경의 복잡성을 크게 줄여 줄 전망입니다.

## [Writing Something Real in OctoGo: A PDP-11/40 That Boots Unix V6](https://modern-c.blogspot.com/2026/09/writing-something-real-in-octogo-pdp.html)

저자는 동적 메모리 할당이 없는 Go 유사 언어 OctoGo의 실용성을 검증하기 위해 Propeller 2 마이크로컨트롤러에서 동작하는 고전 PDP-11/40 에뮬레이터 `p2-11`을 만들었습니다. 이 프로그램은 SD 카드에서 Unix V6와 RT-11을 모두 부팅하고, 관리자 계정으로 로그인해 실제 하드웨어에서 95초 만에 C 코드를 자체 컴파일합니다. 프로젝트는 Claude Code가 58건의 커밋 중 57건을 기여하며 나흘 만에 완성되었습니다. 저자는 AI가 신뢰할 수 있는 소프트웨어를 만들게 한 비결이 작성 속도가 아니라 엔지니어링 규율에 있다고 강조합니다. 약 3천 개 테스트 케이스의 정답 기준으로 SimH를 삼고, 실제 보드 측정치만 신뢰하며, 모든 리뷰 지적을 수정 전에 실패 테스트로 만들고, 9천 단어가 넘는 상세 메모를 프로젝트 기억으로 유지했습니다.

실제 응용 프로그램을 만들면서 OctoGo 컴파일러의 여러 병목도 드러났는데, 특히 함수 호출 비용이 커서 Go 습관대로 작은 함수로 쪼개면 속도가 다섯 배 이상 느려졌습니다. 그 결과 새 OctoGo 버전에는 작은 함수 인라이닝이 추가되었고 상수와 부호 없는 정수 비교 버그도 수정되었습니다. 다섯 개의 마이크로컨트롤러 코어는 모든 공유 변수의 쓰기 주체를 하나로 제한해 잠금이나 채널 없이 직렬 입출력, 클록 계수, SD 카드 전송을 조율합니다. 글은 1976년 약 10만 달러짜리 컴퓨터와 오늘날 100달러 보드의 흥미로운 비교로 마무리됩니다.

## [Self-hosted HTTP tunnels with SSH and nginx](https://vincent.bernat.ch/en/blog/2026-http-over-ssh)

로컬에서 실행 중인 웹 서비스를 동료에게 빠르게 공유해야 할 때 개발자는 흔히 ngrok, Cloudflare Quick Tunnels, frp 같은 터널 도구를 찾지만, 외부 서비스나 전용 클라이언트가 필요합니다. Vincent Bernat은 대부분의 Linux 서버에 이미 설치된 OpenSSH와 nginx만 활용하는 가벼운 자체 호스팅 해법을 소개합니다. 원격 포트 포워딩에 포트 번호 0을 지정하면 SSH 서버가 빈 포트를 무작위로 할당하고, nginx가 와일드카드 서브도메인 정규식과 Let's Encrypt 인증서를 결합해 HTTPS 트래픽을 로컬 포트로 직접 전달합니다.

무작위 포트 번호만으로는 스캔 위험을 막기에 부족하므로, 저자는 nginx 내장 `ngx_http_secure_link_module`로 접근 제어를 추가했습니다. 만료 시각, 포트 번호, 비밀 키로 계산한 MD5 해시와 타임스탬프를 URL의 사용자 이름 부분에 넣어 브라우저와 `curl`이 HTTP 기본 인증으로 전송하게 하며, nginx는 키가 틀리면 401, 만료되면 410을 반환하고 전달 전 인증 헤더를 제거하며 WebSocket 연결도 지원합니다. 한 줄 명령으로 간편하게 쓰기 위해 `sshd-session`이 수신 중인 포트를 찾아 유효기간이 있는 링크를 생성하고 세션을 유지하는 서버 스크립트도 작성했습니다. 글 말미의 업데이트에서는 이후 Caddy와 소형 Go 인증 서비스로 전환해 보안 토큰을 도메인 이름에 직접 넣을 수 있게 되었다고 전합니다.

## [Home Page](https://learn.appliedgo.net/)

Applied Go 홈페이지는 인터넷에 흩어진 수많은 자료 사이에서 헤매지 않고 소프트웨어 개발 생산성을 높이고 싶은 개발자를 위해 시각적이고 체계적인 Go 학습 경로를 소개합니다. 저자는 새 언어를 배울 때의 개인적 경험을 공유합니다. 지식은 종종 조각조각 들어오고 글마다 대상 독자가 달라 학습자가 단편적으로 이해하기 쉬우며, 전체 그림을 맞추는 데 많은 시간을 쓰게 됩니다. Applied Go는 이러한 문제를 해결하기 위해 핵심 지식을 일관된 커리큘럼으로 엮어 첫걸음부터 Go의 고급 기능까지 안내합니다.

이 플랫폼을 돋보이게 하는 핵심 요소는 슬라이스나 채널 같은 중요 언어 개념을 설명하는 애니메이션 그래픽에 대한 집중 투자입니다. 저자는 특히 복잡한 주제를 다룰 때 인간의 뇌가 건조한 텍스트만 읽는 것보다 시각 정보와 그래픽 패턴을 훨씬 효과적으로 처리한다고 강조합니다. 홈페이지는 서로 보완되는 두 주력 과정인 Master Go와 Concurrency Deep Dive를 소개합니다. Master Go는 입문자를 실전 숙련 수준까지 이끄는 종합 과정이며, Concurrency Deep Dive는 이미 Go를 아는 개발자가 고루틴을 조율해 빠르고 반응성 높은 앱을 만드는 사고방식과 도구를 깊이 다루는 과정으로 Master Go에도 포함되어 있습니다.

## [Master Go](https://learn.appliedgo.net/courses/mastergo)

Applied Go의 Master Go 과정 소개 페이지는 애니메이션 영상, 텍스트 자료, 실습 과제를 조화롭게 결합한 종합 Go 자습 프로그램을 안내합니다. 이 과정에는 동시성 심화 모듈인 Concurrency Deep Dive도 포함되어 있으며, 페이지 수집 시점에는 수강 신청이 일시 중단된 상태였습니다. 몇 시간씩 이어지는 긴 강의나 딱딱한 이론 교과서 대신, Master Go는 간결하고 시각적이며 생동감 있는 영상으로 지식을 전달해 필요한 기술적 깊이를 유지하면서도 Go 학습을 가볍고 흥미롭게 만듭니다.

커리큘럼은 일을 효율적으로 해내는 것을 중시하고, 과도하게 기교적인 코드보다 명확하고 읽기 쉬운 코드를 선호하며, 언어 자체의 복잡성과 씨름하기보다 비즈니스 문제 해결에 집중하려는 실용적인 개발자를 위해 설계되었습니다. 바쁜 학습자를 위해 세 가지 핵심 약속을 강조합니다. 수많은 의문을 남기는 얕은 입문서가 아니라 꼭 알아야 할 세부 사항을 빠짐없이 제공하고, 장시간 강의 대신 간결한 구성으로 학습자의 시간을 존중하며, 오류 처리와 동시성 채널 같은 주제를 친근하고 이해하기 쉽게 풀어내 자신만의 속도로 깊이 학습할 수 있게 돕습니다.

### Bonus

**이미지:**
![How SSH Works](https://substackcdn.com/image/fetch/$s_!BK7k!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb82e3306-362f-49f6-b2ad-eef6c7c36340_2484x3002.png)
![Top 6 Techniques to Make Your AI System Efficient](https://substackcdn.com/image/fetch/$s_!8hIH!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F11e2ea11-7a54-4e06-b5c2-de141a0b64fb_2484x3002.png)
![How do you know if your AI app actually works?](https://substackcdn.com/image/fetch/$s_!6I0C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F45b8fa27-b1f7-4edb-8e55-25f097d5f285_2484x3002.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
