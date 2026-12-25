---
title: "Newsletter #147"
date: 2026-12-15
tags: ["AI-Assisted", "Golang", "Security", "Networking", "Concurrency", "Performance", "TinyGo"]
categories: ["Newsletter"]
---

*Newsletter #147을 즐겨 주세요.*

## [Our Response To The eMudhra Key Disclosure Incident](https://go.dev/blog/emudhra-incident)

2026년 10월 19일, Go 보안 팀은 인증 기관 eMudhra와 관련된 키 유출 사고로부터 사용자를 보호하기 위해 사상 첫 URGENT 트랙 긴급 보안 릴리스를 배포했습니다. 이틀 전 Mozilla가 eMudhra의 중간 인증서 8개를 Firefox의 OneCRL 차단 목록에 올리면서 연구자들이 해당 개인 키가 수 마이크로초 만에 복구될 정도로 취약하다는 사실을 밝혀냈습니다. eMudhra 루트 인증서는 널리 신뢰받고 있어 공격자가 임의의 도메인에 유효한 TLS 인증서를 서명해 중간자 공격을 감행할 수 있었습니다. Linux에는 Windows나 macOS 같은 통합 폐기 확인 메커니즘이 없기 때문에 Go는 표준 라이브러리 수준에서 직접 차단하기로 결정했습니다.

11시 45분에 경보를 받은 지 7시간 반도 채 되지 않아 팀은 패치를 완성하고 유출된 키로 서명된 인증서로 테스트를 마친 뒤, 다음 날 아침 취약한 키가 공개되기 전인 19시 13분에 Go 1.27.3과 Go 1.26.10을 배포했습니다. 첫 긴급 절차를 운영하면서 현재 4시간 이상 걸리는 릴리스 시간을 단축하고 커뮤니티가 대비할 수 있도록 더 일찍 사전 공지해야 한다는 교훈도 얻었습니다. 장기적으로는 UPKI 프로젝트 검토를 통해 Linux의 인증서 폐기 확인 기능을 우선 보강할 계획이며, 개발자들에게는 업그레이드와 함께 `govulncheck`로 바이너리를 점검할 것을 권장합니다.

## [crypto/tls: support UPKI revocation checking · Issue #82402 · golang/go · GitHub](https://github.com/golang/go/issues/82402)

이 제안은 C2SP `upki-revocation` 사양을 따르는 로컬 캐시를 기반으로 `crypto/tls`에 기본 활성화되는 오프라인 서버 인증서 폐기 확인 기능을 추가하는 내용을 담고 있습니다. Linux 등 네이티브 검증기가 통합되지 않은 플랫폼에서는 Go가 자체적으로 인증서 체인을 검증하지만 일반적인 폐기 확인은 없으며, Windows 네이티브 검증기조차 CRL이나 OCSP를 자동 요청하지 않습니다. Mozilla의 CRLite를 기반으로 하는 UPKI는 압축된 폐기 데이터를 로컬에 저장해 OCSP의 프라이버시 위험과 지연 시간을 피하면서 애플리케이션과 독립적으로 데이터를 갱신할 수 있게 합니다. Go는 UPKI의 Rust 코드를 직접 링크하지 않고 Ubuntu 26.10이나 NixOS의 시스템 서비스가 생성한 `index.bin`과 필터만 읽습니다.

API 측면에서는 `tls.Config`에 `UPKIRevocationConfig` 구조체를 추가하고 리프 인증서가 폐기된 것으로 확인되면 `ErrUPKIRevoked` 오류를 반환합니다. Go 1.28부터 TLS 클라이언트는 기본적으로 사용자 디렉터리 다음 시스템 디렉터리 순으로 캐시를 탐색하며, 매 검사마다 인덱스를 다시 열어 재시작 없이 업데이트를 반영합니다. 데이터가 없거나 SCT 타임스탬프가 누락되었거나 필터 적용 범위 밖인 경우에도 기본값은 연결을 허용하는 개방 정책이지만, `MissingData`, `MissingSCTs`, `NotCovered` 옵션으로 엄격하게 거부할 수 있습니다. 검사는 호스트 이름 검증 직후이자 `VerifyPeerCertificate` 이전에 실행되며, 구현은 이미 Go 1.28용으로 완료되었습니다.

