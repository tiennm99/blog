---
title: "Newsletter #148"
date: 2026-12-16
tags: ["AI-Assisted", "Go", "Event-Driven", "JSON", "Security", "Observability", "AI Agents"]
categories: ["Newsletter"]
---

*Newsletter #148을 즐겨 주세요.*

## [Go Event-Driven - Learn Event-Driven Architecture in Go](https://threedots.tech/event-driven/)

Watermill 라이브러리 제작자이자 Three Dots Labs 공동 창립자들이 만든 실습 과정 *Go Event-Driven*은 Go 개발자가 확장성과 자가 복구력을 갖춘 백엔드 시스템용 이벤트 기반 아키텍처를 익히도록 돕습니다. 수동적인 영상 시청 대신, 학습자는 익숙한 편집기에서 Redis Streams, Kafka, PostgreSQL 및 외부 서비스를 결합한 티켓 집계 시스템을 직접 구축합니다. 함께 제공되는 CLI 도구는 프로덕션 환경을 모사한 테스트를 실행하며, 예를 들어 20건의 동시 예매 요청을 보내 초과 예매 버그를 탐지하고 몇 초 만에 피드백을 돌려줍니다.

커리큘럼은 집중된 여러 실습으로 나뉘어 있으며, goroutine과 재시도 기반의 비동기 처리에서 출발해 메시지 브로커 통합, 메타데이터 헤더가 포함된 이벤트 구조 설계, 로깅 및 상관관계 ID 전파 미들웨어 구성으로 이어집니다. 또한 데이터베이스에서 Pub/Sub 시스템으로 메시지를 전달하는 Outbox 패턴, CQRS를 통한 읽기·쓰기 분리, 손상된 메시지 처리, 데이터 손실 없는 정상 종료, 컴포넌트 테스트 작성까지 실습합니다. AI 코딩 어시스턴트와 함께 작업하는 흐름도 지원하되, 티켓별 멱등성 키 설계 같은 핵심 아키텍처 결정은 학습자가 직접 내리도록 설계되었습니다.

## [How //go:embed Works: From Source Files to Binary](https://internals-for-interns.com/posts/how-go-embed-works/)

이 글은 `//go:embed` 지시어가 Go 소스 코드의 주석 한 줄에서 출발해 최종 실행 바이너리에 담기기까지의 과정을 상세히 분석합니다. Go 1.16에서 도입된 이 기능은 정적 파일을 문자열, 바이트 슬라이스, 또는 `fs.FS` 인터페이스를 만족하는 읽기 전용 파일 시스템 `embed.FS`로 내장할 수 있게 해 배포 시 경로 문제를 없애 줍니다. 저자는 세 개의 독립된 프로세스에 걸친 여섯 단계의 빌드 과정을 추적하며, `go` 명령이 패키지를 스캔하고 `embed`가 임포트된 파일에서 렉서로 `//go:embed` 줄을 찾아낸 뒤 `resolveEmbed`가 패턴을 실제 파일 목록으로 확장해 컴파일러용 JSON 파일 `embedcfg`를 기록하는 흐름을 설명합니다.

이어서 파서가 지시어와 변수 선언을 추상 구문 트리의 같은 노드에 결합하면, 컴파일러가 규칙을 검증하고 파일 내용을 읽어 읽기 전용 데이터로 패킹한 뒤 링커가 모든 패키지와 Go 런타임을 합쳐 `rodata` 섹션에 데이터를 담은 단일 실행 파일을 생성합니다. 실행 시 `embed.FS`는 시스템 호출 대신 정렬된 파일 목록에서 이진 탐색을 수행하며, `Open`은 추가 할당 없이 스트리밍으로 읽는 반면 `ReadFile`은 호출할 때마다 전체 내용을 힙에 복사합니다. 저자는 바이너리에서 쉽게 추출되므로 비밀 정보를 절대 내장하지 말라고 당부하며, `testing/fstest`로 테스트하고 개발 중 실제 디렉터리로 쉽게 교체할 수 있도록 `embed.FS` 대신 `fs.FS`를 받는 설계를 권장합니다.

## [Go 1.28 Release Notes](https://tip.golang.org/doc/go1.28)

