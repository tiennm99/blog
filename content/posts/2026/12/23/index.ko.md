---
title: "Newsletter #162"
date: 2026-12-23
tags: ["AI-Assisted", "Go", "Performance", "AI Agents", "System Design", "Networking", "Code Review"]
categories: ["Newsletter"]
---

*Newsletter #162를 즐겨 주세요.*

## [`<input type="password" maxlength="20">` prevents me from logging into Vanguard](https://tanin.nanakorn.com/input-type-password-maxlength-20-is-considered-harmful-and-why-i-couldnt-login-into-vanguard/)

저자는 비밀번호를 약 3번이나 재설정했는데도 1년 내내 웹 브라우저에서 Vanguard 계정에 로그인하지 못해 모바일 앱의 QR 코드 스캔으로만 접속해야 했던 경험을 공유합니다. 근본 원인은 비밀번호 재설정 양식의 `<input type="password">` 요소에 붙어 있던 `maxlength="20"` 속성이었습니다.

1Password로 20자가 넘는 4단어 암호문(예: 26자)을 생성해 새 비밀번호와 확인 입력란에 붙여 넣자, Chrome 브라우저가 초과 부분을 조용히 잘라내어 사용자가 모르는 사이 앞 20자만 저장했습니다. 반면 로그인 페이지의 비밀번호 입력란에는 `maxlength="20"`이 없어 26자 전체가 그대로 전달되었고, 시스템은 계속 비밀번호 오류를 띄웠습니다. 저자는 이 사례를 바탕으로 비밀번호 입력란에 `maxlength` 속성을 쓰지 말고, JavaScript나 백엔드에서 길이를 검증해 사용자가 제출한 문자열을 정확히 처리하고 명확한 오류를 안내할 것을 권장합니다.

## [gRPC vs REST Is the Wrong Question](https://buf.build/blog/grpc-vs-rest-is-the-wrong-question)

gRPC와 REST(HTTP/JSON) 사이의 익숙한 논쟁은 대개 공개·브라우저 API에는 REST, 마이크로서비스에는 gRPC라는 이분법으로 끝납니다. Buf의 Kevin McDonald는 Connect 프로토콜을 사용하면 단일 서비스에서 두 방식의 장점을 모두 취할 수 있으므로 이 질문 자체가 잘못된 이분법이라고 지적합니다. 표준 gRPC는 브라우저가 JavaScript에 노출하지 않는 HTTP/2 trailers 같은 기능에 의존하며, 공식 `grpc/grpc-web` 프로젝트도 신규 기능 개발을 중단하고 gRPC-Gateway 전환을 권고합니다. 하지만 gRPC-Gateway나 Envoy를 두면 별도 프록시 계층을 운영해야 하고 `google.api.http` 주석으로 경로를 일일이 매핑해야 합니다.

Connect 서버는 프록시 없이 같은 포트에서 gRPC, gRPC-Web, Connect 프로토콜을 동시에 처리합니다. 단항(unary) 호출에서는 `curl`로 일반 JSON `POST` 요청을 보내 표준 HTTP 상태 코드(trailer의 `grpc-status`가 담긴 HTTP `200` 대신 `NotFound`에 `404`)를 받을 수 있으며, `idempotency_level = NO_SIDE_EFFECTS`를 선언하면 `GET` 요청으로 브라우저와 CDN의 `Cache-Control` 캐싱도 활용할 수 있습니다. 동시에 Protobuf의 스키마 기반 워크플로도 그대로 유지해 Protobuf-ES로 TypeScript 타입 검사가 되는 클라이언트를 생성하고, `useBinaryFormat: true` 옵션만으로 바이너리 형식으로 전환하며, async iterable 기반 서버 스트리밍(브라우저 `fetch` 제약으로 클라이언트·양방향 스트리밍은 백엔드 전용)과 `buf breaking`을 통한 호환성 파괴 조기 감지를 모든 클라이언트에 적용합니다.

## [LZ in OpenZL](https://openzl.org/blog/2026-09-29-lz-in-openzl/)

