---
title: "Newsletter #21"
date: 2025-05-08
tags: [ "AI-Assisted", "Java", "JVM", "Garbage Collection", "Concurrency", "Spring Boot", "Payment Systems" ]
categories: [ "Newsletter" ]
---

*Newsletter #21을 즐겨 주세요.*

## [How to Monitor JVM's Non-Heap Memory Usage](https://www.baeldung.com/java-jvm-monitor-non-heap-memory-usage)

Baeldung은 Metaspace, JIT 컴파일러나 GC가 사용하는 영역, 다이렉트 버퍼처럼 힙 밖에서 JVM이 사용하는 메모리를 모니터링하는 도구를 소개합니다. 가장 간단한 방법은 `jcmd`입니다. Native Memory Tracking을 켠 뒤 `jcmd <pid> VM.native_memory`를 실행하면 영역마다 예약한 메모리(reserved)와 실제로 확보한 메모리(committed)가 표시됩니다. 그래픽 화면을 선호한다면 jconsole의 Memory 탭에 비힙 메모리 그래프가 있습니다. VisualVM은 Metaspace를 표시하고, MBeans와 Buffer Pools 플러그인을 설치하면 각 영역과 다이렉트 버퍼의 세부 내역도 볼 수 있습니다.

더 깊이 분석하려면 Java Mission Control의 MBean Browser에서 비힙 메모리 합계를 확인할 수 있습니다. 이 값에는 다이렉트 버퍼가 포함되지 않습니다. Java 20부터는 Native Memory Tracking 데이터를 JFR로 계속 기록해 메모리 종류별 사용량을 살펴볼 수 있습니다. JMX Exporter는 MemoryMXBean의 지표를 Prometheus와 호환되는 `/metrics` 경로에 내보내므로 기존 모니터링 시스템에 비힙 메모리 감시를 추가할 수 있습니다. 저자는 간단한 확인에는 `jcmd`나 jconsole을, 자세한 분석에는 JFR과 JMC를 함께 쓰고, 모니터링 도구 자체가 소비하는 리소스도 고려하라고 권합니다.


## [Unlocking the Power of Interfaces: Creative Approaches in Java](https://gainjavaknowledge.medium.com/unlocking-the-power-of-interfaces-creative-approaches-in-java-635f390a1e0d)

Medium의 Real World Java(Gain Java Knowledge) 글은 Java의 인터페이스가 클래스가 따라야 할 “계약”인 동시에, 구성 요소를 느슨하게 결합해 코드를 쉽게 확장하고 재사용하며 유지보수하게 해 주는 도구라고 설명합니다. 저자는 여덟 가지 활용법을 다루며 Strategy 패턴으로 시작합니다. 알고리즘 묶음에 공통인 `PaymentStrategy` 같은 인터페이스를 정의하고, 신용카드나 PayPal 결제처럼 구체적인 구현체를 실행 중에 바꿉니다. 이어 호출된 쪽에서 호출자 코드를 다시 부를 수 있게 하는 콜백 인터페이스, Java 8부터 람다 식과 함께 쓰는 함수형 인터페이스, 클래스 하나에서 여러 인터페이스의 동작을 조합해 동작의 다중 상속을 이루는 믹스인 인터페이스를 살펴봅니다.

나머지는 클래스 사이의 결합을 줄이는 인터페이스 기반 의존성 주입, Observer 패턴, 서로 다른 객체를 공통 인터페이스 타입의 컬렉션에 저장하는 다형성, 기존 구현체를 깨뜨리지 않고 새 동작을 추가하는 디폴트 메서드입니다. 초보 개발자가 인터페이스가 여러 익숙한 디자인 패턴의 기반이라는 점을 짧은 예제로 이해하기에 좋습니다.

## [How Java Manages Thread Synchronization with Locks and Monitors](https://medium.com/@AlexanderObregon/how-java-manages-thread-synchronization-with-locks-and-monitors-541ce7c7a0b2)

