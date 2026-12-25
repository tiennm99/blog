---
title: "Newsletter #154"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "eBPF", "Performance", "TinyGo", "Next.js"]
categories: ["Newsletter"]
---

*Newsletter #154를 즐겨 주세요.*

## [Introducing Laravel Go](https://laravel.com/blog/introducing-laravel-for-go)

Taylor Otwell이 라우팅, 미들웨어, 세션, 인증, 데이터 모델, 큐, 이메일, 내구성 워크플로, 테스트 기능을 기본 내장한 Go용 풀스택 웹 프레임워크 Laravel Go의 첫 베타를 공개했습니다. 이 프로젝트는 Laravel PHP나 Laravel Rust의 문법을 그대로 옮기기보다 Go다운 스타일로 Laravel의 철학을 재현합니다. 모든 새 프로젝트에는 AI 에이전트가 규범에 맞게 코드를 작성하고 테스트하도록 안내하는 스킬 세트가 함께 제공됩니다. Laravel Rust와 비교하면 최고 속도를 조금 양보하는 대신 매우 빠른 컴파일 속도, 적은 디스크 사용량, 더 간결한 문법을 얻었습니다.

Laravel Go는 서드파티 프레임워크 없이 표준 `net/http` 패키지와 goroutine 위에서 직접 동작해 기존 Go 핸들러를 손쉽게 연결할 수 있습니다. 상태와 트랜잭션은 `context.Context`로 명시적으로 전달하고, 공용 서비스는 `services/services.go`에 선언합니다. Go 구조체 기반 타입 안전 입력 검증, `With` 사전 로드로 N+1 문제를 막는 모델 쿼리, PostgreSQL·MySQL·MariaDB·SQLite용으로 바이너리에 직접 컴파일되는 스키마 마이그레이션을 지원합니다. 컨텍스트 취소와 패닉 복구를 갖춘 동시 실행 패키지 `task` 외에도 데이터베이스·Redis·SQS용 큐, 기존 워커에서 실행되는 수일 단위 워크플로, Go로 작성된 Reverb WebSocket 서버 기반 이벤트 브로드캐스팅, React·Vue·Svelte용 Inertia, 자동 OpenTelemetry 트레이싱, `tests.New(t)` 테스트를 제공합니다.

## [What's coming in Go](https://go.antonz.org/)

`go.antonz.org`는 Anton Zhiyanov가 운영하는 비공식 추적 사이트로, Go 개발자가 다음 릴리스에 포함될 언어 및 표준 라이브러리 제안을 빠르게 파악할 수 있게 돕습니다. 제안은 다음 릴리스에 병합되어 출시가 거의 확실한 항목, 승인되었지만 아직 구현되지 않은 항목, 곧 통과될 가능성이 높은 항목의 세 상태로 명확히 구분됩니다. Go 1.28 주기 기준으로 구현이 완료된 제안 32건과 향후 1~2개 릴리스에 반영될 예정인 승인 제안 32건이 등록되어 있습니다.

Go 1.28에 병합된 32건의 제안은 언어 문법과 정적 분석부터 보안, 성능, 표준 라이브러리까지 폭넓게 아우릅니다. 언어 차원에서는 문맥상 타입이 명확할 때 복합 리터럴의 타입명을 생략할 수 있게 하고, 정수의 문자열 변환을 `byte`와 `rune`으로 제한하는 변화가 눈에 띕니다. 성능과 시스템 영역에서는 `simd`와 `simd/archsimd`가 실험 플래그에서 졸업하고, 동시 카운팅용 샤딩 `Counter`, 프로세스 메모리 프로파일, Linux Landlock 샌드박스가 추가됩니다. 이 밖에도 UPKI 캐시를 통한 TLS 인증서 해지 검사, `flag`와 `regexp`용 새 이터레이터, `maps.Grow`, `url.MustParse`, `MethodQuery` 상수, `bufio.Scanner`와 `sql.Rows` 이후 `Err` 호출 누락 경고, `vetfiles`와 `cgobindings` 실험 플래그가 포함됩니다.

## [Go 1.28](https://go.antonz.org/go1.28/)

