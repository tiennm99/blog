---
title: "Newsletter #81"
date: 2026-02-18
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Performance", "AI Agents", "Code Quality"]
categories: ["Newsletter"]
---

*Newsletter #81을 즐겨 주세요.*

## [Java Interview Question - Why you should not use static initializers?](https://javabulletin.substack.com/p/java-interview-question-why-you-should)

이 글은 복잡한 정적 데이터를 준비할 때 편리해 보이는 Java의 정적 초기화 블록(`static { ... }`)을 피해야 하는 이유를 설명합니다. 가장 큰 문제는 JVM이 클래스를 초기화할 때 이 블록이 실행된다는 점입니다. 객체를 처음 생성하거나 정적 메서드를 호출하거나 상수가 아닌 정적 필드를 사용할 때 초기화가 일어납니다. 이 블록이 예외를 던지면 JVM에서 `ExceptionInInitializerError`가 발생하고 이후에도 해당 클래스를 사용할 때마다 실패합니다. 이 클래스에 의존하는 클래스까지 연쇄적으로 실패해 디버깅이 매우 어렵습니다. 게다가 프로그래머가 제어하기 어려운 시점에 블록이 암묵적으로 실행되어 놓치기 쉬운 부작용을 일으킵니다. 여러 클래스의 정적 블록이 서로 의존하면 초기화 순서가 애플리케이션의 논리적 흐름이 아니라 클래스 사용 순서에 따라 달라져 발견하기 어려운 오류가 생깁니다.

대신 저자는 지연 초기화(lazy initialization)나 생성자를 통해 실제로 필요할 때만 초기화하라고 권합니다. 그러면 예외를 적절하게 처리할 수 있고, 아직 사용하지 않은 클래스 하나 때문에 애플리케이션이 시작부터 중단되는 일을 막을 수 있습니다. 테스트도 쉬워지고 코드도 명확해져 유지보수하기 좋습니다.

## [How to Write High-Performance Code](https://blog.bytebytego.com/p/how-to-write-high-performance-code)

ByteByteGo는 깊은 전문 지식 없이도 고성능 코드를 작성하는 데 필요한 기본 원칙을 소개합니다. 핵심은 성능이 실제로 중요한 부분을 알아보는 감각을 기르는 것으로, 그런 부분은 보통 전체 코드의 약 3%에 불과합니다. 첫 번째 기술은 작성 전에 비용을 가늠하는 것입니다. CPU 캐시 접근은 나노초 단위이고, RAM은 약 100배, SSD 읽기는 40,000배 느리며, 네트워크 호출은 그보다 더 느립니다. 레코드 100만 개를 처리할 때 데이터베이스를 한 번 호출하는 데 50밀리초가 걸린다면 약 14시간이 듭니다. 한 번에 1,000개씩 묶으면 약 50초로 줄어듭니다. 가장 중요한 원칙은 먼저 측정하고 나중에 최적화하는 것입니다. 병목에 대한 직관은 자주 빗나가므로 실제 워크로드로 프로파일러를 사용하세요.

알고리즘을 개선하면 가장 큰 속도 향상인 10~100배를 얻을 수 있습니다. 각각 원소가 1,000개인 두 목록에서 공통 원소를 중첩 루프로 찾으면 비교가 100만 번 필요합니다(O(N²)). 한 목록을 해시 테이블로 바꾸면 테이블을 만들고 약 1,000번 조회하면 됩니다(O(N)). 메모리 배치도 그만큼 중요합니다. 함께 사용하는 데이터는 가까이 배치해야 합니다. 그래서 캐시 라인을 잘 활용하는 배열이 연결 리스트보다 대체로 빠릅니다. 마지막으로 메모리 할당 횟수를 줄이고, 컨테이너의 용량을 미리 확보하고, 객체를 재사용하고, 흔한 경우를 위한 빠른 처리 경로를 만들고, 불필요한 계산을 아예 피하라고 제안합니다.