압축 라이브러리 OpenZL은 v0.2.0부터 자체 네이티브 LZ 엔진을 탑재해 Zstandard와 LZ4를 앞서는 압축 해제 속도를 제공합니다. OpenZL v0.3.0(AMD Turin 머신에서 `clang-21.1.0`으로 컴파일) 측정 결과, 압축 레벨 1–7 전 구간에서 Zstandard보다 2배 이상 빠르게 압축을 풀며 백엔드 엔트로피 압축을 끄면 LZ4보다 최대 50% 빠릅니다. 아직 repeat offsets를 지원하지 않아 높은 압축 레벨에서는 Zstandard보다 압축률이 다소 낮지만, 하위 호환성에 묶이지 않은 새 와이어 포맷과 데이터 특성에 맞춰 엔트로피 압축기를 교체할 수 있는 모듈형 그래프 아키텍처가 강점입니다. 내장 트레이너(`zli train --profile lz --pareto-frontier`)는 파레토 프런티어를 자동 구축하며, `zstd.log`에서는 오프셋 배열에 FieldLZ 코덱을 적용해 40배 이상의 압축률을 달성했습니다.

글은 두 가지 핵심 최적화를 강조합니다. 첫째는 엔트로피 코덱 없는 오프셋 인코딩으로, Zstandard처럼 2의 거듭제곱으로 나누어 FSE로 압축하는 대신 V-optimal 히스토그램으로 오프셋을 16개 또는 32개 버킷으로 동적 분할해 4~5비트 버킷 ID와 버킷 내 위치를 패킹함으로써 오프셋 디코딩을 2~3.5배 가속합니다. 둘째는 Marcin Żukowski의 PivCo Huffman으로, 내부 노드에 비트맵을 저장하고 상향식으로 데이터를 복원하는 SIMD 친화적 레이아웃입니다. v0.3.0부터 기본 활성화된 PivCo Huffman은 기존 구현보다 2~3배 빠르게 압축을 해제해, 이전까지 LZ 압축 해제 CPU 시간의 50% 이상을 차지하던 병목을 해소했습니다.

## [Redesigning source control at Anthropic](https://www.anthropic.com/engineering/redesigning-source-control)

Claude가 인간의 속도를 훨씬 뛰어넘는 규모로 코드를 작성하게 되면서, 기존 개발 인프라가 Anthropic의 가장 큰 병목이 되었습니다. 모노레포의 일일 병합 변경량은 2026년 5월 약 2,500건에서 9월 30,000건 이상으로 10배 넘게 급증했습니다. 메인 브랜치 이력은 100 GB에 육박하고 압축된 작업 사본도 25 GB를 넘었으며, CI가 하루 약 2,500만 회 체크아웃(일반 Git 기준 600 PB 이상 트래픽)을 수행하면서 수백 대의 사내 Git 미러가 한계에 도달했습니다. 이에 7명의 엔지니어 팀이 자체 버전 관리 시스템 Scion과 코드 리뷰 도구 Antique를 구축해 5개월 만에 모노레포 전체를 Git에서 완전 이전했습니다.

Google의 Piper와 Meta의 Sapling/Mononoke에서 영감을 받은 Scion은 클라이언트가 항상 온라인이라는 전제 아래 비대칭 아키텍처를 택했습니다. 서버가 이력, 커밋, 병합, API를 처리하고 클라이언트는 희소(sparse) 또는 가상화된 작업 사본만 필요할 때 가져옵니다. 저장 단위는 선행 쓰기 로그의 changeset으로 packfile이나 전역 잠금이 없으며, Spanner에 저장되는 재귀 계산 파생 데이터를 결합했습니다. 계층형 캐시(`scion-daemon`, `scion-cache`, `scion-server`)는 99% 이상의 적중률을 달성해 기존 Git 미러 대비 CPU와 메모리 자원을 200배 줄이고, CI 체크아웃 시간을 몇 분에서 몇 초로 단축하며 CI CPU 용량을 25% 절감했습니다. 또한 Claude Mythos Preview로 데이터 적재 파이프라인의 메모리를 20배 줄이고 속도를 4배 높였으며, 텔레메트리를 상시 감시하는 "superfan" 에이전트도 운영하고 있습니다.

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register는 Windows 노트북에 OEM이 사전 설치하는 경우가 많은 무선 최적화 소프트웨어 Intel Connectivity Performance Suite(ICPS)로 인한 까다로운 네트워크 장애를 보도했습니다. 한 Samsung Galaxy Book 사용자는 OneDrive와 OneNote가 최신 상태로 표시되는데도 노트북이 비어 보이고 여러 웹사이트에서 무작위 연결 재설정이 발생하는 문제를 겪었으나, IPv4와 스마트폰에서는 정상이었습니다. 조사 결과 ICPS가 IPv6 패킷을 손상시키고 있었고, Samsung용 ICPS(`40.25.926.0`)를 제거한 뒤 일반 배포판(`50.26.623.243`)을 설치하자 문제가 모두 사라졌습니다.

