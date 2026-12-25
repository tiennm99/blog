---
title: "Newsletter #156"
date: 2026-12-24
tags: ["AI-Assisted", "Go", "AI", "Open Source", "Performance", "Security", "OpenTelemetry"]
categories: ["Newsletter"]
---

*Newsletter #156을 즐겨 주세요.*

## [Go Contributions in the LLM Era](https://go.dev/blog/llm-era)

최근 3개월간 프로젝트에 제출된 Change List(CL) 수가 전년 동기 대비 두 배 이상 늘어나면서, Go 개발팀이 LLM이 관여한 기여에 대한 새 정책을 발표했습니다. 비정기적 기여는 세 배로 증가했지만 병합률은 절반인 30%로 떨어졌습니다. 코드 생성 비용이 매우 저렴해진 지금, 기여의 핵심 가치는 무엇을 만드는가에서 왜 그 변경이 가치 있는가로 이동하고 있습니다. 팀은 바이브 코딩이 실험적 앱에는 어울릴 수 있어도 컴파일러, 라이브러리, 데이터베이스 같은 기반 시스템은 오직 인간의 판단력만이 지킬 수 있는 단순함, 가독성, 장기 유지보수성을 요구한다고 강조합니다.

새 정책은 AI 사용 여부와 관계없이 기여자가 코드, 문서, 버그 리포트에 대한 전적인 책임을 질 것을 요구합니다. 리뷰를 요청하기 전 작성자는 스스로 꼼꼼히 검토하고, 프로젝트 표준을 준수하며, 변경한 모든 줄을 설명할 수 있어야 하고, AI를 공동 저자로 표기해서는 안 됩니다. 버그 리포트는 실제 영향 범위를 분명히 밝혀야 하며, CL 설명은 가급적 사람이 직접 작성한 간결한 요약으로 시작해야 합니다. 기준에 미달하는 기여는 리뷰 없이 닫힐 수 있으며 반복 위반 계정은 차단됩니다. 프로젝트는 `AGENTS.md` 파일과 자가 서약 도입도 검토하고 있습니다.

## [AI-Assisted Pull Requests: The Scourge](https://www.dolthub.com/blog/2026-12-16-open-source-vibes/)

DoltHub의 Neil Macneale은 2026년 오픈소스 프로젝트에 쏟아지고 있는 AI 에이전트 생성 Pull Request(PR) 물결에 대한 현장 시각을 공유합니다. 과거에는 코드를 작성하는 일이 읽는 일보다 항상 더 많은 노력이 들었지만 AI 에이전트가 이 법칙을 완전히 뒤집어 놓았습니다. Linux Foundation이 기여자와 메인테이너 234명을 대상으로 진행한 설문에 따르면, 대형 프로젝트는 들어오는 변경의 거의 3분의 1이 저품질이거나 AI 생성물이라고 추정하며, 열 곳 중 한 곳은 Zig, Godot, Gentoo처럼 AI 코드를 전면 금지하고 있습니다. 상황이 심각해지자 GitHub도 외부 PR을 완전히 차단하는 기능을 추가했습니다.

DoltHub에서도 연간 외부 PR이 425건으로 급증했지만, 절반 이상은 이전 교류가 없던 계정이 프로필을 꾸미거나 수업 가산점을 얻으려 백로그의 임의 이슈를 AI에게 맡긴 '지나가기식' PR이었습니다. 이런 기여의 가장 큰 폐해는 작업 우선순위를 뒤틀어 당장 고칠 필요 없는 엣지 케이스 검토에 엔지니어의 시간을 빼앗는다는 점입니다. DoltHub은 이런 PR을 곧장 닫고 실제 사용 사례를 묻는 메시지를 남기기로 결정했습니다. 팀은 먼저 Dolt, Doltgres, DoltLite, DumboDB 저장소에 이슈를 열어 논의하거나 Discord에 참여해 더 나은 지원을 받기를 권장합니다.

## [Go 1.28 Release Notes](https://go.dev/doc/go1.28)