## [Introducing Moltworker: a self-hosted personal AI agent, minus the minis](https://blog.cloudflare.com/moltworker-self-hosted-ai-agent/)

Cloudflare는 Mac mini를 따로 살 필요 없이 Cloudflare 인프라에서 오픈 소스 개인 AI 비서 Moltbot을 실행하는 방식인 Moltworker를 소개합니다. Moltbot은 2026년 1월에 OpenClaw로 이름을 바꿨습니다. 시스템에서 중간 Worker가 API 요청을 라우팅하고 프록시하며, 별도로 조정한 스크립트와 함께 Cloudflare Access의 보호를 받습니다. 그 아래에서는 Sandbox SDK가 Moltbot의 기존 런타임을 실행할 격리된 컨테이너와 명령 실행 및 수명 주기 관리를 위한 간단한 API를 제공합니다. Browser Rendering은 가벼운 Chrome DevTools Protocol 프록시를 통해 접근하는 헤드리스 Chromium을 제공해 에이전트가 웹을 둘러보고 양식을 작성하고 스크린샷을 찍을 수 있게 합니다. R2에는 세션 메모리와 대화 기록을 저장합니다. 임시 컨테이너가 폐기돼도 데이터가 사라지지 않도록 R2를 파일 시스템 볼륨으로 마운트합니다.

AI Gateway는 에이전트와 모델 공급업체를 연결하고 자체 키 사용(BYOK)이나 통합 결제를 지원하며, 비용과 로그를 한곳에서 추적할 수 있게 합니다. Zero Trust Access는 맞춤형 인증 정책으로 API와 관리 인터페이스를 보호하고 JWT를 자동 발급해 요청마다 검증합니다. Workers의 Node.js 호환성이 좋아져 로직 대부분을 Workers에서 바로 실행할 수 있습니다. Cloudflare는 npm 패키지 1,000개를 시험했으며 빌드 도구, 명령줄 도구, 브라우저 전용 패키지를 제외하면 15개만 작동하지 않았다고 보고했습니다. 소스 코드는 GitHub에 공개했습니다. Cloudflare는 이것이 개념 증명일 뿐이며, 복잡한 AI 애플리케이션을 자사 플랫폼에서 실행할 수 있음을 보여 준다고 강조합니다.

## [Building a High-Performance Rotating Bloom Filter in Java](https://medium.com/@udaysagar.2177/building-a-high-performance-rotating-bloom-filter-in-java-a9e75de993bf)

이 글은 저자의 오픈 소스 Java 라이브러리에 회전형 Bloom filter를 구현하는 방법을 소개합니다. 메모리 사용량을 일정하게 유지하면서 끝없이 들어오는 데이터에서 “이 원소가 최근에 나타났는가?”에 답하기 위해서입니다. 다 차면 위양성률이 계속 높아지는 고정 용량 필터 하나를 쓰는 대신, 회전형 필터는 데이터를 시간 창으로 나누고 자동으로 만료시킵니다. 만료 시점은 LRU 방식이 아니라 처음 삽입한 때를 기준으로 정하므로 중복 제거에 적합합니다. 여러 스레드가 락 없이 동시에 쓰도록 각 스레드가 `AtomicLongArray`에서 Compare-And-Swap으로 비트를 설정하고 충돌 시 재시도합니다. 비트가 수백만 개 위치에 분산돼 충돌은 매우 드물고, 락을 쓰는 방식보다 처리량이 3~4배 높습니다. 시간 창이 끝나면 활성 필터를 불변 `long[]` 배열에 복사해 더 빠르게 읽을 수 있게 하며, `[ReadOnly-1, ReadOnly-2, ReadOnly-3, Active]` 순서로 이어 붙입니다. 쓰기는 Active에만 하고, 읽기는 최신 항목에서 오래된 항목 순서로 검사합니다.

