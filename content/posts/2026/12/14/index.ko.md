---
title: "Newsletter #146"
date: 2026-12-14
tags: ["AI-Assisted", "Go", "Kubernetes", "Performance", "Concurrency", "Security", "Testing"]
categories: ["Newsletter"]
---

*Newsletter #146을 즐겨 주세요.*

## [Deploy & Scale Containerized Applications](https://master.dev/courses/kubernetes/)

강사 Erik이 진행하는 Master.dev의 이 실습형 Kubernetes 강좌는 개발자가 실제 환경에서 컨테이너화 애플리케이션을 배포하고 운영하기 위한 핵심 멘탈 모델을 구축하도록 돕습니다. 커리큘럼은 로컬 실험, 개발 팀을 위한 안정적인 선언적 구성 구축, 자동 확장을 갖춘 운영 환경 전환의 세 단계로 나뉩니다. 기초 과정에서는 원하는 상태와 실제 상태를 지속적으로 맞추는 조정 루프를 이해하고, Docker 내부의 Kind로 로컬 클러스터를 구성하며, pod, deployment, 자가 치유, service, Postgres 영구 스토리지 및 etcd 내부의 Raft 합의 알고리즘을 익힙니다.

수동 명령줄 작업에서 벗어나 Git에 저장된 YAML 파일 기반의 선언적 인프라 관리로 전환하며, 레이블, 셀렉터, 애플리케이션 상태 점검, ConfigMap, Secret 및 Gateway API 라우팅 표준을 결합합니다. 운영 수준에 도달하기 위해 영구 데이터베이스용 CloudNativePG Operator, Kustomize를 활용한 환경별 구성 정리, Horizontal Pod Autoscaler 기반 자동 확장, 최소 권한 RBAC, Argo CD와 Sealed Secrets를 결합한 GitOps 워크플로를 심도 있게 다룹니다. 마지막으로 클러스터를 Amazon EKS로 이전해 동적 EBS CSI 스토리지, AWS ALB 로드 밸런싱, 플랫폼 관측성 및 불필요한 비용을 막기 위한 클라우드 리소스 정리 방법까지 안내합니다.

## [crypto/x509: mitigation for security concerns with a specific Certificate Authority · Issue #82345 · golang/go · GitHub](https://github.com/golang/go/issues/82345)

Go 공식 저장소의 이슈 #82345는 표준 `crypto/x509` 패키지에서 특정 인증 기관과 관련된 긴급 보안 완화 조치를 발표합니다. Go 개발 팀은 일부 중간 인증서의 운영 방식에 심각한 보안 우려를 발견함에 따라 해당 인증서에 대한 신뢰를 차단하기로 결정했습니다. 이에 따라 검증 함수 `Verify`는 목록에 포함된 중간 인증서가 들어 있는 인증서 체인을 자동으로 걸러내어 애플리케이션 호출자에게 반환되지 않도록 방지합니다.

이 사안은 CVE-2026-111943으로 지정되어 Go 프로젝트의 긴급 보안 트랙으로 처리되었으며, 연결 보안을 유지하기 위해 최신 릴리스로 즉시 업그레이드할 것을 강력히 권고합니다. 패치가 메인 브랜치에 반영된 직후 자동화 시스템이 Go 1.26과 Go 1.27 릴리스 브랜치 모두에 대해 백포트 요청을 열었습니다. `crypto/x509`에서 신뢰를 철회하는 기술적 변경과 함께 유지 관리자들은 이러한 사용자 지정 불신 메커니즘을 적용한 이유를 명확히 설명하는 문서도 추가하여, 개발자가 배경을 이해하고 Go 생태계의 보안 업데이트를 투명하게 추적할 수 있도록 했습니다.

## [runtime/pprof: add a process memory profile type (procmem) · Issue #79179 · golang/go · GitHub](https://github.com/golang/go/issues/79179)