2027년 2월 출시 예정인 Go 1.28 릴리스 노트 초안은 언어, 빌드 속도, 런타임 성능, 보안 전반에 걸친 큰 개선을 담고 있습니다. 이제 컴파일러가 대입 문맥에서 타입을 추론할 수 있을 때 복합 리터럴의 타입명을 생략할 수 있으며, 정수를 문자열로 변환하는 동작은 `byte`, `rune` 또는 타입 없는 룬 상수만 허용하도록 엄격해집니다. 타입 데이터 조기 내보내기, 제네릭 컴파일 작업량 감소, 약 20% 작아진 오브젝트 파일 덕분에 빌드 속도는 평균 약 20% 빨라졌고 빌드 캐시 정리도 한층 똑똑해졌습니다. 신뢰할 수 없는 코드를 빌드할 때 외부 도구 호출을 제한하는 `GORESTRICTEDBUILD` 변수와 함께, `go test`에서 패키지 정의 정적 분석기를 자동 실행하는 `GOEXPERIMENT=vetfiles` 및 C 컴파일러 없이 미리 컴파일된 C 라이브러리를 호출하는 `GOEXPERIMENT=cgobindings` 실험 기능도 추가되었습니다.

표준 라이브러리와 런타임에서는 하드웨어 벡터 명령을 활용하는 `simd` 및 `simd/archsimd` 패키지, 다수 goroutine의 동시 증가 시 경합을 줄이는 샤딩 카운터 `sync.Counter`, 실제 프로세스 메모리 사용량을 더 정확히 반영하는 `procmem` 프로파일이 도입됩니다. `net/http` 패키지는 쿼리와 폼 크기 제한을 추가하고 두 데이터의 접근 방식을 명확히 분리했으며, `Transport` 연결 풀을 전면 재작성해 HTTP/1과 HTTP/2 전반에 일관된 제한을 적용합니다. 아울러 `sum.golang.org`에 ML-DSA-44를 도입해 양자 내성 암호를 강화하고, UPKI 기반 TLS 인증서 폐기 자동 검사, Linux 자식 프로세스용 Landlock 지원, 32비트 WebAssembly 포트 `wasip1/wasm32`도 포함되었습니다.

## [[experiment] support App Router route.go handlers by timneutkens · Pull Request #100130 · vercel/next.js · GitHub](https://github.com/vercel/next.js/pull/100130)

Next.js 저장소의 이 실험적 Pull Request는 `experimental.goRoutes: true` 플래그와 Turbopack을 함께 활성화할 때 `route.go` 파일로 App Router 라우트 핸들러를 Go로 직접 작성하는 기능을 소개합니다. 개발자가 `package main`에 `func GET(w http.ResponseWriter, r *http.Request)`나 `POST` 같은 표준 함수를 선언하기만 하면, 시스템이 HEAD와 OPTIONS를 기본 지원하는 디스패치 계층을 자동 생성하고 Go 컴파일러로 핸들러 시그니처를 검증합니다. Go 소스 탐색, 선언 분석, 컴파일, 영구 캐싱, 컴파일러 생명주기 관리는 `turbopack-go`에 구현되어 있으며, 이번 PR은 Next.js 라우트 규칙, 자동 생성 HTTP 진입점, 엔드포인트 메타데이터 및 런타임 통합을 추가합니다.

로컬 개발과 셀프 호스팅 `next start` 환경에서는 라우팅, 리라이트, `proxy.ts`가 여전히 Node.js에서 동작하며 모니터링되는 Go 워커 프로세스로 요청을 전달합니다. 이 구조는 스트리밍, HTTP 헤더, 쿠키, 파라미터, 요청 취소는 물론 코드 수정이나 프로세스 장애 이후의 자동 복구를 그대로 유지하며, 프로덕션에서는 일시적인 워커 시작 실패 시 자동으로 재시도합니다. 배포 어댑터에는 `runtime: 'go'`와 amd64·arm64 등 대상 아키텍처별 실행 파일 경로가 전달되어, 대상 서버에 Next.js나 Go 도구 체인을 설치하지 않고도 독립 서버로 실행할 수 있습니다.

## [collection/...: generic collection types · Issue #80590 · golang/go · GitHub](https://github.com/golang/go/issues/80590)