2027년 2월 출시 예정인 Go 1.28 릴리스 노트 초안은 문법, 빌드 속도, 성능, 보안 전반에 걸친 다양한 개선을 담고 있습니다. 언어 측면에서는 대입 문맥에서 컴파일러가 타입을 추론할 수 있을 때 복합 리터럴의 반복되는 타입명을 생략할 수 있게 되며, `byte`와 `rune` 외의 임의 정수를 문자열로 직접 변환하는 동작이 금지됩니다. 타입 데이터 조기 내보내기와 제네릭 컴파일 최적화 덕분에 빌드 속도는 약 20% 빨라지고 오브젝트 파일 크기도 20% 줄어들었으며, 더 똑똑한 빌드 캐시 정리도 도입되었습니다. 환경 변수 `GORESTRICTEDBUILD=1`을 통해 신뢰할 수 없는 모듈을 검사할 때 외부 도구 호출을 제한할 수 있습니다.

표준 라이브러리와 런타임에서는 하드웨어 벡터 명령을 활용하는 `simd`와 `simd/archsimd` 패키지, 동시 카운터 경합을 줄이는 샤딩 기반 `sync.Counter` 타입, 기존 힙 프로파일보다 실제 RAM 사용량을 더 정확히 반영하는 프로세스 메모리 프로파일 `procmem`이 추가되었습니다. `net/http`는 HTTP/1과 HTTP/2를 통합 관리하는 커넥션 풀로 개편되었고 폼 파싱 제한도 강화되었습니다. 보안 면에서는 `sum.golang.org`에 양자 내성 서명 ML-DSA-44를 추가하고 로컬 UPKI 캐시로 TLS 인증서 폐기를 자동 검사합니다. 이번 릴리스에는 `wasip1/wasm32` 포트와 함께 `GOEXPERIMENT=vetfiles` 및 C 컴파일러 없이 사전 컴파일된 C 라이브러리를 호출하는 `GOEXPERIMENT=cgobindings` 두 가지 실험 기능도 포함됩니다.

## [crypto/ecdh, crypto/ecdsa: improve P-384 and P-521 performance [freeze exception] · Issue #83950 · golang/go · GitHub](https://github.com/golang/go/issues/83950)

Go 1.28 프리즈 예외 요청에서 Filippo Valsorda는 표준 라이브러리의 P-384 및 P-521 암호화 곡선 성능을 시급히 개선해야 하는 이유를 설명합니다. 12월 2일 보안 권고 이후 Go 1.26.12, 1.27.5, 1.28은 양자 내성 키 교환을 아직 지원하지 않는 연결에 대해 TLS 클라이언트가 X25519 대신 P-384 키 공유를 보내도록 전환했습니다. 이 결정은 수동 복호화를 막아 주지만 Go 역사상 가장 큰 성능 저하를 일으켜 amd64 기준 TLS 1.3 핸드셰이크당 CPU 시간이 147%, TLS 1.2는 175% 증가했습니다. Go 1.28에서 최적화하지 못하면 FIPS 140-3 v1.28.0 모듈이 이 느린 성능을 2028년 말까지 안고 가야 합니다.

빠르면서도 높은 신뢰도로 해결하기 위해 Filippo는 Daniel Morsing에게 Verified Garbage 프로젝트와 협업해 고수준 암호화 명세부터 CPU 명령어까지 정형 검증된 amd64·arm64 어셈블리 커널을 생성하도록 요청했습니다. 이 제안은 Noise, Nebula, Tailscale 및 정형 검증 커뮤니티의 지지를 받았습니다. 다만 논의 과정에서는 1.1 MB에 달하는 오브젝트 파일 크기, 트레이스백을 방해하는 `BYTE` 지시어와 `NOFRAME` 플래그, CPU 상태 처리, Go 런타임 선점 문제, 신뢰 컴퓨팅 기반 규모 등 병합 전 과제들도 지적되었습니다. 팀은 Go 1.28에 최소한의 안전한 변경을 반영한 뒤 Go 1.29에서 점진적으로 다듬을 계획입니다.