Intel 커뮤니티 포럼에서도 유사한 사례가 이어졌습니다. Intel BE201 Wi-Fi 어댑터가 장착된 ASUS 기기에서 ICPS `40.25.725.165`를 쓰던 사용자는 Chrome, Edge, `curl.exe`에서 AWS CloudFront로 향하는 IPv6 HTTPS 연결의 약 40~60%가 재설정되는 반면 IPv4는 완전히 안정적이었다고 보고했습니다. Intel 지원 담당자는 Wi-Fi 드라이버와 ICPS를 분리 설치할 수 있다고 확인했지만 7월 기준으로 공식 공개 권고문은 없는 상태입니다. 더 우려스러운 점은 Microsoft Update Catalog가 여전히 결함 있는 ICPS 빌드를 배포하고 있어, IPv6 문제를 겪는 사용자는 최신 일반 버전으로 업데이트하거나 ICPS를 완전히 삭제하는 것이 권장됩니다.

## [Human PR Review Is Next](https://scienceisneato.substack.com/p/human-pr-review-is-next)

William Martin은 AI가 코드 작성의 대부분을 맡게 된 데 이어, 사람이 한 줄씩 검토하는 Pull Request 리뷰가 다음으로 변화할 단계라고 진단합니다. 코드 생성 속도가 급격히 빨라지면서 사람이 모든 diff를 직접 읽는 방식은 비효율적인 병목이 되었습니다. 저자는 안전망을 없애는 대신 세 겹의 자동화로 대체합니다. 코드가 들어오기 전 규칙과 가드레일(AI 특유의 실패 패턴 차단, 시크릿 스캔, 의존성 검사, 에이전트의 가드레일 해제를 막는 자체 도구 `slop-mop` 등), 코드를 작성하지 않은 여러 모델의 교차 리뷰(Copilot, Cursor Bugbot, CodeRabbit 병행), 그리고 작성–리뷰–수정 자동 루프입니다.

이에 따라 엔지니어의 역할은 더 높은 층위로 이동합니다. 사용자 스토리를 작성하고 요구사항을 엄격히 관리하며, 내부 구현을 읽는 대신 소프트웨어가 무엇을 하는지 검증하기 위해 직접 사용자 인수 테스트(UAT)를 수행하고, 되돌릴 수 없는 작업에는 피해 한도(포지션 한도, 킬 스위치, 최소 권한)를 둡니다. 저자는 실제 자금 약 127달러를 넣은 Kalshi 자동 거래 봇(약 3주간 약 1,500건 거래, 현재 약 158달러)으로 구현 코드를 읽지 않고 이를 검증했습니다. 반올림 버그로 95.5센트 주문이 96~99센트 매수 구간에 들어가 계좌가 한때 약 122달러까지 떨어졌지만(오류 주문 약 30달러 손실, 정상 주문 약 25달러 수익), 근본 원인은 코드 미열람이 아니라 소수점 센트 명세 누락이었습니다. 장애 책임은 여전히 사람에게 있으며, 시니어 역량은 구축한 요구사항·가드레일·테스트 체계로 증명됩니다.

## [solidping/solidping: The next step after Uptime Kuma: a REST API, checks from several locations, PostgreSQL, SSO, and an importer that brings your monitors over in one command. Self-hostable, 47 check types, in a single Go binary.](https://github.com/solidping/solidping)