막 동결된 필터에 스레드가 써서 데이터가 유실되는 일을 막기 위해 쓰기 경로는 Read-Write Lock의 읽기 락을 잡고, 필터를 교체하는 작업은 쓰기 락을 잡습니다. 조회는 락을 전혀 쓰지 않습니다. 각 시간 창이 독립적이면 누적 위양성률은 `1 - (1 - p)^N`에 가깝습니다. 따라서 위양성률이 각각 1%인 창이 5개면 누적 위양성률은 약 5%입니다. 창마다 더 낮은 비율을 설정해 보존 기간과 정확성 사이에서 절충해야 합니다. 이중 해싱과 xxHash를 추가해 라이브러리는 초당 수백만 회의 연산을 처리합니다.

## [What Every Java Developer Should Know About Thread Pools](https://dev.to/realnamehidden1_61/what-every-java-developer-should-know-about-thread-pools-4jam)

이 글은 Java 스레드 풀의 기본을 설명합니다. 저자는 작업마다 새 스레드를 만드는 일을 피자 주문이 들어올 때마다 직원을 고용하고 교육한 뒤 해고하는 것에 비유합니다. 메모리와 CPU가 많이 들고 스레드 수가 급증하면 서버가 중단될 수 있습니다. `ExecutorService`로 사용하는 스레드 풀은 일정한 작업 스레드 집합을 유지해 재사용합니다. 최대 스레드 수를 제한하고, 준비된 스레드로 지연 시간을 줄이며, 지연 실행이나 주기 실행을 예약할 편리한 API를 제공합니다. 흔히 쓰는 종류는 네 가지입니다. 고정 풀은 예측 가능한 워크로드에 적합합니다. 캐시 풀은 필요할 때 스레드를 만들고 짧은 작업 여러 개에 재사용합니다. 예약 풀은 지연 및 반복 작업을 처리합니다. Java 21부터 사용할 수 있는 가상 스레드(virtual thread)는 매우 적은 비용으로 수백만 작업을 동시에 실행할 수 있게 합니다.

실무에서는 풀이 올바르게 종료되도록 항상 try-with-resources를 사용하세요. `ExecutorService`를 종료하지 않는 것은 메모리 누수의 흔한 원인입니다. CPU 집약적인 작업은 풀 크기를 코어 수에 맞추고, 데이터베이스나 API 호출처럼 I/O가 많은 작업은 가상 스레드를 사용하세요. 디버깅하기 쉽도록 `ThreadFactory`로 스레드에 의미 있는 이름을 붙이는 것이 좋습니다. 트래픽이 급증하면 스레드가 끝없이 늘어날 수 있으므로 공개 API에는 `newCachedThreadPool()`을 피하세요.

## [Goodbye Java, Hello Go!](https://wso2.com/library/blogs/goodbye-java-hello-go)

20년 역사를 가진 엔터프라이즈 미들웨어 업체 WSO2는 서버 측 코드의 약 95%를 Java로 작성해 왔지만, 차세대 제품은 Go로 전환한다고 발표했습니다. 주된 이유는 인프라 환경의 변화입니다. 컨테이너 시대에 서버는 더 이상 몇 달씩 계속 동작하지 않고 시작해서 작업을 처리하고 폐기됩니다. 미들웨어도 단일 프로세스 안에서 애플리케이션 로직에 붙는 라이브러리로 바뀝니다. Java는 시작 후에 동작하는 JIT 최적화가 이런 모델에서 비효율적이며 시작 시간은 밀리초가 아니라 초 단위입니다. 거대한 생태계 때문에 메모리와 CPU 사용량이 늘어 인프라 비용도 올라갑니다. WSO2에 따르면 GraalVM native image와 Project Loom은 다른 시대를 위해 설계된 언어와 런타임에 덧댄 임시방편에 불과합니다.

