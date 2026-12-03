---
title: "Newsletter #73"
date: 2025-12-20
tags: ["AI-Assisted", "Newsletter", "Go", "Databases", "Performance", "Caching", "System Design"]
categories: ["Newsletter"]
---

*~~최근에야 [OpenRouter에서 Claude Code 연동을 지원한다는 사실](https://openrouter.ai/docs/guides/guides/claude-code-integration)을 알게 돼서 오늘 써 봤어요. 이 글은 [Claude Code](https://claude.com/product/claude-code) + [Open Router](https://openrouter.ai/) + [Z.AI: GLM 4.5 Air (free)](https://openrouter.ai/z-ai/glm-4.5-air:free)로 작성했습니다.~~ Newsletter #73을 즐겨 주세요.*

## [System Design Deep Dive: Time Series Databases (TSDBs) Explained](https://designgurus.substack.com/p/system-design-deep-dive-time-series)

시계열 데이터베이스(TSDB)는 IoT 센서 측정값, 애플리케이션 로그, 서버 모니터링 지표처럼 시간순으로 계속 들어오는 데이터를 위해 특별히 설계됐습니다. 측정값마다 타임스탬프를 함께 저장해 변화를 추적하고 추세를 파악하기 쉽습니다. 글은 세 가지 핵심 특징을 꼽습니다. 먼저 델타 인코딩과 런 렝스 인코딩(run-length encoding)으로 반복 패턴을 활용해 데이터를 효율적으로 압축합니다. 다음으로 보존 정책에 따라 오래된 데이터를 삭제하거나 아카이브하고, 다운샘플링으로 오래된 데이터를 시간당 평균처럼 더 넓은 시간 구간으로 집계해 데이터 수명 주기를 자동으로 관리합니다. 마지막으로 시간을 기본 인덱스로 쓰기 때문에 시간 범위 조회가 매우 빠르며, 많은 시스템에서 압축된 데이터를 그대로 조회할 수 있습니다.

관계형 데이터베이스와 비교하면 TSDB는 열 지향 저장 구조, 추가 전용 쓰기, 시간 기반 파티셔닝 덕분에 고빈도 쓰기와 “90일간의 분당 평균값” 같은 장기간 집계에 강합니다. 반면 테이블을 자주 조인하거나 개별 레코드를 자주 업데이트하는 애플리케이션에는 여전히 관계형 데이터베이스가 더 적합합니다. 시스템 설계 면접을 준비할 때도 도움이 되는 내용입니다.

## [How Memory Maps (mmap) Deliver 25x Faster File Access in Go](https://info.varnish-software.com/blog/how-memory-maps-mmap-deliver-25x-faster-file-access-in-go)

시스템 호출에는 커널로 전환하는 비용이 들어 작은 작업을 여러 번 반복할 때 부담이 커집니다. Varnish Software의 Per Buer는 파일을 가상 메모리의 일부로 매핑한 뒤 pread()로 위치를 찾아 읽는 대신 포인터로 직접 접근하는 메모리 매핑(mmap)을 소개합니다. 저자의 Go 라이브러리를 측정한 결과, 무작위 조회는 416.4 ns/op에서 3.3 ns/op로, 순차 탐색은 333.3 ns/op에서 1.3 ns/op로 줄었습니다. 포인터를 직접 사용하면 메모리 부담과 지연 시간도 줄어듭니다.

mmap의 약점은 쓰기입니다. 물리 메모리에 없는 페이지에 쓰면 CPU에서 페이지 폴트가 발생합니다. 운영체제가 새 페이지를 할당하고 파일 내용을 읽어 들인 뒤에야 애플리케이션이 덮어쓸 수 있으므로, 성능은 페이지가 이미 캐시에 있는지에 전적으로 달려 있습니다. pwrite의 성능은 훨씬 예측하기 쉽습니다. 이 때문에 이후 Varnish Cache에 malloc 백엔드와 io_uring을 사용하는 Massive Storage Engine이 추가됐습니다. 저자는 실제로 HTTP로 동작하는 파일 시스템을 만들면서 CDB를 읽는 부분을 mmap으로 바꿨고, 이 경우 조회 속도가 25배 빨라졌습니다.

## [Bloom filters](https://eli.thegreenplace.net/2025/bloom-filters)

Bloom filter는 Burton Bloom이 1970년에 제안한 확률적 자료 구조로, 시간과 메모리를 거의 들이지 않고 원소가 집합에 속하는지 빠르게 검사합니다. 확률적 캐시처럼 동작해 “없다”는 결과가 나오면 원소가 집합에 없다는 것이 100% 확실하지만, “있다”는 결과에는 낮은 확률로 위양성이 포함됩니다. 따라서 디스크의 파일을 읽기 전에 키가 있는지 확인하는 등 대부분의 조회 결과가 부정일 때 특히 효과적입니다. 구조는 m비트 배열과 k개의 해시 함수로 이루어집니다. 삽입할 때는 원소를 k개 함수로 해시해 해당 비트를 1로 설정하고, 조회할 때는 비트가 하나라도 0이면 즉시 원소가 없다고 판단합니다.

Eli Bendersky는 단계별 예제와 두 해시값으로 k개의 해시 함수를 만드는 이중 해싱 기반의 Go 구현을 보여주고, 최적의 매개변수를 고르는 공식 m/n ≈ -ln(ε)/ln²(2)와 k = (m/n)·ln(2)를 제시합니다. 원소가 10억 개이고 위양성률이 1%라면 약 96억 비트(약 1.2GB)와 해시 함수 7개가 필요합니다. 조회에는 비트 검사 k번만 필요하므로 삽입된 원소 수나 데이터의 특성에 관계없이 비용이 거의 일정합니다.

## [What the heck is AEAD again?](https://ochagavia.nl/blog/what-the-heck-is-aead-again/)

AEAD(Authenticated Encryption with Associated Data, 연관 데이터를 포함한 인증 암호화)는 오늘날의 암호화 표준입니다. TLS 1.3은 모든 암호화 알고리즘을 AEAD로 모델링하고, HTTP/3의 기반인 QUIC은 AEAD를 필수로 사용하며, Google의 Tink 라이브러리도 데이터 암호화에는 AEAD만 지원합니다. 저자는 용어의 각 부분을 설명합니다. “인증”은 암호화 후 암호문이 변조되지 않았음을 확인하는 것입니다. 예전에는 개발자가 암호화와 HMAC 생성 단계를 직접 결합해야 해 Apple iMessage 취약점과 같은 실수가 생기기 쉬웠습니다. libsodium 같은 라이브러리는 두 단계를 하나의 API로 묶어 잘못 사용하기 어렵게 만들었습니다.

“연관 데이터”는 암호화하지 않지만 변조로부터 보호해야 하는 데이터입니다. 예를 들어 채팅 앱의 서버는 메시지를 라우팅하려면 `conversation_id`를 읽어야 합니다. 중간에 있는 공격자가 이 ID를 같은 두 사람의 다른 대화로 바꾸고 수신 측이 이를 인증하지 않으면, 메시지는 여전히 복호화되지만 잘못된 대화에서 처리됩니다. AEAD API는 암호문과 연관 데이터를 함께 인증하도록 합니다. AES256-GCM이나 ChaCha20-Poly1305처럼 표준화된 AEAD 알고리즘은 여러 라이브러리와 언어에서 사용할 수 있습니다. 저자는 시스템에 특별한 요구 사항이 없는 한 Tink의 권장 사항을 따르라고 조언합니다.

## [Ceilometer: Uber's Adaptive Benchmarking Framework](https://www.uber.com/in/en/blog/ceilometer-ubers-adaptive-benchmarking-framework/)

Uber는 새로운 서버 유형, 운영체제 커널 업그레이드, 구성 변경을 프로덕션에 반영하기 전에 모두 철저히 검증합니다. 기존에는 팀마다 수작업으로 따로 진행했고 결과도 여러 스프레드시트에 흩어져 있었습니다. 이를 해결하기 위해 나온 Ceilometer는 적응형 성능 측정 플랫폼입니다. 표준화된 테스트 구성으로 공정하게 비교할 수 있고, 하드웨어 공급업체가 직접 실행하도록 테스트를 컨테이너로 패키징하며, 맥락을 충분히 담은 보고서를 제공합니다. 아키텍처는 전용 클러스터에서의 분산 테스트 오케스트레이션, 결과를 수집하고 정규화하는 서비스, 블롭 저장소, 중앙 데이터 저장소, 분석 서비스로 구성됩니다. 합성(synthetic) 테스트, Odin 플랫폼을 통한 상태 저장형 데이터베이스 테스트, Ballast를 통한 무상태 서비스 테스트를 지원합니다.

주요 용도는 두 가지입니다. 첫째는 공급업체가 아직 개발 중인 단계부터 Uber 환경에서 실행하기까지 새 서버 유형을 검증하는 일(shape qualification)입니다. 둘째는 서비스 담당자와 함께 인프라 변경을 검증해 성능 저하를 격리하고 재현하며 해결하는 일입니다. 최근에는 클라우드 공급업체가 시행하는 “touchless” 업그레이드 검증에도 Ceilometer를 사용했습니다. 앞으로는 AI/ML 통합을 심화하고, 지원 생태계를 넓히며, 이상 탐지를 고도화하고 구성 요소별 사용률 지표를 추가할 계획입니다.

## [Useful patterns for building HTML tools](https://simonwillison.net/2025/Dec/10/html-tools/)

Simon Willison은 HTML, JavaScript, CSS를 파일 하나에 담은 작은 애플리케이션을 “HTML 도구”라고 부릅니다. 지난 2년 동안 이런 도구를 150개 넘게 만들었으며 대부분을 LLM이 작성했습니다. 글은 이 경험에서 얻은 패턴을 정리합니다. 도구마다 파일 하나만 유지하고 React나 빌드 단계 없이 의존 라이브러리를 CDN에서 가져옵니다. Artifacts나 Canvas로 빠르게 프로토타입을 만들고 프로젝트가 복잡해지면 코딩 에이전트로 전환합니다. 제약이 많은 샌드박스에서 실행되는 LLM 플랫폼에 도구를 두는 대신 다른 곳에 직접 호스팅합니다.

기술적으로는 복사와 붙여넣기를 데이터 입출력에 활용하고, 공유하기 쉽도록 상태를 URL에 저장하며, 비밀 키나 용량이 큰 상태는 localStorage에 저장하라고 권합니다. 브라우저에서 LLM을 직접 호출하는 경우까지 포함해 CORS를 지원하는 API를 모아 두고, 로컬 파일을 열거나 다운로드용 파일을 만들 수 있게 합니다. Pyodide와 WebAssembly를 활용하면 브라우저에서 직접 Python이나 무거운 라이브러리를 실행할 수도 있습니다. 브라우저의 기능을 탐색할 디버깅 도구를 만들고, 오래된 도구를 재구성해 새 도구의 바탕으로 삼으며, 프롬프트와 대화 기록을 보관하라고 권합니다. 마지막으로 GitHub Pages에 호스팅하는 등 각자 도구 모음을 만들어 보라고 제안합니다.

## [Memory Allocation in Go](https://nghiant3223.github.io/2025/06/03/memory_allocation_in_go.html)

이 글은 애플리케이션 성능 최적화에 중요한 Go 런타임의 메모리 할당 방식을 깊이 분석합니다. Go는 힙을 세 계층으로 관리합니다. mheap은 전체 메모리를 페이지와 span 단위로 관리합니다. mcentral은 크기 클래스별로 span을 분배합니다. mcache는 각 프로세서 P의 전용 캐시로, 락 없이 빠르게 할당할 수 있게 합니다. 객체는 세 종류로 나뉩니다. tiny는 16바이트 미만이며 포인터가 없는 객체로 전용 할당기가 16바이트 블록에 모읍니다. small은 16~32760바이트로 크기 클래스 68개에 해당하는 span을 통해 관리되고, large는 32760바이트를 초과해 mheap에서 직접 할당됩니다.

고루틴 스택은 2KB에서 시작해 필요할 때마다 연속 스택(contiguous stack) 방식으로 두 배 늘어납니다. 이전 버전의 분할 스택에서 발생하던 성능 문제를 피하는 방식입니다. 컴파일러의 이스케이프 분석(escape analysis)은 메모리 안전을 보장하기 위해 변수를 스택에 둘지 힙에 둘지 결정합니다. 글 끝의 세 사례는 슬라이스의 기반 배열 재사용, 여러 변수를 하나의 struct로 묶기, sync.Pool을 통한 객체 재사용으로 할당 횟수를 줄이는 방법을 보여줍니다. 이를 이해하면 Go 개발자가 효율적인 코드를 작성하고 메모리 관리와 관련된 성능 문제를 피하는 데 도움이 됩니다.

## [System Design Masterclass: Building a Global CDN and Edge Caching Strategy](https://designgurus.substack.com/p/system-design-masterclass-building)

이 글은 콘텐츠를 사용자 가까이 둔다는 원칙에 따라 글로벌 콘텐츠 전송 네트워크(CDN)와 에지 캐싱(edge caching) 전략을 단계별로 설계하는 방법을 설명합니다. 먼저 사용자가 어디에 있는지 파악하고 콘텐츠를 정적 콘텐츠(이미지, CSS/JS 파일, 동영상)와 동적 콘텐츠(API 응답, 개인화 페이지)로 분류합니다. 주 사용자층 가까이에 접속 거점(PoP)을 둔 CDN 제공업체를 선택하고, 애니캐스트나 DNS 최적화로 효율적으로 라우팅합니다. 규모가 매우 큰 서비스는 여러 CDN을 사용해 이중화를 강화할 수 있습니다. 다음으로 캐싱 규칙을 정합니다. 정적 리소스에는 며칠이나 몇 주에 걸친 긴 TTL을 설정합니다. 동적 콘텐츠는 짧은 TTL이나 몇 초간의 마이크로 캐싱으로 신중하게 처리하고, 적절한 캐시 키를 설계합니다.

사용자가 오래된 콘텐츠를 계속 보지 않게 하려면 TTL에 따른 자동 만료, API를 통한 수동 제거, 파일명에 버전 넣기라는 세 가지 캐시 무효화 방법을 함께 사용해야 합니다. 마지막으로 캐시 적중률(cache hit ratio)을 계속 추적하고 여러 지역에서 성능을 측정하며 장애 시나리오를 테스트합니다. CDN의 DDoS 방어와 SSL 오프로딩 기능도 활용합니다. 저자는 CDN을 세계 곳곳에 분관을 둔 도서관에 비유합니다. 독자는 중앙 도서관까지 갈 필요 없이 가장 가까운 분관에서 책을 빌릴 수 있습니다.

## [Protect Your API: A Developer's Guide to Rate Limiting and Throttling](https://designgurus.substack.com/p/system-design-blueprint-designing)

모든 시스템의 자원은 한정되어 있어 갑작스러운 트래픽 급증, 비밀번호를 추측하는 봇, 심지어 프런트엔드 코드의 버그도 서버에 과부하를 일으킬 수 있습니다. 속도 제한(rate limiting)은 고속도로의 제한 속도 표지판처럼 사용자가 정해진 시간에 특정 행동을 할 수 있는 횟수에 상한을 두는 방식입니다. 비정상적으로 많은 요청을 보내는 IP 주소를 감지해 DDoS 공격을 완화하고(모든 유형을 막을 수는 없습니다), 한 “시끄러운 이웃” 때문에 모두의 애플리케이션이 느려지지 않도록 자원을 공평하게 배분합니다. 로그인에 몇 차례 실패하면 차단함으로써 비밀번호 무차별 대입(brute force) 공격도 막습니다.

보통 애플리케이션 계층이나 미들웨어에 이 기능을 둡니다. 요청을 IP 주소, 사용자 ID, API 키 등으로 식별하고 최근 호출 횟수를 허용 한도와 비교합니다. 한도를 넘은 요청은 HTTP 429 Too Many Requests로 거절합니다. 글은 대표 알고리즘 네 가지를 소개합니다. Token Bucket은 일시적인 트래픽 급증을 허용하며 Amazon과 Stripe에서 사용합니다. Leaky Bucket은 요청을 일정한 속도로 처리해 데이터베이스 쓰기에 적합합니다. 나머지 두 가지는 Fixed Window와 Sliding Window입니다. 이어 시스템 설계 면접에서 자주 묻는 주제인 Redis를 이용한 분산 속도 제한 구현을 다룹니다.

## [ACID vs BASE: The System Design Interview](https://designgurus.substack.com/p/acid-vs-base-the-system-design-interview)

모든 대규모 시스템은 속도와 신뢰성의 균형을 맞춰야 합니다. 데이터베이스를 설계할 때는 ACID와 BASE라는 두 철학 가운데 하나를 선택해야 합니다. ACID는 MySQL이나 PostgreSQL 같은 관계형 데이터베이스를 대표하는 표준으로, “까다로운 완벽주의자”에 비유됩니다. 원자성(Atomicity)은 트랜잭션 전체가 완료되거나 로그를 통해 롤백되도록 보장합니다. 일관성(Consistency)은 데이터가 스키마의 제약을 따르도록 합니다. 격리성(Isolation)은 락을 사용해 두 사람이 마지막 티켓을 동시에 살 수 없게 합니다. 지속성(Durability)은 장애 뒤에도 데이터가 사라지지 않도록 선행 기록 로그(write-ahead log)에 기록합니다. ACID의 약점은 데이터가 수백 대의 서버에 퍼져 있으면 수평 확장이 매우 어렵다는 점입니다.

BASE는 빅데이터 시대에 등장했으며 Cassandra, DynamoDB, MongoDB 같은 NoSQL 데이터베이스에서 흔히 볼 수 있습니다. 시스템은 항상 응답하고(Basically Available), 복제본을 동기화하는 동안 상태가 저절로 바뀔 수 있으며(Soft State), 데이터는 최종적으로 일관성을 갖습니다(Eventual Consistency). Instagram에 올린 사진을 친구들이 몇 초 뒤에야 보게 되는 경우와 같습니다. ACID는 금융, 재고 관리, 의료 기록 시스템에 적합하고 BASE는 소셜 네트워크, 실시간 분석, 콘텐츠 배포에 적합합니다. 요약하면 ACID는 비관적으로 모든 것을 잠그고 BASE는 낙관적으로 빠르게 처리합니다. 선택을 가르는 질문은 “데이터가 2초간 틀리면 누군가 돈을 잃나요?”입니다.

## [Hash tables in Go and advantage of self-hosted compilers](https://rushter.com/blog/go-and-hashmaps/)

Go에는 내장 set 타입이 없어 개발자들은 보통 map으로 중복 없는 값을 저장합니다. 흔히 쓰는 요령은 `map[int]bool` 대신 `map[int]struct{}`를 쓰는 것입니다. 빈 struct는 크기가 0바이트라 값에 메모리를 쓰지 않을 것으로 기대되기 때문입니다. 하지만 저자가 프로덕션에 적용했을 때 메모리 사용량은 달라지지 않았습니다. Google과 LLM 둘 다(웹 검색을 켠 경우에도) Go 1.24에서 이 요령이 여전히 통한다고 답한 것과 달랐습니다.

Go 컴파일러는 Go 자체로 작성된 셀프 호스팅 컴파일러이므로 저자는 런타임 소스 코드를 쉽게 읽고 원인을 찾아냈습니다. Go 1.24부터 map은 키와 값을 하나의 슬롯 struct에 함께 저장하는 Swiss Tables 구현으로 바뀌었습니다. struct의 마지막 필드가 0바이트면, 포인터가 메모리 영역 바깥을 가리키지 않도록 컴파일러가 그 필드에 1바이트를 할당합니다. 이어 int 키를 8바이트 배수에 정렬하기 위해 패딩 7바이트를 더합니다. bool도 1바이트여서 두 방식의 메모리 사용량은 같습니다. Go 1.24 이전에는 키와 값을 별도 배열에 저장해 `struct{}`를 쓰면 컴파일러가 값 배열을 통째로 생략할 수 있었습니다. 예전 요령은 이제 효과가 없고 코드만 읽기 어렵게 만듭니다. LLM의 말을 모두 믿어서도 안 됩니다.

## [Gist of Go: Concurrency](https://antonz.org/go-concurrency/)

Anton Zhiyanov의 대화형 책 Gist of Go: Concurrency는 실습으로 Go의 동시성 프로그래밍을 기초부터 가르칩니다. 고루틴, 채널, select만 소개하고 독자에게 맡기거나 설명 없이 동시성 패턴만 나열하는 많은 자료와 달리 이 도구를 이해하고 올바르게 적용하는 데 집중합니다. 각 실습은 코드 한 페이지 정도면 풀 만큼 짧으면서도 실제 상황에 가깝습니다. 브라우저에서 바로 실행할 수 있고, 자동 테스트가 즉시 피드백을 주며, 해설이 붙은 참고 풀이도 있습니다. 대상 독자는 인터페이스와 오류 처리까지 Go의 기본을 익힌 개발자이며, 고루틴이나 채널을 미리 알 필요는 없습니다.

고루틴, 채널, 파이프라인, 시간과 context부터 wait group, 데이터 레이스, 경쟁 상태, 세마포어, 신호 전달, 원자적 연산을 거쳐 테스트와 내부 동작까지 다룹니다. 대화형 예제 500개 이상, 해답이 있는 자가 점검 문제 50개, 448쪽 PDF를 제공하며 모든 콘텐츠는 AI로 생성하지 않고 직접 작성했습니다. 저자가 2022년에 개설한 Go 동시성 강좌를 바탕으로 만들었고, 지금까지 수강생 250명이 과정을 수료했으며 평균 평점은 별 5개입니다. 온라인으로 읽거나 책을 구매해 전체 실습을 이용할 수 있습니다.

## [The State of AI Coding 2025 | Greptile](https://www.greptile.com/state-of-ai-coding)

Greptile은 자체 도구로 리뷰한 풀 리퀘스트의 내부 데이터와 PyPI 및 npm의 공개 패키지 다운로드 통계를 바탕으로 2025년 AI 활용 소프트웨어 개발 동향을 다룬 산업 전반의 보고서를 발표했습니다. 엔지니어링 팀의 작업 속도를 보면 2025년 3월부터 11월까지 PR 크기 중앙값은 변경 57줄에서 76줄로 33% 증가했습니다. 개발자당 코드 줄 수는 4,450줄에서 7,839줄로 76% 늘었으며, 6~15명으로 구성된 중간 규모 팀에서는 89% 증가했습니다. 도구 도입을 보면 mem0가 AI 메모리 패키지 시장의 59%를 차지했습니다. 벡터 데이터베이스 시장에는 뚜렷한 승자가 없으며 Weaviate가 25%로 선두입니다. CLAUDE.md는 67%로 가장 흔한 AI 규칙 파일 형식이고, Anthropic SDK의 월 다운로드 수는 8배 늘어 4,300만 회, LiteLLM은 4배 늘어 4,100만 회에 이르렀습니다.

모델 동향에서는 OpenAI SDK가 다운로드 1억 3,000만 회로 여전히 선두였지만, OpenAI SDK와 Anthropic SDK의 다운로드 비율은 2024년 1월 47:1에서 2025년 11월 4.2:1로 좁혀졌습니다. 성능 비교에서는 GPT-5.1, GPT-5-Codex, Claude Sonnet 4.5, Claude Opus 4.5, Gemini 3 Pro를 코딩 에이전트의 백엔드로 사용해 측정했습니다. Anthropic의 두 모델은 첫 토큰을 가장 빠르게 반환했고(p50에서 2.5초 미만), OpenAI의 두 모델은 처리량이 가장 높았으며, Gemini 3 Pro는 두 기준 모두 가장 느렸습니다. 보고서는 기반 모델과 애플리케이션에 관한 최근 연구를 정리하며 마무리됩니다.

## Bonus

### 이미지

![A Guide to Retry Pattern in Distributed Systems](https://substackcdn.com/image/fetch/$s_!VQTW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fee73de9e-d2ee-407a-ac6e-93679bdd887d_2250x2624.png)


**평가:** *URL 처리 속도가 너무 느려서 예전보다 URL 하나를 처리하는 데 시간이 훨씬 많이 걸렸어요. 요약이 짧을 때도 있고 길 때도 있고, 가끔 중국어 글자까지 섞여 나왔어요(Z.AI 모델 때문인 것 같아요).*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