제안서 #79179는 장애 대응과 비용 최적화를 위해 Go 프로세스의 전체 메모리 소비 현황을 파악할 수 있는 새 메모리 프로파일 유형을 `runtime/pprof` 패키지에 도입합니다. 기본값인 `GOGC=100` 설정에서 사용 중인 힙 프로파일(`inuse_space`)은 정리 대기 중인 데드 힙, goroutine 스택, 런타임 내부 오버헤드뿐 아니라 실행 파일, 공유 라이브러리, `mmap` 영역, cgo 할당 같은 비-Go 메모리를 제외하므로 실제 메모리 사용량의 절반 미만만 보여주는 경우가 많습니다. 기존에는 엔지니어가 운영체제의 RSS 지표, 런타임 메트릭, 힙 프로파일을 수동으로 대조해야 했습니다.

새 프로파일(초기 명칭은 `memory`이며 Go 1.28을 위해 `procmem`으로 개명 논의 중)은 가비지 컬렉터의 마크 단계 종료 시점에 일관된 스냅샷을 찍어 전체 Go 메모리를 라이브 힙, 호출 스택이 포함된 데드 힙, 여유 공간, goroutine 스택, 메타데이터로 세분화합니다. Linux의 `/proc/self/statm`이나 macOS의 `task_info`처럼 운영체제가 RSS 조회를 지원하면 비-Go 메모리 항목도 추가되며, Linux에서는 파일 기반 공유 페이지와 익명 메모리를 구분합니다. 가상 메모리와 물리 메모리 간 일부 차이가 존재하지만, 단일 도구로 RAM 증가 원인을 신속히 파악하고 stop-the-world 지연을 최소화하며 환경 변수로 비활성화할 수도 있습니다.

## [SIMD and Go](https://internals-for-interns.com/posts/go-simd/)

이 글은 Go 1.26의 실험적 패키지 `simd/archsimd`와 Go 1.27에서 `GOEXPERIMENT=simd`로 활성화하는 이식성 패키지 `simd`를 활용해 수동 어셈블리 없이 Go에서 SIMD(단일 명령어 다중 데이터) 하드웨어를 사용하는 방법을 설명합니다. `float32` 쌍을 순차적으로 더하는 대신 128, 256 또는 512비트 너비의 벡터 레지스터를 병렬 레인으로 나누어 로드, 수직 연산, 저장 주기에 따라 CPU 명령어 하나로 동시에 처리합니다. 저자는 상수 브로드캐스트, 융합 곱셈-덧셈(`MulAdd`), 마스크를 생성하는 비교, `if/else`를 대체하는 조건 블렌딩, 레인 순열, 쌍별 수평 덧셈, 배열 끝 남은 요소를 처리하는 부분 로드 등 주요 연산을 시각화해 보여줍니다.

컴파일러 계층에서 `simd/archsimd` 메서드는 본문이 없는 내장 함수로 동작해 amd64의 `VADDPS` 같은 SSA 연산과 기계어 명령으로 직접 변환되며, 잘못된 명령어 오류를 피하기 위한 CPU 기능 확인은 사용자가 맡습니다. 반면 `simd` 패키지는 midway라는 재작성 단계를 통해 함수를 128, 256, 512비트 및 순수 Go 폴백 버전으로 여러 번 컴파일한 뒤 시작 시 적합한 버전을 자동 선택합니다. 4096개 실수의 내적 예제에서 SIMD 버전은 일반 루프보다 약 9배 빨랐지만, 코드 가독성과 유지보수성이 떨어지므로 충분한 측정 후 핵심 핫 루프에만 적용할 것을 권고합니다.

## [Spinning is a bounded bet](https://alexrios.me/blog/go-spinlocks-bounded-bet/)