`go.antonz.org`의 Go 1.28 상세 페이지는 병합된 32건의 제안을 구체적인 코드 예제와 함께 정리합니다. 언어 계층에서는 할당 문맥에 대상 타입(포인터 포함)이 분명하면 복합 리터럴 `{...}`의 타입명을 생략할 수 있으며, `string(65)`처럼 `byte`나 `rune`이 아닌 정수를 문자열로 변환하면 컴파일 오류가 발생합니다. 성능 면에서는 이식 가능한 `simd`와 아키텍처별 `simd/archsimd`(AMD64 AVX~AVX-512, ARM64 NEON, WebAssembly 지원)가 공식적으로 실험 단계를 벗어나며, 프로세서별 샤딩 `sync.Counter`가 동시 카운팅 경합을 줄이고, `maps.Grow`와 `maps.Copy`는 사전 할당으로 확장 비용을 약 50% 절감하며, `math.FMA32`는 하드웨어 명령어로 단정밀도 융합 곱셈-덧셈을 수행합니다.

보안·네트워킹·운영 분야에서는 `crypto/tls`가 로컬 UPKI 캐시로 서버 인증서 해지 여부를 기본 오프라인 검사합니다(`GODEBUG=tlsupki`와 `Config.UPKIRevocation`으로 제어). `net/http`는 요청 본문 오독을 막는 `r.QueryValue`와 멀티파트 폼 파싱 제한, `Server.HandleRequest`, RFC 10008의 `MethodQuery` 상수를 추가하고 `Transport.CancelRequest`를 빈 함수로 바꿉니다. Linux에서는 `syscall.SysProcAttr`에 자식 프로세스를 격리하는 `UseLandlock`과 `NoNewPrivs`가 추가됩니다. 도구 영역에서는 Go 메모리와 비-Go 메모리를 RSS와 대조하는 `runtime/pprof`의 `procmem` 프로파일, `bufio.Scanner`와 `sql.Rows`의 `Err()` 누락을 잡는 `go vet`, `gofmt`의 스마트 따옴표 변환 제거와 함께 `url.MustParse`, `flag`·`regexp`·`types.Scope` 이터레이터, `synctest.Subtest`, `go/analysis`, `go/types/exportdata`, `vetfiles`·`cgobindings` 실험이 추가되었습니다.

## [proposal: all: remove 32-bit linux/arm from first class port list · Issue #83550 · golang/go · GitHub](https://github.com/golang/go/issues/83550)

Go 공식 저장소에서 팀원 `matloob`이 32비트 `linux/arm` 플랫폼을 Go의 1급 포트 목록에서 제외하자는 제안 #83550을 올렸습니다. 주된 이유는 32비트 `linux/arm`의 실제 사용량이 다른 1급 플랫폼보다 훨씬 낮은 반면, Go 팀에 그에 상응하는 테스트 인프라가 없기 때문입니다. 현재 시스템은 32비트 `linux/arm`용 빌더 1대만 운영하고 있으며 테스트도 한 번에 하나씩 순차 실행할 수밖에 없습니다. 따라서 등급을 낮추는 편이 형식적인 1급 약속을 유지하는 것보다 실제 지원 수준을 정직하게 반영합니다.

토론에서 `dmitshur`는 2023년 중반 이슈 #61481에서도 비슷한 제안을 검토했다가 철회한 바 있으나, 그사이 빌더 유지 비용은 커졌고 프로덕션 환경에서 32비트 `linux/arm` 바이너리를 실행하려는 수요는 늘지 않은 채 64비트 아키텍처로 크게 이동했다고 짚었습니다. `telemetry.go.dev`에 공개된 `GOOS=linux GOARCH=arm` 컴파일 빈도 데이터 역시 보조 포트 분류를 뒷받침합니다. 2023년에 실제 사용 사례를 공유했던 커뮤니티 구성원 `apparentlymart`도 자신이 현재 유지 관리하는 포크에서 매우 낮은 다운로드 수 때문에 `linux_arm` 지원을 중단했으며 눈에 띄는 부정적 피드백은 거의 없었다고 확인했습니다.

## [Native Languages in Next.js](https://nextjs.org/blog/native-languages-in-nextjs)

지난 10년간 Next.js는 Node.js 위에서 TypeScript/JavaScript만 쓰는 단일 언어·단일 런타임 철학을 고수해 왔습니다. Next.js 16.5에서는 큰 전환점으로 네이티브 컴파일 언어의 실험적 지원을 시작하며, 우선 App Router의 새 규약인 `route.go`와 `proxy.go`로 Go를 지원하고 `next start` 서버를 Go로 재작성하는 1단계 작업을 병행합니다. 배경에는 언어 전환 장벽을 허문 AI 에이전트 코딩의 확산이 있으며, Vercel에서 에이전트가 주도한 배포 비중은 2026년 초 3%에서 11월 60%로 급증했습니다. 덕분에 팀은 별도 서비스를 분리하지 않고도 CPU 집약적 라우트나 대용량 webhook 수신기를 같은 Next.js 앱 안에서 Go로 작성할 수 있습니다.