SolidPing은 Uptime Kuma의 다음 단계를 지향하는 분산형 오픈소스(AGPL-3.0) 셀프 호스팅 업타임 모니터링 플랫폼입니다. 전체 시스템이 Node나 Redis 의존성 없는 단일 Go 바이너리에 담겨 있으며, Docker나 네이티브 패키지(Linux, macOS, Windows, FreeBSD, Helm)를 통해 기본 SQLite로 빠르게 시작하고 프로덕션 환경에서는 PostgreSQL로 확장할 수 있습니다. 저장된 시크릿은 첫 실행 시 생성되는 마스터 키로 자동 암호화됩니다.

프로젝트 문서에 따르면 SolidPing은 50가지 검사 유형을 지원합니다. HTTP/HTTPS, TCP, UDP, ICMP, DNS, WebSocket, SSL/TLS, 도메인 만료, 데이터베이스(PostgreSQL, MySQL/MariaDB, MongoDB, Redis, MSSQL, Oracle, ClickHouse)부터 메시지 큐(Kafka, RabbitMQ, MQTT), 인프라(Docker, Kubernetes, systemd, Prometheus, 호스트 리소스), Heartbeat, 샌드박스 JavaScript 스크립트, Headless Chrome까지 폭넓게 다룹니다. 다중 리전 검사 워커, NAT 뒤의 프라이빗 에이전트, 타임라인이 포함된 인시던트 관리, 온콜 에스컬레이션, 유지보수 창, 커스텀 도메인 상태 페이지, SSO도 제공합니다. 또한 REST API(OpenAPI), `sp` CLI, Terraform, Ansible, 4개 언어 SDK(Go, Python, TypeScript, PHP), AI 에이전트용 내장 MCP 서버, Uptime Kuma·Gatus·UptimeRobot·Better Stack에서 한 줄 명령으로 가져오는 임포터까지 갖추고 있습니다.

## [LLM Prompt Caching Versus Semantic Caching](https://blog.bytebytego.com/p/llm-prompt-caching-versus-semantic)

ByteByteGo는 LLM 애플리케이션의 토큰 비용과 지연 시간을 줄이는 두 가지 캐싱 기법인 프롬프트 캐싱(prompt caching)과 시맨틱 캐싱(semantic caching)을 분석합니다. 프롬프트 캐싱은 입력 처리(prefill) 단계에서 작동하며, 시스템 지침이나 제품 문서처럼 요청 앞부분에 반복되는 접두사의 키-값(KV) 상태를 저장합니다. 인과 언어 모델은 이전 문맥을 바탕으로 토큰을 계산하므로 고정 콘텐츠가 맨 앞에 위치하고 완전히 일치해야 하며, 앞부분의 타임스탬프나 요청 ID 하나만 바뀌어도 재사용이 깨집니다. Anthropic 요금제 기준으로 캐시 읽기는 일반 입력의 1/10 비용(5분 쓰기 1.25배, 1시간 쓰기 2배—1달러 접두사는 쓰기 1.25달러, 읽기당 0.10달러)이지만 출력 토큰은 기존 요금이 그대로 적용됩니다.

반면 시맨틱 캐싱은 LLM 앞의 애플리케이션 계층에 위치해 임베딩 모델로 질문을 벡터로 변환하고, 표현은 다르지만 의미가 같은 질의에 저장된 답변을 반환해 적중 시 LLM 호출을 건너뜁니다. 가장 큰 과제는 유사도 임계값 설정인데, 단어 구성이 비슷한 두 질문(예: 배송 전과 배송 후 주문 취소)이 정반대 답을 요구할 수 있기 때문이며, 메타데이터 필터링(고객, 권한, 언어, 버전)과 TTL 또는 버전 관리를 통한 만료 처리도 필수입니다. 두 전략은 상호 보완적으로 동작해 정확 일치 캐시, 시맨틱 캐시를 차례로 확인한 뒤 미스일 때만 프롬프트 캐싱을 적용해 LLM을 호출할 수 있습니다.

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