Alexander Obregon은 Java가 JVM 수준에서 스레드를 동기화하는 방식을 설명합니다. 각 객체에는 고유 락(intrinsic lock)과 모니터가 연결돼 있습니다. 스레드가 `synchronized` 메서드나 블록에 들어가려면 모니터의 소유권을 얻어야 하고, 다른 스레드는 기다립니다. JVM은 경합 정도에 따라 잠깐 스핀하거나 스레드를 일시 중단할 수 있습니다. 모니터는 락을 보유한 스레드와 진입을 기다리는 스레드, 그리고 `wait()`, `notify()`, `notifyAll()`을 통해 신호를 기다리는 스레드를 추적합니다. 이 메서드들은 락을 보유했을 때만 호출할 수 있고, 그렇지 않으면 `IllegalMonitorStateException`이 발생합니다. 고유 락은 재진입이 가능해서, 이미 락을 가진 스레드는 모니터 내부 카운터를 통해 다시 진입할 수 있습니다. JVM은 비용을 줄이기 위해 경량 락을 쓰고, 경합이 길어질 때만 완전한 모니터로 확장(inflate)합니다. 이전에 쓰이던 biased locking은 JDK 15부터 기본으로 비활성화됐습니다.

이어서 `java.util.concurrent.locks` 패키지의 `ReentrantLock`을 살펴봅니다. `synchronized`보다 유연하게 쓸 수 있습니다. `tryLock()`은 블로킹 없이 획득을 시도하고, `lockInterruptibly()`는 대기 중인 스레드를 인터럽트할 수 있게 합니다. 생산자-소비자 모델의 제한된 버퍼처럼 여러 `Condition`을 써서 조건별 대기열을 분리할 수도 있습니다. 내부의 AbstractQueuedSynchronizer(AQS)는 이중 연결 리스트와 `LockSupport.park()`로 스레드 대기열을 관리합니다. 가장 오래 기다린 스레드에 락을 주는 공정 락도 언급합니다. 추가 비용이 들어 대부분의 시스템은 기본 모드를 유지합니다.

## [Building a Custom Spring Boot Starter for Shared Logic](https://medium.com/@AlexanderObregon/building-a-custom-spring-boot-starter-for-shared-logic-9be5699aff18)

Alexander Obregon은 로깅 설정, 예외 처리, 데이터베이스 설정 같은 공통 로직을 각 프로젝트에 복제하지 않고 사용자 정의 Spring Boot 스타터로 패키징하는 방법을 소개합니다. 핵심은 자동 구성입니다. `@AutoConfiguration`을 붙인 클래스에 빈을 선언하고, 앱에서 같은 빈을 이미 정의했다면 건너뛰는 `@ConditionalOnMissingBean`이나 필요한 클래스가 클래스패스에 있을 때만 활성화하는 `@ConditionalOnClass`와 조합합니다. Spring Boot 3부터 이 클래스는 이전의 `spring.factories` 대신 `META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports`에 등록합니다. `@ConfigurationProperties`와 `@EnableConfigurationProperties`를 사용하면 이용자가 `application.properties`로 스타터 설정을 바꿀 수 있습니다.

이어서 패키징과 배포를 다룹니다. Spring 문서는 서드파티 스타터에 `[tên]-spring-boot-starter` 형식을 권하고, 공식 프로젝트에 쓰는 `spring-boot` 접두사는 피하라고 안내합니다. 나머지 단계는 `spring-boot-autoconfigure`와 IDE 속성 자동 완성을 위한 구성 처리기를 선언하고, `mvn clean install`로 로컬에서 검증한 뒤 사내 또는 공개 Maven 저장소에 배포하는 것입니다. 버전 충돌을 막으려면 스타터를 간결하게 유지하고 필수가 아닌 의존성은 `optional`로 지정하라고 권합니다. 구조가 맞고 조건도 충족된다면 시작할 때 Spring이 나머지를 처리합니다.

## [Real-World Garbage Collection Solutions](https://dzone.com/articles/real-world-garbage-collection-solutions)