WSO2는 Rust도 검토했지만 필요하지 않다고 판단했습니다. Rust는 운영체제, 브라우저, 하드웨어와 밀접한 소프트웨어에 적합한 반면 WSO2는 훨씬 상위 계층인 API 게이트웨이와 ID 게이트웨이를 만듭니다. Go는 효율적인 메모리 관리, 실무에 충분한 동시성 기능, 기계어로의 크로스 컴파일 기능 사이에서 균형이 좋습니다. Kubernetes와 Docker에서 이미 검증됐으며 라이브러리 생태계와 엔지니어 인력도 풍부합니다. WSO2는 OpenChoreo, Ballerina 컴파일러 재작성, ID 플랫폼 Thunder 등에서 거의 10년간 Go를 사용했습니다. 기존 Java 제품도 기한을 정하지 않고 계속 지원합니다.

## [TBM 399: 10 Prioritization Traps](https://cutlefish.substack.com/p/tbm-399-10-prioritization-traps)

John Cutler는 제품팀이 우선순위를 정할 때 빠지기 쉬운 함정 10가지를 곡 제목을 빌려 소개합니다. 목표는 완벽한 결정이 아니라 “충분히 좋은” 결정을 내리고 큰 실수를 피하는 것입니다. “Burning Down the House”는 가치가 낮은 긴급 업무만 계속 쫓는 경우입니다. 예방 활동에 팀 역량의 10~20%를 따로 남겨 두세요. “Too Much Time on My Hands”는 20%의 노력으로 80%의 가치를 얻을 방법을 찾지 못한 채 중간 가치의 일을 너무 오래 다듬는 경우입니다. 2–4주 안에 제공할 수 있는 가장 작은 버전을 정하세요. “Everybody Wants to Rule the World”는 모두가 최우선이라고 부르는 일이 있는데도 아무도 다른 일을 내려놓지 않는 경우입니다. 미뤄도 되는 일 하나를 명시해야 합니다. “Just Enough Is Never Enough”는 빠르게 제공하지만 가치의 20%만 확보하는 경우입니다. 후속 투자를 미리 승인하세요. “Running on Empty”는 프로젝트가 장기화하는데도 방향이 어긋났다는 신호가 없는 경우입니다. 계속할지 다시 결정해야 하는 점검 시점을 정하세요.

“Dreamer”는 제약 없는 혁신 시도입니다. 마감이나 통합 요구 사항처럼 추진력을 주는 요소를 더하세요. “Slow Ride”는 내부 마찰을 가볍게 보는 경우입니다. 낭비되는 시간을 지연 비용으로 측정하세요. “Someday Never Comes”는 확신이 없어 가능성 있는 기회를 계속 미루는 경우입니다. 실패를 감수하고 저비용 실험을 실행하세요. “The Logical Song”은 확신을 높이는 데 드는 비용을 간과하는 경우입니다. “어떻게 하면 가장 적은 비용으로 확신을 높일 수 있을까?”라고 물으세요. 마지막으로 “Takin' Care of Business”는 일이 막힐 때 팀이 할 일을 임의로 만들어 내는 경우입니다. 작고 명확한 작업 대기열을 유지하세요.

## [Assessing internal quality while coding with an agent](https://martinfowler.com/articles/exploring-gen-ai/ccmenu-quality.html)

Martin Fowler의 사이트에 실린 Erik Doernenburg의 글은 Swift로 작성해 macOS 메뉴 막대에 CI/CD 빌드 상태를 표시하는 CCMenu에 AI 에이전트로 GitLab 지원을 추가한 과정을 소개합니다. 저자는 먼저 Windsurf와 Sonnet 3.5, 이어 Claude Code와 Sonnet 4.5를 사용하며 비교적 덜 논의되는 AI 생성 코드의 내부 품질에 집중했습니다. 가장 뚜렷한 문제는 하위의 `makeRequest` 함수는 올바르게 `String?`을 받는데 API 래퍼에서는 에이전트가 토큰을 필수 `String`으로 선언한 일이었습니다. 호출 코드에 선택 토큰이 필요해지자 AI는 선언을 고치지 않고 `apiToken ?? ""`로 때웠습니다. Swift 스타일에도 맞지 않고, “토큰이 없을 수 있다”는 타입 시스템의 의미까지 없앴습니다. AI는 불필요한 캐시를 제안했고, GitHub와 GitLab의 API 설계 차이를 알아채지 못해 존재하지 않는 문제를 위한 복잡한 로직을 작성했습니다. 기존 함수 대신 URL 생성 로직을 반복했고, 별도 엔드포인트에 있는 프로필 이미지 URL을 가져오는 데도 오래 헤맸습니다.