Go 제안 검토 그룹이 공식 승인한 이 종합 제안은 제네릭과 이터레이터를 활용한 컬렉션 자료구조 패키지를 `golang.org/x/exp`에 추가하고, 실전 피드백을 거쳐 장기적으로 표준 라이브러리에 편입하는 로드맵을 제시합니다. 그동안 Go 표준 라이브러리에는 컬렉션 타입이 매우 적어 개발자들이 `map[T]struct{}`로 집합을 흉내 내야 했고, 균형 트리 기반의 정렬 자료구조는 전무했습니다. 워킹 그룹은 Linux 컨테이너와의 혼동을 피하기 위해 `collection` 접두사 아래에 비교 가능한 원소용 `set.Set[T]`, 사용자 정의 해시 함수 `hash/maphash.Hasher`를 쓰는 `hashed.Map` 및 `hashed.Set`, 범위 조회를 지원하는 `sorted.Map` 및 `sorted.Set`, 불편했던 기존 우선순위 큐를 대체하는 `heap.Heap`, 그리고 삽입 순서를 유지하는 해시 맵을 제안합니다.

설계 측면에서는 여러 컬렉션 타입 간 메서드 이름과 시그니처의 일관성을 유지하기 위해 비공개 재귀 제약 인터페이스를 활용하되, 성급한 고착을 피하고자 당장 공개하지는 않았습니다. 합집합·교집합·차집합 같은 핵심 집합 연산은 새 집합을 안전하게 반환하는 순수 함수형과 메모리 할당을 아끼기 위해 제자리에서 수정하는 `With` 접미사형 두 가지로 제공되며, 트리 구조에서의 시간 복잡도 저하를 막기 위해 조건부 삭제 메서드 `DeleteFunc`도 유지합니다. 또한 `encoding/json/v2` 기준의 JSON 직렬화 규칙도 명시하여, 맵은 내장 맵처럼 직렬화되며 결정적 정렬 옵션을 따르고 집합은 JSON 배열로 변환되는 반면 힙은 기본 직렬화 동작을 두지 않습니다.

## [The MustCreate Pattern for Go Tests](https://mtlynch.io/notes/go-must-create-pattern/)

이 글은 에러를 반환할 수 있는 생성자를 호출할 때 반복되는 보일러플레이트를 줄이고 Go 테스트 코드를 깔끔하게 만드는 간결한 패턴을 소개합니다. `NewUsername(raw string) (Username, error)`로 생성한 `Username`을 인자로 받는 비즈니스 로직을 테스트할 때, 테스트 입력이 유효하다는 사실을 알면서도 `if err != nil`과 `t.Fatalf`를 매번 반복 작성해야 하는 번거로움이 있습니다. 저자는 예전에 타입마다 `MustCreateUsername` 같은 개별 헬퍼 함수를 만들었지만, 비슷한 구조의 `MustCreateFoo`, `MustCreateBar` 함수가 저장소에 넘쳐나는 한계에 부딪혔습니다.

Go 1.18에 도입된 제네릭을 활용해 저자는 이를 `testing.TB`, 생성자 함수 `create`, 원시 입력값을 받는 단일 제네릭 헬퍼 `MustCreate[RawInput, CreatedValue any]`로 통합했습니다. 함수 내부에서 `t.Helper()`를 호출해 정확한 실패 줄 번호를 유지하면서 생성자를 실행하고, 에러가 나면 `t.Fatalf`로 테스트를 즉시 중단하며, 정상 생성된 값을 바로 반환해 테스트 대상 호출에 인라인으로 넘길 수 있게 합니다. Go의 타입 추론 덕분에 타입 인자를 명시하지 않고 `testutil.MustCreate(t, NewUsername, "joe123")`처럼 간결하게 쓸 수 있으며, `NewRange(start, end)`처럼 매개변수가 두 개인 생성자에는 `MustCreate2`를 추가해 불필요한 반복을 없애고 기대 결과 검증에만 온전히 집중하도록 합니다.

## [Sandboxing Subprocesses with Landlock in Go 1.28](https://abdolirad.me/articles/go-1-28-landlock-subprocess-sandboxing/)