## [GO-2026-6860 - Go Packages](https://pkg.go.dev/vuln/GO-2026-6860)

보안 취약점 보고서 GO-2026-6860(CVE-2026-78661)은 확장 표준 HTML 파서 패키지 `golang.org/x/net/html`에서 과도한 리소스 소모를 유발할 수 있는 심각한 성능 결함을 기록하고 있습니다. 근본 원인은 내부 함수 `addText`와 `fosterParent`에서 인접한 텍스트 노드를 병합하는 과정에 있습니다. 파서가 기존 텍스트 노드에 새 입력을 이어 붙여야 할 때 기존 코드는 `n.Data += text` 방식의 직접 문자열 연결을 사용했고, 이로 인해 토큰이 들어올 때마다 새 메모리를 재할당하고 누적된 문자열 전체를 복사했습니다.

무시되는 닫는 태그로 구분된 짧은 텍스트 조각이 대량으로 포함된 악의적인 HTML 문서(예: `a</x>` 반복)에서는 이러한 연속 문자열 연결이 메모리 할당과 바이트 복사의 복잡도를 제곱 수준인 O(n^2)까지 끌어올립니다. 공격자는 신뢰할 수 없는 HTML을 파싱하는 서비스를 느리게 만들거나 메모리를 고갈시킬 수 있습니다. 이 결함은 `v0.62.0` 이전의 모든 `golang.org/x/net/html` 버전에 영향을 미치며 `Parse`, `ParseFragment`, `ParseWithOptions`, `ParseFragmentWithOptions` 같은 공개 함수가 해당합니다. 수정 버전에서는 파싱 중 노드별 바이트 슬라이스에 병합 텍스트를 누적했다가 파싱이 끝날 때 한 번만 문자열로 변환해 반복 복사 비용을 완전히 제거했습니다.

## [proposal: net: Disable MPTCP by default · Issue #82717 · golang/go · GitHub](https://github.com/golang/go/issues/82717)

Go 저장소의 이 논의는 Anthropic이 Linux 커널 취약점 CVE-2026-98432 연구를 공개한 이후 `net` 패키지의 리스너에서 멀티패스 TCP(MPTCP) 기본 활성화를 꺼야 하는지에 대한 제안을 다룹니다. 해당 연구는 IPv4 TCP 처리의 해제 후 사용(use-after-free) 버그를 악용해 Go 1.24부터 기본 활성화된 MPTCP 리스너가 열린 서버에서 원격 코드 실행이 가능함을 보였습니다. 그러나 Go 팀은 근본 원인이 MPTCP 고유 문제가 아니라 IPv4 헤더 옵션이 포함된 TCP SYN 패킷 처리에 있으므로 가장 확실한 해결책은 패치된 Linux 커널로 업데이트하는 것이며, 임시 완화가 필요하면 `GODEBUG=multipathtcp=0`을 설정할 수 있다고 밝혔습니다.

이 사건을 계기로 다른 대부분의 언어와 nginx 같은 서버가 MPTCP를 기본 비활성화하는 상황에서 Go만 자동으로 켜는 것이 타당한지에 대한 더 근본적인 논쟁으로 이어졌습니다. 비활성화에 반대하는 측은 OS 커널 버그 때문에 표준 라이브러리가 후퇴해서는 안 되며, MPTCP가 매끄러운 네트워크 전환과 대역폭 결합을 제공하고 클라이언트가 일반 TCP만 쓸 때는 사실상 비용이 없다고 강조합니다. 반면 일각에서는 프로토콜 표면을 넓힐수록 새로운 보안 위험이 따르므로 새 프로토콜이 무조건 낫다는 가정 대신 실질적인 효용에 대한 설득력 있는 근거가 필요하다고 지적합니다.