저자는 AI 에이전트가 기술 부채를 만드는 경향이 있어 이후 개발이 사람과 에이전트 모두에게 어려워진다고 결론 내립니다. Windsurf와 Sonnet 3.5는 감독이 너무 많이 필요해 쓸 만하지 않았습니다. Claude Code와 Sonnet 4.5는 확실히 더 나았고 지시가 덜 필요해 저자가 평소에도 사용할 만했습니다. 그래도 지속 가능한 개발에는 내부 품질이 여전히 핵심입니다.

## [A "Pure Go" Linux environment, ported by Claude, inspired by Fabrice Bellard](https://www.jtolio.com/2026/01/tinyemu-go/)

저자는 Fabrice Bellard의 RISC-V 에뮬레이터 TinyEMU를 Claude로 C에서 Go로 포팅한 일을 들려줍니다. 결과는 VirtIO 장치를 갖추고 파일 시스템을 마운트하며 네트워크를 지원하는 순수 Go Linux 환경입니다. 별도 특권이나 컨테이너 없이 Go가 실행되는 어디서나 `go run`만으로 에뮬레이터 안에서 root 권한을 갖춘 Linux를 실행할 수 있습니다. Claude가 기반을 빠르게 완성한 초반에는 신났지만 마지막 20%는 고통스러웠습니다. Linux는 부팅됐지만 initrd를 마운트할 수 없어 프로젝트가 몇 주간 정체됐고, 직접 코드를 작성하지 않아 저자에게도 맥락이 부족했습니다. Claude가 자꾸 요구 사항을 벗어나 “더 나은” 오류 처리를 임의로 추가하거나 C 버전의 동작을 정확히 유지하라는 지시를 무시하자, 저자는 함수들을 묶어 하나씩 검토하고 대조 기준을 명시하는 방식으로 바꿨습니다. 작업 관리 도구 Beads도 Go 코드가 29만 4,000줄에 저장소가 128MB로 너무 크다고 비판하며 대신 Ticket을 권합니다.

교훈은 일을 최대한 작고 구체적인 티켓으로 나누고, 커밋과 테스트 커버리지 기준을 명확히 두며, 자주 세션을 초기화해 새로운 맥락에서 시작하라는 것입니다. 새로 생긴 작업이나 요구 사항 이탈은 에이전트가 모두 티켓으로 기록하도록 하고, 여러 세션에 걸쳐 일관성 있는 API가 저절로 정리되기를 기대하지 말아야 합니다. 프로젝트 이후 저자는 LLM과 코딩하는 데 더 흥미를 느끼면서도 한층 신중해졌습니다. 직접 작성하면 답답함이 덜하고 품질이 높지만 처리량은 낮습니다. 성공하려면 Claude를 철저한 감독이 필요한 주니어 개발자로 봐야 합니다.

### Bonus

**이미지:**

![How to Scale An API](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F36412c2b-8782-476e-9db4-aaf794629b74_2250x2624.png)
![HTTP/2 over TCP vs HTTP/3 over QUIC](https://substackcdn.com/image/fetch/$s_!4V7B!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9589feb-6f59-4971-9da4-26712d1a2ca1_2360x2960.png)
![How Git Really Stores Your Data](https://substackcdn.com/image/fetch/$s_!ihnd!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ffe954900-e8d8-40d0-a4b1-2f8e14068882_2360x2960.png)
![How NAT Works](https://substackcdn.com/image/fetch/$s_!5SHy!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcbddfb5f-a652-4749-b0b9-210102774f4f_2360x2960.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