## [The Anthropic and OpenAI SDKs blew up my Go binary size by 75 MB](https://jo3-l.dev/posts/chonky-sdk/)

Joseph Liu는 LLM API를 몇 차례 호출할 뿐인 작은 Go 프로젝트의 실행 파일이 100 MB를 넘고, 그중 Anthropic과 OpenAI SDK 두 개만 75 MB를 차지했던 놀라운 경험을 전합니다. 두 라이브러리의 코드 대부분이 API 명세에서 자동 생성된다고는 해도, 기본 작업에 불필요한 코드를 끌고 오지 않는 AWS 같은 비슷한 규모의 Go 라이브러리와 비교하면 지나친 비대화는 아쉽습니다. 글은 Go 링커의 데드 코드 제거가 작동하지 않은 두 가지 기술적 원인을 분석합니다.

첫 번째 원인은 Go 링커의 오랜 한계입니다. 프로젝트 어디에서든 정적으로 알 수 없는 인자와 함께 `reflect.Value.MethodByName`을 통한 런타임 리플렉션을 사용하면 모든 내보낸 메서드에 대한 데드 코드 제거가 전역적으로 비활성화됩니다. 작성자의 프로젝트는 `reflect`를 직접 호출하지 않았지만 정적 웹페이지용으로 `html/template`을 쓰다가 미사용 서비스 메서드 약 500개가 바이너리에 포함되었습니다. `html/template`을 제거한 뒤에도 두 라이브러리가 여전히 컸던 두 번째 이유는 시작 시 `init()` 함수로 모든 유니온 타입을 JSON 직렬화기에 등록해 모든 타입이 참조되도록 만들기 때문입니다. 결국 작성자는 두 SDK를 직접 HTTP 호출로 대체해 빠른 빌드 속도를 되찾았습니다.

## [You're using a too-old browser](https://utcc.utoronto.ca/~cks/cspace-bad/cspace-old-browser.html)

Chris Siebenmann은 자신의 블로그 Wandering Thoughts나 CSpace 위키 시스템에 접속한 일부 독자가 차단 페이지를 보게 되는 이유를 설명하기 위해 이 안내문을 작성했습니다. 2025년 초부터 대규모 언어 모델 학습용 등을 포함한 대용량 크롤러가 급증하며 특히 오래된 Chrome 버전을 비롯한 아주 구형 브라우저의 User-Agent 문자열을 위조하고 있습니다. 개인 서버 부하를 줄이기 위해 작성자는 의심스러울 정도로 오래된 버전의 브라우저를 일괄 차단하는 실험적 조치를 도입했습니다. 최신 브라우저를 쓰는데도 오탐으로 차단된 경우 정확한 User-Agent 문자열과 함께 직접 연락해 달라고 안내합니다.

일반적인 설명에 더해 이 필터에 자주 걸리는 주요 도구별 유의사항도 담았습니다. Inoreader와 Feedly 사용자에게는 공식 피드 수집기를 차단하지는 않지만 두 서비스가 가끔 위조된 구형 브라우저 User-Agent로 페이지를 가져온 뒤 이 오류 페이지를 잘못 캐시해 독자에게 보여 준다고 밝힙니다. Vivaldi 사용자는 최신 버전이더라도 Google Chrome이 아니라 Vivaldi로 식별되도록 User-Agent 브랜드 마스킹 설정을 꺼야 할 수 있습니다. 마지막으로 `archive.today`, `archive.ph`, `archive.is` 같은 아카이브 서비스는 악성 크롤러와 구별하기 어려워 차단하고 있으며, 대안으로 `archive.org` 사용을 권합니다.

## [From 13 minutes to 8 seconds: optimizing our log block worker](https://depot.dev/blog/optimizing-log-block-worker)