## [Go concurrency distilled](https://antonz.org/go-concurrency-distilled/)

Anton Zhiyanov가 집필한 간결한 인터랙티브 미니 전자책은 직접 수정하고 실행할 수 있는 예제와 함께 Go 동시성 프로그래밍을 종합적으로 복습할 수 있는 자료입니다. 가벼운 goroutine과 `WaitGroup.Go` 메서드를 포함한 `sync.WaitGroup` 같은 기본 요소에서 시작해 버퍼링·비버퍼링·단방향 채널과 `select` 문까지 차근차근 다룹니다. 저자는 이 도구들을 데이터 처리 파이프라인으로 조합하는 방법, `context`로 취소 신호를 관리하는 법, 그리고 루프 안에서 새로 생성하지 않고 재설정해 메모리를 아끼는 `time.Timer`와 `time.Ticker` 활용법을 명확하게 설명합니다.

후반부에서는 공유 상태를 다룰 때 발생하는 문제와 안전한 보호 기법을 깊이 있게 살펴봅니다. `-race` 플래그로 탐지할 수 있는 데이터 레이스와 도구가 잡지 못하는 논리적 경쟁 조건(race condition)을 분명하게 구분한 뒤, `sync.Mutex`, `sync.RWMutex`, 세마포어, 조건 변수 `sync.Cond`, `sync.Once`, 객체 재사용 풀 `sync.Pool`, `sync/atomic` 원자 연산을 소개합니다. 또한 가상 시계를 활용하는 `synctest` 패키지를 통한 최신 동시성 테스트 기법, Go 스케줄러가 수만 개의 goroutine을 OS 스레드에 매핑하는 원리, 메트릭·`pprof` 프로파일링·`FlightRecorder`로 운영 환경 장애를 진단하는 방법도 정리합니다.

## [Go 1.28 HTTP/2 Parking: Measuring Memory Savings](https://abdolirad.me/articles/go-1-28-http2-parking-memory/)

이 글은 Go 1.28용으로 개발 중인 HTTP/2 parking 메커니즘의 메모리 절감 효과를 실측한 결과를 다룹니다. 기존에는 열려 있는 모든 HTTP/2 서버 연결이 활성 스트림이 없더라도 `serveLoop`를 실행하는 goroutine 하나를 대기 상태로 유지했습니다. 새 메커니즘에서는 `serveLoop`가 유휴 상태이고 안전 조건을 만족하면 해당 goroutine이 종료되어 스택을 반환하고, 새 작업이 도착할 때 새 goroutine이 이어받습니다. 정확한 효과를 측정하기 위해 저자는 동일한 Go 1.28 바이너리에서 임시 플래그 `GODEBUG=http2serveparking=0`을 켜고 끄며 테스트했고, Go 1.27.2와 함께 유휴 연결 0개, 1,000개, 5,000개 구간을 비교했습니다.

Linux 환경에서 세 차례 반복 측정한 결과 5,000개의 유휴 연결에서 가장 큰 차이가 나타났습니다. parking을 활성화하자 프로세스 물리 메모리 RSS가 218~224 MiB에서 129~133 MiB로 줄어 84.7~92.6 MiB(약 38.9%~41.4%)를 절약했습니다. goroutine 수는 정확히 5,000개 감소했고 스택 메모리 `StackInuse`도 99 MiB에서 21 MiB로 약 78 MiB 줄었으며, 1,000개 연결에서도 RSS가 15.7~16.6 MiB 감소했습니다. 반면 `HeapAlloc`은 실행마다 일관되지 않게 변동해 단일 지표에만 의존해서는 안 됨을 상기시켜 줍니다. 저자는 개발 버전과 유휴 연결 기준의 결과라는 한계를 짚으면서도, 장시간 유지되는 HTTP/2 연결이 많은 서비스라면 실제 부하에서 검증해 볼 가치가 충분하다고 평가합니다.

## [Partial updates with field masks](https://rednafi.com/go/patch-field-mask/)