이 글은 Go에서 스핀락의 본질과 단 여덟 줄의 원자적 코드로 직접 작성한 락에 가장 중요한 대기 정책이 빠져 있는 이유를 분석합니다. goroutine이 이미 점유된 락을 만나면 CPU 코어 하나를 온전히 쓰며 나노초 단위로 반응하는 스핀 방식과, 스케줄러가 나중에 깨우도록 맡기고 마이크로초 단위의 컨텍스트 전환 비용을 치르는 파킹 방식 중 하나를 택해야 합니다. 스핀은 락 보유 시간이 깨우기 비용보다 짧다는 데 거는 도박이지만, 락 보유자가 다른 코어에서 실제로 병렬 실행 중이어야 한다는 숨은 전제 조건이 따릅니다.

저자는 Go의 G-M-P 스케줄러 모델을 토대로 `GOMAXPROCS=1`이거나 모든 P가 바빠 락 보유자가 같은 P의 실행 큐에 머물 때, 스핀이 오히려 상대방의 락 해제를 직접 가로막는다는 점을 입증합니다. 50마이크로초 길이의 임계 구역 실험에서 직접 만든 스핀락은 중앙값 161밀리초, 최대 1초 이상 대기해 `sync.Mutex`보다 천 배 느렸는데, 이는 10밀리초 타임 슬라이스마다 `sysmon`의 강제 선점을 기다려야 했기 때문입니다. 또한 amd64의 `PAUSE` 명령은 CPU 세대마다 지연이 크게 달라지고 arm64는 다른 메커니즘을 사용합니다. 단일 락 비트만으로는 스케줄러나 하드웨어 상태를 알 수 없으므로 제한된 스핀 전략이 내장된 `sync.Mutex`를 신뢰해야 합니다.

## [ConcurrentML: Improving on Go's concurrency model](https://nikhilism.com/post/2026/golang-racket-concurrency/)

이 글은 Racket 언어를 통해 Go의 CSP 기반 동시성 모델과 Concurrent ML(CML)을 비교하며, CML이 Go 채널과 `select` 문의 본질적 한계를 어떻게 극복하는지 보여줍니다. Go에서는 채널 송수신이 즉시 실행되고 지연된 서술 형태는 `select` 내부에서만 존재해 재사용 가능한 함수로 캡슐화하거나 조합할 수 없습니다. CML의 핵심 아이디어는 통신 연산을 실행 시점과 분리된 '이벤트'라는 값으로 격상시켜 변수에 대입하고, 함수에서 반환하며, `choice-evt`로 여러 선택지를 조합한 뒤 `sync`에 전달할 때만 실제로 실행하도록 만드는 것입니다.

저자는 프린트 서비스 예제를 통해 커밋 후 동작을 붙이는 `handle-evt`, 대기 전 초기화를 수행하는 `guard-evt`, 취소를 처리하는 `nack-guard-evt` 같은 콤비네이터를 소개합니다. Go처럼 모든 함수 계층에 `context.Context`를 관례적으로 전달하는 대신, CML은 취소 알림 이벤트를 런타임에 내장하여 API 변경 없이도 서비스가 호출자의 요청 포기를 자동으로 감지합니다. CML과 Racket의 또 다른 큰 장점은 영구 차단된 스레드와 관련 이벤트에 살아 있는 참조가 더 이상 없을 때 가비지 컬렉터가 이를 회수할 수 있어, 누수 탐지 도구 수준에 머무른 Go와 달리 goroutine 누수를 근본적으로 해결한다는 점입니다.

## [Cutting objgit’s RAM usage](https://www.tigrisdata.com/blog/objgit-ram/)

AI 에이전트가 예측 불가능한 빈도로 코드를 지속적으로 푸시하고 풀하는 환경에서 Git 서버는 막대한 부하를 받으며 RAM이 가장 비싼 자원이 됩니다. 저자는 Go로 작성된 객체 스토리지 기반 Git 서버 `objgit`을 `golang/go`와 Linux 커널 같은 대형 저장소에서 테스트하며 `pprof`로 RAM 사용량을 대폭 줄인 과정을 공유합니다. 푸시 과정을 단계별로 나누고 새 최고치를 기록할 때마다 메모리 프로파일을 수집한 결과, v1.13.0의 인덱싱 단계가 비효율적인 임시 팩 저장 방식 때문에 279 MiB의 라이브 메모리를 유지해 RAM이 끝없이 증가하고 128 GiB 개발 머신까지 멈추게 만든 원인을 밝혀냈습니다.