이 글은 Go 1.28에서 `syscall.SysProcAttr`에 Linux 보안 메커니즘인 Landlock 지원이 직접 통합됨에 따라 자식 프로세스를 한층 깔끔하게 격리하는 방법을 안내합니다. 기본적으로 Go 애플리케이션이 `os/exec`로 외부 명령을 실행하면 자식 프로세스가 부모 애플리케이션의 모든 파일 및 디렉터리 접근 권한을 그대로 물려받아, 자동화 도구나 개발 도구에서 보안 위험이 생길 수 있습니다. Landlock은 Linux 5.13 커널부터 도입된 보안 모듈로, root 권한 없이도 허용 목록 방식으로 스스로의 접근 권한을 제한할 수 있습니다. Go 1.28 이전에는 Go 런타임이 여러 OS 스레드를 관리하는 특성상 부모 권한은 유지한 채 자식 프로세스만 잠그는 작업이 까다로워 별도의 중간 런처가 필요했습니다.

Go 1.28에서는 `cmd.SysProcAttr`에 새로 추가된 `NoNewPrivs`, `UseLandlock`, `LandlockFD`, `LandlockFlags` 필드만 설정하면 Go가 대상 프로그램 실행 직전에 자식 프로세스에 규칙 집합을 적용해 줍니다. 저자는 `golang.org/x/sys/unix`로 `SYS_LANDLOCK_CREATE_RULESET` 시스템 호출을 사용해 디렉터리 생성(`LANDLOCK_ACCESS_FS_MAKE_DIR`)을 차단하는 완전한 예제를 제시하며, 자식 프로세스의 `mkdir`은 권한 거부로 실패하는 반면 부모 프로세스는 정상적으로 디렉터리를 생성함을 보여 줍니다. Go 1.28은 규칙 집합을 직접 생성하지 않고 적용만 담당하며 정책 적용에 실패하면 자식 실행을 중단합니다. 저자는 Landlock이 Linux 커널 버전에 의존하고 상속된 파일 디스크립터까지는 막지 못하므로 필요에 따라 추가 격리 계층이 요구될 수 있다고 덧붙입니다.

## [GoLand 2026.3 Is Now Available!](https://blog.jetbrains.com/go/2026/11/05/goland-2026-3-is-now-available/)

GoLand 2026.3은 IDE 안에 JetBrains Air를 기본 통합하며 AI 코딩 에이전트 중심 개발 워크플로로 크게 전환했습니다. 이 계층을 통해 개발자는 Claude Agent, Codex, Gemini, GitHub Copilot, OpenCode, 무료 Junie Lite 등 여러 에이전트를 ACP 프로토콜로 실행·추적·검증할 수 있으며, JetBrains AI 구독 없이 기존 제공업체 구독이나 API 키를 그대로 활용할 수 있습니다. 프로젝트 컨텍스트 옆에서 에이전트의 코드 변경 사항을 바로 검토하고 특정 diff 줄에 피드백을 달아 보낼 수 있으며, 내장 프로파일러 스킬을 이용해 에이전트가 실행 프로파일을 수집하고 리소스를 가장 많이 쓰는 함수를 짚어내도록 할 수 있습니다.

이번 업데이트는 Git worktree 기반 병렬 작업도 크게 개선해 `.idea` 내 로컬 설정을 자동 복사하고 `.worktreeinclude`로 추가 복사 파일을 지정할 수 있으며, 새 워크트리 생성 시 의존성 설치 스크립트를 자동 실행합니다. SSH 원격 개발은 하드웨어 보안 키를 지원하는 OpenSSH 기반으로 전환되었고, 원격 IDE 다운로드가 끝나기 전에도 Linux 백엔드에서 파일 편집·검색·터미널을 즉시 쓸 수 있는 Light 모드가 추가되었습니다. 이 밖에도 주요 UI 프리징 수정, 백그라운드 작업 및 에이전트용 사운드 알림, 디자인 컨텍스트를 에이전트에 직접 전달하는 Figma Connect 지원, Kubernetes Pod 내부 파일 편집 및 데이터베이스 연결, 단일 파일을 빠르게 여는 간결한 Home 창이 포함되었습니다.

## [Observability your agents can operate.](https://pitot.dev/)