Go로 REST API를 개발할 때 부분 업데이트 `PATCH` 요청에서는 생략된 필드(기존 값 유지), `null` 필드(기존 데이터 삭제), 새 값(덮어쓰기)을 어떻게 구분할지가 자주 문제로 떠오릅니다. Go 구조체에서 `*string` 같은 포인터만 사용하면 `nil`이 클라이언트가 키를 아예 보내지 않은 것인지 명시적으로 `null`을 보낸 것인지 모호해집니다. 복잡한 3상태 JSON 디코딩 래퍼 타입을 만드는 대신, 이 글은 Google API 설계 가이드와 Protobuf `FieldMask`를 따라 데이터 값과 업데이트 의도를 필드 마스크로 완전히 분리할 것을 제안합니다.

이 방식에서는 클라이언트가 변경하려는 필드 목록을 `?update_mask=name,address` 같은 쿼리 파라미터로 전달하고 요청 본문에는 해당 값만 담습니다. `address`가 마스크에 있고 본문에 새 문자열이 있으면 주소를 갱신하고, 마스크에 있으면서 본문이 `null`이거나 비어 있으면 빈 문자열로 디코딩되어 주소가 삭제되며, 마스크에 없는 필드는 본문에 무엇이 들어 있든 서버가 무시합니다. 덕분에 `User` 구조체는 포인터 없이 일반 문자열 필드만 쓰면 되고, 핸들러는 마스크 경로를 순회하며 알 수 없는 필드에 400을 반환하는 단순한 루프로 정리되며 `address.city` 같은 점 표기법으로 중첩 필드에도 손쉽게 확장할 수 있습니다.

## [Go 1.27 Turned 100 Connections Into 1](https://lleg.dev/posts/go-127-http1-connection-reuse-256kb/)

Go 1.27부터 `net/http`는 프로그램이 응답 본문을 끝까지 읽지 않고 `resp.Body.Close()`를 호출해도 HTTP/1 연결을 자동으로 재사용합니다. 이전에는 상태 코드만 읽거나 `json.NewDecoder`가 마지막 바이트 앞에서 멈추면 파이프에 남은 데이터 때문에 Go가 기존 연결을 버리고 새 TCP 연결을 맺어야 했습니다. Go 1.27은 닫기 이후 백그라운드에서 미읽음 본문을 조용히 비우는 방식으로 이를 해결하되, `Content-Length` 기준 최대 256 KB와 최대 50밀리초 대기라는 고정 한도를 둡니다. 저자는 매 핸드셰이크마다 20밀리초 지연을 모사한 순차 GET 요청 100회로 Go 1.26.2와 1.27.0을 비교해 이 메커니즘의 실제 경계를 확인했습니다.

1 KB나 64 KB 응답에서는 새 TCP 연결 수가 100개에서 1개로 급감했고 전체 실행 시간도 2.2초 이상에서 29밀리초로 줄었습니다. 하지만 256 KB 경계에 가까워지면 백그라운드 비우기가 끝나기 전에 다음 요청이 시작되는 경쟁이 발생해 연결 수가 11~26개로 늘어나며, 256 KB를 넘거나 서버가 중간에 50밀리초 넘게 멈추거나 `Connection: close`를 보내면 연결 수는 다시 100개로 돌아갑니다. 대신 클라이언트는 버릴 예정인 본문도 최대 256 KB까지 내려받는 대역폭 비용(64 KB 응답에서 4 KB 대신 63.5 KB 수신)을 치르므로, 큰 리소스에는 여전히 `HEAD` 요청이나 제어된 수동 비우기가 필요합니다.

## [Resource-focused static analysis for Go](https://gohawk.dev/)