Go가 첫 번째 언어로 선택된 이유는 `next dev`에 맞는 빠른 증분 컴파일, 표준 `net/http` 패키지, 가벼운 정적 바이너리, 낮은 메모리 사용량 때문입니다. Go 1.24 이상과 Turbopack 환경에서 `experimental.goRoutes`를 켜면 `route.go`가 모든 HTTP 메서드, 동적 라우트, 스트리밍, 표준 Go 패키지를 지원하며, `next build` 시 모든 Go 라우트가 단일 실행 파일로 묶여 프로덕션에는 Go 설치가 필요 없습니다. 200건 요청 측정에서 누적 CPU 시간은 `route.ts`의 23.412초에서 `route.go`의 4.546초로 81% 줄었습니다. `nextjs.org/go/proxy`를 쓰는 `proxy.go`와 더불어 Go 기반 `next start --experimental-new-server`는 Node.js를 거치지 않고 `route.go`를 직접 호출해 처리량을 초당 5,956건에서 25,818건으로 4.3배 높이고 p99 지연 시간을 59%, 요청당 CPU를 37% 줄여 향후 Rust 도입의 발판을 마련했습니다.

## [Introduction to eBPF with Go](https://dayio.dev/posts/introduction-to-ebpf-with-go/)

이 글은 먼저 Linux의 사용자 공간과 커널 공간 경계를 설명합니다. 이는 핵심 보안 기반이지만, 고전적인 `tcpdump`처럼 네트워크나 시스템 콜을 감시할 때 데이터를 계속 복사해야 해 비용이 큽니다. 커널 모듈을 직접 작성하면 작은 버그 하나로 운영체제 전체가 멈출 위험이 있습니다. 2014년 등장한 eBPF는 실행 전 검증기를 통해 Linux 커널을 안전한 프로그래밍 가능 플랫폼으로 바꾸어 파일 열기, 디스크 읽기, 네트워크 연결 등 거의 모든 시스템 이벤트에 프로그램을 붙일 수 있게 합니다. 이를 바탕으로 Cilium은 `iptables`를 크게 앞서는 Kubernetes 컨테이너 라우팅을 구현하고, Falco는 실시간 이상 탐지를, Grafana Beyla는 대규모 관측성을 제공합니다.

실습에서는 C와 Go를 결합해 eBPF 애플리케이션을 만드는 과정을 안내합니다. 최소한의 C eBPF 프로그램은 `libbpf`를 사용해 `bpf_printk` 호출을 위한 GPL 라이선스를 선언하고, 사용자 공간과의 연결 고리인 전역 변수 `my_pid`를 둔 뒤 `SEC("tp/syscalls/sys_enter_write")`로 `write()` 트레이스포인트에 연결합니다. 함수는 `bpf_get_current_pid_tgid()`를 오른쪽으로 32비트 시프트해 프로세스 ID를 얻고, 대상 PID만 걸러 `/sys/kernel/debug/tracing/trace_pipe`에 기록합니다. Go 측에서는 `go:generate`로 `cilium/ebpf`의 `bpf2go`를 실행해 `clang`으로 C 코드를 eBPF 바이트코드로 컴파일하고 리틀 엔디안과 빅 엔디안용 내장 Go 파일을 생성합니다. 이후 Go 프로세스는 메모리 잠금 제한을 해제하고 스펙을 로드한 뒤 `my_pid` 설정, 트레이스포인트 연결, 종료 신호 대기를 수행합니다.

## [Set GOMAXPROCS for small Go programs on big hosts](https://peng.fyi/post/gomaxprocs-for-small-go-programs/)

대형 멀티테넌트 호스트에서는 사이드카나 자격 증명 갱신기 같은 작은 Go 프로그램의 복사본 수백 개를 띄우는 일이 흔합니다. 각 복사본이 하는 일은 매우 적지만, Go는 기본적으로 `GOMAXPROCS`를 보이는 전체 코어 수(예: 64코어 호스트에서 64)로 설정해 프로세스마다 64개 프로세서 분량의 `P` 구조체, `mcache`, `sync.Pool`, OS 스레드 `M`, 가비지 컬렉션 워커를 할당합니다. 64코어 호스트 측정에서 작은 폴링 프로그램 100개는 `GOMAXPROCS=64`일 때 익명 메모리 684 MiB, 스레드 2,240개, CPU 0.98코어를 소비했으나, `GOMAXPROCS=2`로 낮추자 503 MiB, 476스레드, 0.54코어로 크게 줄었습니다. 64로 밀집 실행하면 Go 스케줄러가 유휴 스레드를 계속 깨워 단독 실행 때보다 복사본당 비용이 오히려 더 커집니다.