Pitot은 소프트웨어 엔지니어와 AI 에이전트 모두가 직접 운영할 수 있도록 설계된 Apache-2.0 라이선스의 오픈소스 관측성 플랫폼입니다. 전체 시스템이 단일 바이너리와 하나의 데이터 디렉터리로 구성되며, OpenTelemetry(OTLP) 표준의 트레이스·로그·메트릭을 모두 수집해 사용자가 직접 소유하는 Parquet 파일 형식으로 저장합니다. 간결한 구조에도 불구하고 Pitot은 8 vCPU 서버에서 5분 이상 진행한 실측 벤치마크에서 초당 평균 507,311건의 텔레메트리 항목(6만 1천 건 이상의 스팬, 22만 4천 건의 로그, 22만 1천 건의 메트릭 포인트)을 처리하는 뛰어난 처리량을 기록했습니다.

Pitot의 핵심 강점은 내장 에이전트 또는 MCP 프로토콜로 연결한 외부 에이전트와의 자연스러운 협업 능력입니다. 자연어 한 문장만 입력해도 에이전트가 서비스별 요청률, 에러율, p95 지연 시간, 의존성 맵, 가장 느린 트레이스를 담은 개요 대시보드를 자동으로 구성하고 각 패널을 검증한 뒤 저장합니다. 장애가 발생했을 때는 원인을 바로 질문하기만 하면 에이전트가 텔레메트리를 조회하고 트레이스를 대조해 구체적인 근거와 함께 원인을 설명해 줍니다. 모든 조회 및 대시보드 저장 기능은 타입이 명확한 MCP 도구로 제공되어 Claude Code 같은 어시스턴트에서 손쉽게 연결하고 브라우저에서 인증할 수 있습니다.

## [A new Go API for JSON](https://go.dev/blog/jsonv2)

커뮤니티와 함께 약 6년간 연구·검증한 끝에 `encoding/json/v2`와 `encoding/json/jsontext` 패키지가 안정화되어 Go 1.27에 정식 출시되며 초기 `encoding/json`의 근본적인 한계를 해결했습니다. 구버전은 Go 1 호환성 약속 때문에 고치기 어려운 결함을 안고 있었는데, 보안 취약점으로 이어질 수 있는 잘못된 UTF-8이나 중복 객체 키 허용, nil 슬라이스와 맵의 `null` 변환, 대소문자를 구분하지 않는 구조체 필드 매칭, 사용자 정의 변환 함수로 옵션을 전달할 수 없는 문제 등이 대표적입니다. 성능 면에서도 기존 인터페이스는 스트리밍 대신 메모리 할당과 전체 값 버퍼링을 강제해 재귀 호출 시 제곱 시간 복잡도로 저하되기 쉬웠습니다.

새 설계는 두 계층을 명확히 분리해 `encoding/json/jsontext`가 리플렉션이나 토큰별 불필요한 할당 없이 순수 스트리밍 구문 처리를 맡고, `encoding/json/v2`가 JSON과 Go 타입 간 의미 매핑을 담당합니다. `MarshalWrite`, `UnmarshalRead` 함수와 스트리밍 인터페이스 `MarshalerTo`, `UnmarshalerFrom` 덕분에 여러 벤치마크에서 디코딩 속도가 기존 대비 최대 10배 빨라졌으며, 호출 지점에서 유연하게 옵션을 전달하고 임의 타입의 직렬화 방식을 재정의할 수 있습니다. 특히 구버전 `v1`이 호환성 옵션을 적용한 `v2` 위에 다시 구현되어 같은 애플리케이션 안에서 두 버전이 매끄럽게 공존하며 안전하고 점진적인 마이그레이션을 지원합니다.

### Bonus

**이미지:**
![6 frequently used orchestration frameworks in an AI system](https://substackcdn.com/image/fetch/$s_!3b7A!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fded076f5-1d02-49c3-ac12-adff29fdd143_2484x3002.jpeg)
![Top 6 Cost Optimization Strategies in AI Systems](https://substackcdn.com/image/fetch/$s_!dTMB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe2136557-40c3-4634-bf2d-70eea7872e73_2484x3002.png)
![How a SQL Query Executes Inside a Database](https://substackcdn.com/image/fetch/$s_!VdZe!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F044535fb-39e0-4c57-9a11-5f71eaaf2974_2484x3002.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