gohawk은 컴파일 시점에 리소스 관리, 동시성, 오류 처리 버그를 탐지하는 데 집중한 Go용 산업급 정적 분석 도구입니다. 일반적인 코드 스타일 검사 대신 운영 환경에서 시스템 정지나 리소스 누수를 일으키기 쉬운 미묘한 결함을 겨냥합니다. gohawk의 효과는 Docker, Kubernetes, Caddy 같은 대형 오픈소스 프로젝트에서 실제 버그를 찾아 수정한 사례로 입증되었습니다. 대표적인 `lockorder` 분석기는 서로 다른 두 함수 간에 모순되는 mutex 잠금 순서를 감지해 데드락 위험을 사전에 차단합니다.

개발 워크플로 통합 측면에서 gohawk은 `go vet`, Staticcheck, go-critic 같은 기존 도구를 대체하기보다 보완하도록 설계되었습니다. 가볍고 도입하기 쉽다는 점도 강점으로, 독립 실행 도구로 쓰거나 `go vet`의 분석기로 바로 붙일 수 있으며 모든 검사 규칙을 명령줄 플래그로 켜고 끌 수 있어 별도의 설정 파일을 유지할 필요가 없습니다. 문제를 발견하면 위반한 정확한 코드 범위를 짚어 주고 파일 누수를 유발하는 반환 분기 같은 구체적 근거와 수정 방향까지 담은 풍부한 진단 메시지를 제공합니다.

## [TinyGo 0.44 - Smaller, Faster, Better](https://tinygo.org/blog/2026/tinygo-0.44-smaller-faster-better/)

TinyGo 0.44가 0.43 출시 불과 몇 주 만에 공개되며 더 작은 바이너리, 더 빠른 실행 속도, 마이크로컨트롤러와 WebAssembly 전반의 더 높은 안정성이라는 세 가지 목표를 내세웠습니다. 메모리 절감을 위해 `interp` 패키지는 맵 조회, `memset`, 인터페이스 해싱, 지연 초기화 등 더 많은 초기화 단계를 컴파일 시점에 미리 처리하고, `os` 패키지는 쓰지 않는 임시 파일 준비 과정을 생략합니다. 컴파일러도 불필요한 슬라이스 범위 검사를 제거하고 문자열 비교 시 바이트 슬라이스 복사를 줄였으며, RP2040과 RP2350의 PLL 계산을 시작 단계에서 빼냈습니다. 멀티코어 지원은 goroutine 코어 친화성을 추가하고 스케줄러 락 기아 문제를 수정했으며 ESP32-S3의 듀얼 Xtensa LX7 코어까지 확장되었습니다.

새 버전은 Arduino Uno R4(최초의 Renesas 프로세서 지원), NUCLEO-F401RE, M5Stack StampFly 등 여러 보드를 추가로 지원합니다. WebAssembly에서는 가비지 컬렉터가 Asyncify 스택의 활성 영역만 스캔해 goroutine이 많은 프로그램의 속도를 높였고, Linux 빌드도 `wasm-opt`에 `mimalloc`을 링크해 빨라졌습니다. 관련 생태계도 크게 업데이트되어 `drivers` 0.37은 힙 할당을 피한 주변장치 10종을 추가했고, `espradio`는 클래식 ESP32 Bluetooth 지원, ESP32-S3 코어 0에서의 무선 분리 실행 및 `lneto` 네트워크 스택 전환을 도입했으며, `bluetooth` 0.17은 Web Bluetooth API를 통해 WebAssembly에서 Bluetooth를 사용할 수 있게 하고 리팩터링으로 테스트 커버리지를 87%까지 끌어올렸습니다.

### Bonus

**이미지:**
![AI Terms You Need to Know](https://substackcdn.com/image/fetch/$s_!4n-C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcfe11eb9-4763-408f-8292-93c70f52c133_2528x3376.jpeg)
![GPT-2 to GPT-6: What Actually Changed](https://substackcdn.com/image/fetch/$s_!UAL4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F34853732-822d-46a0-9158-36c451d6aadd_2484x3002.png)
![Al Topics to Learn before Taking Al/ML Interviews](https://substackcdn.com/image/fetch/$s_!-Zr7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb904abe3-0129-461d-9aa9-879fca0134eb_2360x2960.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