Go 1.25부터 런타임이 cgroup CPU 쿼터(최소 2)와 CPU 어피니티 마스크를 자동 반영하지만, 하드 제한이 없거나 `cpu.weight`만 둔 cgroup과 `go.mod`에 `go 1.24` 이하를 선언한 모듈에는 적용되지 않습니다. 해법은 `GOMAXPROCS=2`를 지정하거나 환경 변수가 비어 있을 때 `main()`에서 `runtime.GOMAXPROCS(min(2, runtime.GOMAXPROCS(0)))`를 호출하는 것입니다. CPU 부하가 큰 goroutine이 다른 작업과 가비지 컬렉션을 막지 않도록 1 대신 2가 권장됩니다. Rust와 비교하면 `tokio`의 단일 스레드 `current_thread` 런타임을 쓴 100개 복사본은 메모리 16 MiB, 스레드 100개, CPU 121 ms/초(`GOMAXPROCS=2` Go의 4분의 1)만 사용했지만, `tokio`의 멀티스레드 기본값 역시 코어당 스레드 1개를 생성한다는 점은 유의해야 합니다.

## [What's Coming in Go 1.28: Early Look at the Draft Release Notes](https://www.gopherguides.com/articles/golang-1-28-whats-coming)

2026년 11월 말 기준 Go 1.28 릴리스 노트 초안(2027년 2월 출시 예정)을 토대로 Gopher Guides의 Cory LaNou가 개발자가 미리 대비해야 할 실용적인 변화 네 가지를 짚어 줍니다. 첫째는 타입 추론 복합 리터럴로, 할당 문맥에 구체적인 대상 타입이나 포인터가 있으면 `var ptr *Point = {1, 2}`가 `&Point{1, 2}`와 같아지듯 타입명을 생략할 수 있습니다. 타입이 바로 옆에 있을 때는 편리하지만 생략으로 가독성이 떨어지면 명시하는 편이 좋습니다. 둘째는 `string(int)` 변환 강화로, `string(97)`이 `"97"` 대신 `"a"`를 반환하는 고전적 함정이 그동안 `go vet` 경고에 그쳤으나 `go 1.28`부터는 컴파일 오류가 되며 `byte`, `rune`, 타입 없는 rune 상수만 허용됩니다.

셋째는 `runtime/pprof`의 새 `memory` 프로세스 프로파일(및 `/debug/pprof/memory`)로, Linux와 macOS에서 Go 힙·스택·메타데이터 지표와 OS RSS를 결합해 비-Go 메모리를 추정하고 공유 페이지와 익명 메모리를 분리합니다. Go 1.27의 goroutine 누수 프로파일과 함께 쓰면 Kubernetes OOM 진단이 훨씬 투명해집니다. 넷째는 `go vet`에 추가된 `scannererr`와 `sqlrowserr`로, `bufio.Scanner`와 `sql.Rows` 루프 뒤 `.Err()` 확인 누락을 잡아 조용한 데이터 유실을 막아 줍니다. `go test`에서는 기본 비활성 상태이므로 CI에서 명시적으로 `go vet ./...`를 실행해야 합니다. 글 말미에는 `url.MustParse`, `Flag.IsSet`가 추가된 `flag.All` 이터레이터, `GOAMD64=local`, `GOFIPS140=certified`도 간략히 소개합니다.

## [TinyGo 0.45 - Reflect On This](https://tinygo.org/blog/2026/tinygo-0.45-reflect-on-this/)