DZone의 글은 적은 비용으로도 GC 튜닝이 성능을 크게 개선할 수 있는 실제 사례를 소개합니다. 먼저 살펴볼 지표는 애플리케이션이 실제 작업을 처리한 시간의 비율인 처리량(중요 시스템은 약 99%가 목표), GC 일시 중단으로 인한 지연, GC에 든 CPU 시간, 응답 시간입니다. 데이터를 모으려면 `-Xlog:gc*:file=<đường dẫn>`(Java 9 이상) 또는 `-XX:+PrintGCDetails -Xloggc:<đường dẫn>`(Java 8 이하)로 GC 로그를 켜고 GCeasy 같은 도구로 분석합니다.

세 사례가 나옵니다. 한 보험사는 피크 시간대에 full GC가 연달아 발생했습니다. 메모리를 늘리고 힙 크기를 조정하자 처리량이 23% 높아지고 GC의 CPU 시간은 절반으로 줄었습니다. 창고 로봇 제어 앱은 126GB 힙에서 CMS를 쓰다가 간혹 5분씩 멈췄습니다. G1으로 바꾼 뒤 최장 약 2초, 평균 198ms로 줄었습니다. 한 클라우드 서비스 사업자는 40GB 힙을 두 세대에 균등하게 나누고 Parallel GC를 사용했습니다. 젊은 세대(young generation)를 1GB로 줄였더니 처리량이 99%에 달하고 평균 지연이 12초에서 139ms로 줄었습니다. 저자는 Java 앱이 느릴 때 먼저 GC를 분석하라고 결론짓습니다.

## [Java Naming Conventions](https://www.baeldung.com/java-naming-conventions)

Baeldung은 읽기 쉽고 일관된 코드를 작성하고 협업하기 위한 Java 기본 명명 규칙을 정리합니다. 클래스는 `CustomerAccount`처럼 역할을 설명하는 명사나 명사구를 UpperCamelCase로 쓰고, 약어나 모호한 이름은 피합니다. 인터페이스도 UpperCamelCase를 사용하며 `Printable`처럼 구현 클래스가 제공하기로 한 동작을 표현합니다. 변수는 lowerCamelCase, `static final` 상수는 `MAX_BALANCE`처럼 UPPER_SNAKE_CASE를 사용합니다. 메서드는 lowerCamelCase로 쓰며 `deposit()`이나 `print()`처럼 동작을 설명하는 동사로 시작합니다. 여러 요소를 담는 변수나 여러 요소를 반환하는 메서드는 복수형을 쓰는 것이 좋습니다.

패키지 이름은 `com.baeldung.namingconventions`처럼 역순 도메인 표기 전체를 소문자로 써서 소스 코드를 잘 정리하고 다른 패키지와의 이름 충돌을 피합니다. enum 타입은 UpperCamelCase, 내부 상수는 `DayOfWeek.MONDAY`처럼 UPPER_SNAKE_CASE로 표기합니다. 애너테이션도 클래스와 마찬가지로 `@Auditable`처럼 UpperCamelCase를 사용합니다. 단순하지만 초보 개발자가 일찍 익혀 두면 좋은 기본 습관입니다.

## [Vibe Coding vs Reality](https://cendyne.dev/posts/2025-03-19-vibe-coding-vs-reality.html)

Cendyne은 Andrej Karpathy가 말한 “느낌에 맡겨” 코드의 존재를 잊고 대규모 언어 모델(LLM)이 작성하도록 두는 “vibe coding” 유행에 이의를 제기합니다. 빈 디렉터리에서 프로젝트를 시작할 때 Cursor나 GitHub Copilot의 에이전트 모드가 인상적이라는 점은 인정합니다. 그러나 프로젝트가 커지면 흥분은 빠르게 가라앉습니다. 저자는 Claude 3.7 Sonnet을 쓰며 반복된 문제를 나열합니다. TypeScript 인터페이스를 가져오지 않고 복제하고, 기존 컴포넌트를 다시 만들고, 신뢰성이 필요한 로직을 클라이언트에 두고, 테스트를 고칠 상황에서 코드를 테스트에 맞추고, 중복된 여러 곳 중 한 곳만 리팩터링하고, 컨텍스트 창을 넘으면 무의미한 결과를 내는 일이었습니다.