Depot의 Wito Delnat는 6주에 걸쳐 로그 블록 워커 서비스의 p99 지연을 13.6분에서 8초로 단축한 최적화 여정을 소개합니다. 이 서비스는 S3에서 gzip 압축된 OTLP 저널을 읽어 병렬로 디코딩해 정렬 버퍼에 모은 뒤 Parquet 블록으로 인코딩해 S3에 다시 업로드합니다. 첫 번째 병목은 메모리였습니다. `proto.Unmarshal`을 쓰면 72 MB 압축 데이터가 약 6.5 GB의 자잘한 Go 객체로 팽창해 OOM이 쉽게 발생했습니다. 팀은 `protowire` 기반으로 원본 바이트 슬라이스의 오프셋만 기록하는 자체 스캐너로 교체하고 표준 디코더와 대조하는 퍼징으로 정확성을 검증했습니다. 또한 작업을 두 단계로 나눠 RAM을 재사용하고 핫 파티션을 추정 크기 기준으로 스케줄링해 디스크 스필을 0으로 줄였습니다.

CPU와 네트워크 측면에서는 프로덕션 환경에 프로파일러와 비샘플링 트레이스를 상시 가동해 추측 대신 가장 큰 병목부터 차례로 해결했습니다. 측정 결과 디스크 지연처럼 보이던 구간이 실은 락 경합이었으며, 락당 1,024행을 묶어 추가하자 8레인 벤치마크 시간이 35% 줄었습니다. 팀은 Parquet 행 그룹 인코딩을 병렬화해 쓰기 단계를 2.7초에서 0.8초로 단축했고, 리플렉션 비중이 큰 `parquet-go` 대신 `parquetfooter`와 `parquetappend`를 직접 작성해 푸터 디코딩을 4배, 인코딩을 13배 가속했습니다. 끝으로 인제스터가 S3에 쓰기 전 파티션별로 저널을 묶어 정렬하도록 바꿔 S3 읽기 트래픽을 76% 절감했습니다.

## [Analyzers and Go vet](https://internals-for-interns.com/posts/analyzers-and-go-vet/)

Jesús Espino는 Go 1.27.5를 기준으로 문법은 유효하지만 거의 확실히 버그인 코드를 잡아내는 내장 정적 분석 도구 `go vet`의 내부 동작을 상세히 설명합니다. 실제로 `cmd/vet/main.go`는 22줄에 불과하며 모든 작업을 `unitchecker.Main(vet.Suite...)`에 위임합니다. `vet.Suite`는 `gopls` 및 `staticcheck`와 공유하는 `go/analysis` 프레임워크 위에 구축된 35개의 독립 애널라이저 목록입니다. 각 애널라이저 구조체는 두 가지 핵심 데이터 공유 메커니즘을 갖추고 있으며, `Requires`는 같은 패키지 내에서 결과를 수평 공유합니다. 대표적으로 `inspect`는 구문 트리를 `uint64` 비트마스크가 붙은 평탄한 이벤트 슬라이스로 바꿔 무관한 서브트리를 건너뛰며 `ast.Inspect`보다 약 2.5배 빠르게 동작합니다.

두 번째 공유 축인 `FactTypes`는 `vet.out` 파일을 통해 패키지 간에 수직으로 정보를 전달하여, `printf` 같은 애널라이저가 임포트된 패키지의 포맷 래퍼 함수를 기록하고 이를 불러 쓰는 패키지에서 호출을 검사할 수 있게 합니다. `go vet ./...`를 실행하면 `go` 명령은 컴파일과 유사한 액션 그래프를 구성해 패키지별 JSON 설정 파일 `vet.cfg`를 만들고, 타입 내보내기 데이터와 의존 패키지 `vet.out`의 내용 해시로 캐시 키를 계산합니다. vet 프로세스 내부에서는 각 애널라이저가 비순환 방향 그래프에 따라 고루틴으로 병렬 실행되며 `sync.Once`로 공용 애널라이저가 한 번만 실행되도록 보장합니다. 또한 `go test`도 신뢰도 높은 `go vet` 부분집합을 자동 실행하며 `go.mod`의 Go 버전을 따릅니다.