`git index-pack`에 해당하는 기능을 직접 구현하자 테스트 저장소 푸시의 최대 RSS가 617 MiB에서 199 MiB로 줄고 소요 시간도 9.5초에서 1.2초로 단축되었으며, `golang/go` 푸시 시 `objgit`의 RAM 사용량이 기본 `git`의 약 두 배 수준에 근접했습니다. 더불어 Linux 커널의 50단계 델타 체인을 깨뜨리던 `>=` 대신 `>` 오타를 수정하고, 메모리 내 객체 인덱스 구조를 객체당 약 390바이트에서 SHA-1 해시와 40바이트 레코드로 구성된 고정 60바이트 정렬 테이블로 압축했습니다. 덕분에 1,000만 객체 규모의 Linux 커널 인덱스 메모리가 약 4 GB에서 약 600 MB로 줄어들어 향후 디스크 메모리 매핑이나 데이터베이스 이전의 기반을 마련했습니다.

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

이 글은 cgroup v2를 사용하는 Linux 컨테이너 실습을 통해 Kubernetes에서 Go 서비스의 CPU 및 메모리 요청과 제한을 설정하는 방법을 안내합니다. Go 1.27부터 런타임은 기본적으로 컨테이너의 CPU 제한을 읽어 재시작 없이 `GOMAXPROCS`를 자동 계산하고 주기적으로 갱신하며, 제자리 리소스 크기 조정에도 대응합니다(코어가 2개 이상인 호스트에서는 최소 2스레드). 이 동작은 `go.mod`에 선언된 Go 버전과 `GODEBUG` 플래그에 따라 달라지며 `requests.cpu`는 반영하지 않습니다. 실험 결과 CPU 한도보다 `GOMAXPROCS`를 지나치게 높게 두면 스레드들이 100밀리초 주기의 할당량을 빠르게 소진해 지속적인 스로틀링, 처리량 저하, p99 지연 급증을 유발했습니다.

메모리 측면에서 Go는 `limits.memory`에 맞춰 `GOMEMLIMIT`을 자동 설정하지 않는데, 이 소프트 리밋은 Go가 관리하는 메모리만 계산하고 실행 파일, cgo, 직접 `mmap`, Linux 커널 페이지 캐시는 제외하기 때문입니다. `GOMEMLIMIT`을 하드 리밋에 너무 가깝게 두거나 외부 메모리를 간과하면 힙이 정상으로 보여도 Linux 커널이 `SIGKILL`(OOMKilled 종료 코드 137)로 프로세스를 즉시 종료할 수 있습니다. 또한 수만 개의 대기 goroutine이 힙 프로파일에 잡히지 않는 수백 MiB의 스택 메모리를 차지할 수도 있습니다. 저자는 실제 트래픽 측정에 기반한 8단계 절차를 권장하며, `GOMEMLIMIT`을 `limits.memory`보다 5%~10% 낮게 설정하고 GC 비용, CPU 스로틀링, 지연을 검증해야 한다고 강조합니다.

## [Dancing backwards with Go: why TDD is weird](https://bitfieldconsulting.com/posts/dancing-backwards)