560건 이상의 커밋을 담은 TinyGo 0.45가 출시되었으며(Go 1.26 이상 필요), 컴파일 속도, 실행 성능, Go 라이브러리 호환성이 크게 높아졌습니다. 컴파일러는 공통 타입·상수·속성을 재사용하고 독립 패키지의 타입 검사를 가속해 대형 프로젝트 빌드 시간을 눈에 띄게 줄였습니다. 생성 코드도 변수를 스택에 남기는 영리한 이스케이프 분석, 읽기 전용 `[]byte`의 문자열 복사 제거, 타입 ID 기반 인터페이스 호출, 슬라이스 초기화 루프의 단일 `memset` 통합으로 최적화되었습니다. 런타임은 힙을 더 일찍 확장하고, 타이머에 이진 최소 힙을 쓰며, 가비지 컬렉터가 블록 상태를 바이트 단위로 처리합니다. 가장 주목할 점은 `reflect` 패키지에 `SliceOf`, `MapOf`, `ArrayOf`, `ChanOf`, `StructOf`, `FuncOf`, `Value.Call`, `CallSlice`, `MakeFunc`, 채널 연산과 `Seq`·`Seq2` 이터레이터가 추가되어 수많은 기존 Go 패키지가 TinyGo에서 바로 동작한다는 것입니다.

하드웨어 측면에서는 HMI용 360 MHz RISC-V 칩 ESP32-P4를 새로 지원해 3종의 보드에서 USB 시리얼, PSRAM, GDMA, I2C, SPI, FPU, `cores` 스케줄러를 쓸 수 있습니다. ESP32-C3, C6, S3 계열에는 `machine/watchdog`, `CPUReset`, 정전식 터치 `machine/touch`, `espradio` 기반 WiFi가 더해졌습니다. RP2040과 RP2350에서는 타이머 데드락 수정과 실행 중인 goroutine 스택 스캔으로 `cores` 스케줄러가 한층 안정되어 기본값 전환을 앞두고 있습니다. 초기 ESP32(듀얼 코어 지원), Arduino AVR, Arduino Nano R4도 개선되었으며 `-print-bounds`, `wasmprof`, `-libc=glibc` 도구와 `i2c-scan`, `repl` 예제가 추가되었습니다.

## [Open sourcing PG Proxy: How we proxy 4 trillion queries a month](https://www.datadoghq.com/blog/open-source-pg-proxy/)

Datadog이 수천 대의 PostgreSQL 호스트 앞에서 월 4조 건의 메시지, 일 2억 건 이상의 인증, 60만 개가 넘는 동시 클라이언트 연결을 처리하는 Go 기반 PostgreSQL 프록시 PG Proxy를 오픈소스로 공개했습니다. 이전까지 Datadog의 데이터베이스 접근 계층은 PgBouncer, HAProxy, Envoy로 분산되어 설정·모니터링과 Kubernetes 마이그레이션에 복잡한 협업이 필요했습니다. PG Proxy는 커넥션 풀링, 트래픽 라우팅, 인증·설정·텔레메트리 연동을 단일 계층으로 통합합니다. 단일 스레드인 PgBouncer와 달리 각 PG Proxy 인스턴스는 멀티코어를 활용해 코어당 초당 1,000건 이상의 메시지를 처리하며, 프로토콜 수준의 이름 지정 준비된 문(named prepared statements)을 결합한 트랜잭션 풀링을 지원합니다.

운영 면에서는 `pg_proxy.dynamic_routing=true` 기반 동적 라우팅이 적합한 읽기 전용 트랜잭션을 가중치가 적용된 레플리카로 자동 전달하고, 쓰기나 잠금 쿼리는 프라이머리로 유지하며 레플리카가 느릴 때 자동으로 프라이머리로 폴백합니다. 애플리케이션 측 데이터베이스 이름을 실제 백엔드 대상과 분리한 덕분에 플랫폼 팀은 앱 설정 변경 없이 중앙에서 트래픽을 조절하고 클러스터를 마이그레이션할 수 있습니다. 또한 서비스 신원 체계용 확장 훅(Datadog은 정적 비밀번호 대신 JWT 사용)과 OpenTelemetry·Datadog 연동 트레이싱으로 데이터베이스 대기 시간을 명확히 구분합니다. 프로젝트는 PgBouncer를 바로 대체하는 애플리케이션과 맞춤 확장을 위한 Go 라이브러리를 함께 제공합니다.

### Bonus

**이미지:**
![Classic RAG, GraphRAG & Agentic RAG](https://substackcdn.com/image/fetch/$s_!zwWQ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8790e606-3b83-43d9-85e6-b3fb3d056fcc_1695x2048.png)
![Monolithic vs. Microservices Architecture](https://substackcdn.com/image/fetch/$s_!2l1t!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4c9fb06f-63c1-4e0f-94b0-684075d60516_2360x2960.png)
![What Is Agentic AI?](https://substackcdn.com/image/fetch/$s_!SDhT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F30da511f-23a4-4cde-bf73-7fb6edf5689a_1695x2048.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