## [Announcing v1 of OpenTelemetry Go Compile-Time Instrumentation](https://opentelemetry.io/blog/2026/go-compile-time-instrumentation-v1/)

OpenTelemetry 커뮤니티가 2025년 초부터 Alibaba와 Datadog이 벤더 중립으로 협업해 온 Go 컴파일 타임 계측 프로젝트의 안정판 v1을 출시했습니다. 시작 시 모니터링 에이전트를 손쉽게 붙일 수 있는 Java, Python, Node.js, .NET과 달리 Go 프로그램은 단일 정적 바이너리로 컴파일되어 기존에는 개발자가 수동으로 계측 코드를 넣거나 프로세스 외부 eBPF 에이전트를 써야 했습니다. 새 도구는 `-toolexec` 플래그로 Go 툴체인에 연결되어 소스 코드를 전혀 수정하지 않고도 컴파일 시점에 애플리케이션, 서드파티 라이브러리, 표준 라이브러리에 OpenTelemetry 트레이스와 메트릭 수집을 자동 주입합니다.

사용법은 개발 환경이나 CI/CD 컨테이너 빌드 파이프라인에서 `go build` 한 줄을 `otelc go build`로 바꾸기만 하면 됩니다. v1은 `net/http`, `database/sql`, gRPC, Redis와 Go 런타임 메트릭을 기본 지원하고 OpenTelemetry 시맨틱 규약을 준수하며, 전용 규칙 형식으로 새 라이브러리 지원도 확장할 수 있습니다. 글은 상호 보완적인 세 가지 방식도 비교합니다. 코드 수정 없이 재빌드가 가능하면 컴파일 타임 계측, 재빌드가 어렵거나 다언어 지원이 필요하면 eBPF(OBI), 도메인 특화 계측에는 수동 API가 적합합니다. 앞으로 팀은 지원 라이브러리 확대, OpenTelemetry Registry 연동, 운영 오버헤드 절감을 추진할 계획입니다.

## [TinyGo 0.41 - The Big Release](https://tinygo.org/blog/2026/tinygo-0-41-the-big-release/)

TinyGo가 메인 저장소 기준 150건 이상의 커밋이 담긴 0.41 버전을 출시하며 Go 1.26 지원과 함께 임베디드 하드웨어, WebAssembly, 개발 도구 전반에서 큰 진전을 이루었습니다. 첫 번째 핵심은 Espressif 및 Seeed Studio와의 협업으로 새 `espradio` 패키지를 통해 단일 코어 RISC-V `ESP32-C3`와 듀얼 코어 XTensa LX7 `ESP32-S3`에 WiFi 지원을 추가한 점입니다. 이제 Go로 ESP32 보드 위에서 웹 서버나 MQTT 클라이언트를 바로 실행하고 `espflasher`로 외부 도구 없이 플래싱할 수 있으며, XIAO 보드용 예제 8종도 함께 제공됩니다. 블루투스와 추가 칩 지원도 개발 중입니다.

이와 함께 TinyGo는 Arduino와 협력해 Linux를 구동하는 Qualcomm Dragonwing QRB2210 프로세서와 STM32U585 마이크로컨트롤러를 결합한 하이브리드 보드 Arduino UNO Q를 지원합니다. 사용자는 USB-C의 `adb`나 네트워크의 `ssh`로 프로그램을 플래싱하고, GPIO, ADC, PWM, SPI, I2C 인터페이스는 물론 140여 개 장치를 담은 TinyGo 드라이버 저장소의 내장 LED 매트릭스까지 활용할 수 있습니다. WebAssembly 분야에서는 Microsoft와 Fastly 구성원의 노력으로 리플렉션, 표준 라이브러리, WASI, 브라우저 네트워킹이 크게 개선되어 `typescript-go` 컴파일러를 빌드하고 실행할 수 있게 되었습니다. 끝으로 `-print-allocs` 플래그가 `go tool cover -html`과 호환되어 제약이 큰 장치에서 힙 할당 문제를 훨씬 쉽게 추적할 수 있습니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