저자는 모델이 새 정보를 학습하지 못하고, 서버 로그와 엔드투엔드 테스트 결과처럼 여러 실시간 정보원을 동시에 추적할 수 없으며, 조직과 연결된 단기 및 장기 기억이 없다는 점을 핵심 문제로 봅니다. Claude Plays Pokémon에서는 컨텍스트를 새로 고칠 때마다 인수인계 메모를 남겨도 모델이 같은 실수를 반복했습니다. vibe coding으로 시제품에 이르는 길의 80%까지 갈 수는 있지만, 신뢰할 수 있고 안전하며 값을 치를 만한 소프트웨어를 만들려면 여전히 경험 있는 사람이 필요하다는 결론입니다.

## [Sell Yourself, Sell Your Work](https://www.solipsys.co.uk/new/SellYourselfSellYourWork.html)

solipsys.co.uk의 짧은 글은 뛰어난 기술 성과를 내는 것만으로 충분하지 않다고 말합니다. 혼자 방에 틀어박혀 멋진 일을 하고 누구에게도 이야기하지 않으면 아무도 알아주거나 혜택을 얻지 못해 노력이 물거품이 됩니다. 저자는 보고서 쓰기가 지루하고 어렵고 일과 무관하다고 생각해 피하는 뛰어난 사람들을 많이 만났습니다. 실제로는 명료하고 간결하게 글을 쓰고 발표해야 합니다. 오타나 두서없는 문체만으로도 일부 독자가 떠나기 때문입니다. 잘 전달하면 다른 사람의 시간을 아끼고 자신의 신뢰도 높일 수 있습니다.

저자는 Richard Hamming의 1986년 강연 「You and Your Research」를 인용합니다. 일을 끝내는 것만으로는 부족하고, 모두 자기 일로 바쁘므로 성과를 “팔아야” 합니다. 다른 사람이 하던 일을 내려놓고 읽을 만큼 잘 전달하고, 글쓰기, 격식을 차린 발표, 편안한 대화 능력을 모두 연습해야 합니다. 창업하더라도 회사의 제품이나 서비스를 팔아야 합니다. 마지막 메시지는 자신의 일이 세상에 도움이 되게 하라는 것입니다.

## [Building Resilient Payment Systems at SSENSE: Our Journey Towards Asynchronous Processing](https://medium.com/ssense-tech/building-resilient-payment-systems-at-ssense-our-journey-towards-asynchronous-processing-56d46dc2b348)

패션 전자상거래 플랫폼 SSENSE의 엔지니어링 팀은 결제 시스템을 동기 처리에서 비동기 처리로 전환한 과정을 소개합니다. 기존 모델에서는 결제와 주문 수명 주기가 단단히 묶여 있었습니다. 일부 결제 서비스 제공업체(PSP)가 일괄 처리해 거래 상태를 수 시간, 때로는 수일 동안 알 수 없었습니다. 할인 행사에 트래픽이 몰리면 부담이 컸고, 환불도 수작업이 많고 복잡했습니다. 해결책은 결제 확인을 주문 접수에서 분리하는 것이었습니다. 주문은 대기 상태에서 절차를 계속하고, PSP도 다변화해 한 제공업체에 대한 의존을 줄입니다.

결제 서비스와 TypeScript로 작성해 Kubernetes에서 실행하는 cron 작업은 데이터베이스를 공유합니다. PSP로부터 웹훅 알림을 받고 이벤트 버스에 도메인 이벤트를 발행하면 주문 서비스와 재무 연동 계층이 상태를 갱신합니다. 각 거래의 상태는 Queued, Pending, Complete, Declined, Failed로 구분됩니다. 요청 전송이 실패하면 즉시 몇 차례 재시도한 뒤 Queued로 옮겨 cron 작업이 다시 보냅니다. 멱등성 키로 중복 거래를 방지합니다. 거래가 실패하면 고객 지원 티켓을 자동으로 생성하고, 별도의 cron 작업이 Pending에서 멈춘 거래를 찾습니다. 결제 경험이 매끄러워지고, 성수기 운영이 유연해졌으며, 시스템 간 데이터도 일관성을 유지하게 됐습니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