Jesús Espino는 어셈블리를 직접 쓰지 않고 Go에서 SIMD(Single Instruction, Multiple Data)를 활용하는 방법을 `GOEXPERIMENT=simd`로 활성화되는 두 실험 패키지로 설명합니다. CPU 아키텍처별 128·256·512비트 벡터 레지스터에 밀접하게 대응하는 `simd/archsimd`(Go 1.26, `float32` 8개 레인의 `Float32x8` 등)와 폭을 고정하지 않는 이식성 높은 `simd` 패키지(Go 1.27, `Float32s` 등)입니다. 모든 SIMD 코드는 벡터 적재(`Load`), 레인별 병렬 연산(수직 연산), 메모리 저장(`Store`) 또는 단일 레인 추출(`GetElem`)의 순환을 따릅니다. 글은 상수를 복제하는 `Broadcast`, 곱셈과 덧셈을 한 명령으로 합치는 `MulAdd`(FMA), 비교로 마스크(`Mask32x8`)를 만들어 `IfElse`/`Masked`로 `if/else`를 대체하는 기법, 레인 순서를 바꾸는 `Permute`, 인접 레인을 수평 합산하는 `ConcatAddPairs`, 나누어떨어지지 않는 꼬리 부분을 처리하는 `LoadFloat32x8Part` 등 핵심 연산을 다룹니다.

Go 1.27 컴파일러 내부에서 `archsimd` 메서드는 본문이 없는 내장 함수(intrinsic)로 함수 호출 비용 없이 `VADDPS`나 `VFMADD213PS` 같은 기계어 명령으로 직접 변환됩니다. 반면 이식형 `simd` 패키지는 `midway` 컴파일 패스를 통해 여러 변형(`@simd128`, `@simd256`, `@simd512`, 순수 Go `@simd0`)을 생성하고, 시작 시 디스패처가 CPU에 맞는 최적 버전을 선택합니다(`GODEBUG=simd`로 강제 가능). AMD Ryzen AI Max+ 395에서 4,096개 `float32` 원소 배열 두 개의 내적을 계산한 결과, SIMD 버전은 약 3.9 µs에서 약 0.41 µs로 약 9배 빨라졌으나 복잡도가 커지므로 충분히 측정한 핫 루프에만 쓰는 것이 바람직합니다.

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

Alex Rios는 Go에서 `atomic.Bool`로 직접 작성한 8줄짜리 스핀락이 표준 라이브러리에 존재하지 않는 `cpuRelax()` 한 줄 뒤에 복잡한 "유한한 베팅(bounded bet)"을 숨기고 있는 이유를 설명합니다. 이미 점유된 락을 만난 고루틴에는 두 가지 선택지가 있습니다. CPU 코어 하나를 100% 태우며 스핀해 나노초 단위로 반응하거나, 파크(park)해 스케줄러에 CPU를 넘기고 마이크로초 단위의 기상 비용을 치르는 것입니다. 스핀이 유리하려면 락 유지 시간이 문맥 전환 비용보다 짧아야 할 뿐 아니라, Go의 G–M–P 스케줄러 모델의 숨은 조건—락을 쥔 고루틴이 다른 논리 프로세서(P)에서 실제로 실행 중일 것—이 충족되어야 합니다.

만약 락을 쥔 고루틴이 스핀 중인 고루틴과 같은 P의 실행 큐에서 대기 중이라면(`GOMAXPROCS=1`이거나 모든 P가 바쁜 경우), 스핀 루프 자체가 락 해제를 가로막아 `sysmon` 스레드가 `forcePreemptNS`(10 ms) 이후 강제 선점할 때까지 진행되지 못합니다. Go 1.26.7(arm64, `GOMAXPROCS=1`)에서 50 µs 임계 구역을 30회 측정한 결과 `SpinLock`은 중앙값 161.61 ms(최대 1.01803 s)가 걸린 반면 `sync.Mutex`는 중앙값 50 µs에 그쳐 세 자릿수나 느렸습니다. CPU 휴식 명령 역시 하드웨어에 크게 의존해 amd64의 `runtime.procyield`가 쓰는 `PAUSE`는 Intel Skylake부터 지연이 약 10사이클에서 약 140사이클로 뛰었고, arm64에서는 `YIELD`가 무시되는 경우가 많아 `ISB`와 타이머를 함께 씁니다. 락 워드는 상태 비트 하나만 가질 뿐 스케줄러 문맥을 볼 수 없으므로, 유한한 스핀 판단은 `sync.Mutex`와 Go 런타임에 맡겨야 합니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)으로 작성* --