저자 John Arundel은 무용수 Ginger Rogers처럼 뒤로 춤춘다는 비유를 통해 Go의 테스트 주도 개발(TDD)을 유쾌하고 친근하게 풀어냅니다. 함수를 먼저 작성하고 나중에 테스트하는 대신, 슬라이스가 정렬되었는지 확인하는 `IsSorted` 함수가 이미 존재한다고 상상하고 원하는 동작을 완전한 문장으로 표현한 테스트를 먼저 작성합니다. 이어서 컴파일만 통과할 최소한의 코드를 작성해 테스트가 실패하는 모습을 확인함으로써, 테스트가 무의미하게 항상 통과하는 것이 아니라 실제로 버그를 잡아낼 수 있음을 검증합니다.

글은 가장 단순한 코드로 테스트를 통과시키고 유사한 사례를 `t.Parallel()`과 `t.Run`을 활용한 병렬 테이블 테스트로 묶는 레드-그린-리팩터링 주기의 각 단계를 차근차근 따라갑니다. 첫 번째 요소가 음수인 경우의 누락이나 빈 슬라이스에서 프로그램이 종료된다는 고객의 버그 제보를 접했을 때도, 저자는 항상 실패하는 테스트를 먼저 추가한 뒤 코드를 수정해 버그를 재현하고 영구적으로 차단하는 원칙을 지킵니다. 마지막으로 동료가 직접 작성한 루프 전체를 표준 라이브러리의 `slices.IsSorted` 단일 호출로 대체하자고 제안했을 때도, 기존 테스트 스위트와 `gotestdox` 도구 덕분에 리팩터링의 안전성을 순식간에 확인할 수 있습니다.

## [Desktop apps in Go, with native UI or a web frontend](https://mygo.run/)

MyGo는 cgo 없이 Go만으로 크로스 플랫폼 데스크톱 애플리케이션을 구축할 수 있는 MIT 라이선스 오픈소스 프레임워크입니다. 가장 큰 특징은 내장 브라우저 없이 Go로만 작성해 Metal, Direct3D 또는 Vulkan을 통해 GPU에서 직접 그리는 네이티브 UI와, 운영체제 기본 웹뷰(WKWebView, WebKitGTK, WebView2)에서 실행되는 웹 프런트엔드라는 두 가지 UI 모델을 선택하거나 조합할 수 있다는 점입니다. 브라우저를 함께 묶지 않기 때문에 macOS 기준 기본 앱의 실행 파일 크기는 약 7 MB에 불과하며, 메모리는 네이티브 UI 약 44 MB, 웹뷰 사용 시 약 62 MB를 소비하고 유휴 상태에서는 CPU를 거의 쓰지 않습니다.

웹 프런트엔드를 개발할 때는 Go 서비스를 바인딩하기만 하면 MyGo가 채널과 이벤트를 통한 비동기 스트리밍을 지원하는 완전한 타입의 TypeScript 클라이언트를 자동 생성합니다. 프레임워크는 창 관리, 메뉴, 트레이 아이콘, 대화 상자, 알림, 창 없는 UI 테스트, 설치 파일 패키징, 코드 서명 및 macOS·Windows·Linux용 서명 자동 업데이트까지 포괄적인 데스크톱 API 생태계를 제공합니다. 동일한 Go 코드베이스는 iOS와 Android에도 배포할 수 있고 네이티브 UI를 WebAssembly로 컴파일해 WebGL 2로 브라우저에서 실행할 수 있으며, AI 에이전트가 앱을 직접 조작하고 검증할 수 있는 스킬과 `mygo-automation` 도구도 기본 내장되어 있습니다.

### Bonus

**이미지:**
![RAG vs Agentic RAG](https://substackcdn.com/image/fetch/$s_!kwn1!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F406f8bb0-c31d-4fdf-a4b4-ec8242af7c33_2484x3002.png)
![OAuth (authorization) + OIDC (authentication layer)](https://substackcdn.com/image/fetch/$s_!0jRI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2557767f-78ba-4262-af26-7d924110f1c0_2484x3002.png)
![Understanding the Linux Directory Structure](https://substackcdn.com/image/fetch/$s_!eut4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ba580b5-8ba1-4e11-96a9-66430ec89ed6_2360x2960.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
