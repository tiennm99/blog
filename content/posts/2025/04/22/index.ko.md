---
title: "Newsletter #13"
date: 2025-04-22
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Java", "Spring Boot", "gRPC", "Performance"]
categories: [ "Newsletter" ]
---

*Newsletter #13을 즐겨 주세요.*

## [Designing a Distributed ID Generator](https://siddharthsabron.in/blog/id-generator/)

이 글은 저자가 분산 시스템을 위해 Snowflake 방식의 64비트 ID 생성기를 만든 과정을 설명합니다. 데이터베이스의 자동 증가(auto-increment) 기능과 같은 중앙 조정 서비스 없이 동작합니다. 저자는 먼저 임의 문자열을 기본 키로 쓰기 어려운 이유를 설명합니다. 문자열 비교는 숫자 비교보다 느리고 인덱스 크기도 커집니다. B 트리에 임의의 값을 삽입하면 단편화가 생기고 데이터 접근의 지역성도 떨어집니다. 시간이 지날수록 증가하는 숫자 ID를 쓰면 인덱스가 작아지고 새 레코드는 대개 트리의 끝부분에 추가됩니다.

ID의 구성은 선택한 기준 시각(epoch)에서부터 밀리초로 센 타임스탬프 41비트(약 69년), 샤드 ID 10비트(최대 1,024개 샤드), 일련번호 12비트(샤드당 1밀리초에 ID 4,096개)입니다. 비트 시프트와 OR 연산으로 세 값을 합칩니다. 저자는 운영 환경에 적용하기 전에 일련번호 오버플로, 시계 오차, 샤드 ID 할당 같은 문제를 더 다뤄야 한다고 밝힙니다. 기본 키의 데이터 타입이 성능에 직접 영향을 주는 이유를 이해할 수 있는 글입니다.

## [3,200% CPU Utilization](https://josephmate.github.io/2025-02-26-3200p-cpu-util/)

Joseph Mate는 Java 서버에 부하가 몰려 SSH 접속도 거의 불가능했던 장애를 이야기합니다. CPU 사용률은 3,200%에 달해 코어 32개가 모두 최대 사용률에 도달했습니다. CPU 사용 시간이 포함된 Java 17의 스레드 덤프를 보고 여러 스레드가 `TreeMap.put()`에 갇힌 사실을 찾아냈습니다. 원인은 여러 스레드가 동기화 없이 하나의 `TreeMap`에 동시에 쓰고 있었다는 점입니다. 경쟁 조건이 발생하면서 내부 레드-블랙 트리의 구조가 깨지고 순환이 생겨, 검색이나 삽입 연산이 무한히 반복됐습니다. 예외 처리기가 없는 스레드 풀이나 gRPC 서비스에서처럼 NullPointerException이 처리 과정에서 묻히는 경우에만 장애가 드러난다는 점이 눈에 띕니다. 그 결과 시스템은 로그에 흔적을 남기지 않은 채 계속 실행됐습니다.

저자는 문제를 재현할 실험을 만들고 여러 언어에서 시험한 뒤 해결책을 제안합니다. 가장 간단한 방법은 `Collections.synchronizedMap`으로 감싸거나 스레드 안전한 자료 구조로 바꾸는 것입니다. NPE가 발생하면 경고를 보내고, 비정상적인 CPU 사용률을 감시하고, executor에 예외 처리기를 등록하고, 코드를 철저히 검토하고, 정적 분석 도구와 멀티스레드 테스트를 사용하는 등 여러 단계의 방어도 강조합니다. 경쟁 조건은 데이터를 손상시키고 심각한 성능 장애까지 일으킬 수 있습니다.

## [A map metaphor for architectural diagrams](https://www.giorgiosironi.com/2025/02/maps-metaphor-for-architectural-diagrams.html)

Giorgio Sironi는 아키텍처 다이어그램을 지도처럼 보자고 제안합니다. 지도는 실제 지형을 생략해 나타낸 것이고, 모든 모델은 세부 사항을 생략하므로 "틀린" 면이 있습니다. 그래도 특정 작업에 필요한 측면에 집중하면 유용합니다. 지형도나 행정 지도처럼 다이어그램 하나에는 중요한 정보의 한 측면만 담는 편이 좋습니다. 다이어그램이 코드 변경을 번번이 따라가지 못한다면 추상화 수준이 충분히 높지 않을 수 있습니다.

저자는 Miro 같은 디지털 화이트보드에 간결한 "지도" 모음을 두는 경험을 공유합니다. 상자와 화살표, 결정을 적는 메모지, 상태를 표시하는 색상만 사용합니다. 결정이 많아지면 관리하기 어려운 아키텍처 결정 기록(ADR)을 대신하며, ADR과 달리 계속 수정할 수 있습니다. 지도에는 C4 모델에서 착안한 시스템 컨텍스트, bounded context와 각각의 언어, 모듈 간 정적 구조, 테스트 전략, 관측 가능성, 기술 스택을 담을 수 있습니다. 기술 리드 혼자 관리하는 대신 팀 전체가 이 지도를 함께 관리하고, 새 작업을 시작할 때마다 참고하는 것이 중요합니다.

## [About "Developer philosophy"](https://tryingthings.wordpress.com/2025/02/28/about-developer-philosophy/)

Sorin Costea는 qntm의 "Developer philosophy"를 읽고 든 생각을 정리합니다. AI 시대에도 주니어 개발자가 설 자리가 있는지 묻고, 경력 기회를 걱정하는 젊은 개발자들의 불안을 과거의 해외 아웃소싱 물결과 비교합니다. 시스템을 처음부터 다시 쓰게 되는 조건은 하루아침에 만들어지지 않는다는 데 동의합니다. 다만 쌓여 온 문제는 대개 부분별로 조금씩 해결할 수 있다고 봅니다. 저자에 따르면 재작성은 일정이 밀리기 쉬운 큰 프로젝트입니다. 그러면 "덜 중요한" 부분이 빠지고 결국 새로운 기술 부채가 생깁니다.

마지막에는 나머지 조언에도 짧게 의견을 붙입니다. 영향력 있는 사람들의 합의가 있을 때만 좋은 관행을 자동화해야 합니다. 경계 사례는 흔히 80-20 법칙에 따라 뒤늦게 드러납니다. 재작성한 버전이 처음부터 단순할 것으로 기대하지 말아야 합니다. 테스트하기 쉽고 올바르게 작성된 듯한 코드에도 예상 밖의 동작이 있을 수 있습니다. 원문을 보완하는 현실적이고 다소 회의적인 시각입니다.

## [Team learning session: surviving legacy code by J.B. Rainsberger](https://www.giorgiosironi.com/2025/02/team-learning-session-surviving-legacy.html)

Giorgio Sironi는 J.B. Rainsberger의 "Surviving Legacy Code" 연습을 바탕으로 팀 학습 세션을 꾸리는 방법을 설명합니다. TypeScript를 쓰던 팀이 회사의 핵심 PHP 시스템을 인수하는 상황을 가정합니다. 테스트가 부족하거나 이해하기 어렵고, 코드에 있는 "함정"을 아는 사람이 거의 없습니다. 학습 목표는 레거시 코드를 설명하고 이해하기, 여러 수준에서 테스트 작성하기, 테스트를 안전망 삼아 리팩터링하기입니다. 팀은 새 언어와 Composer, PHPUnit, PHPStan, PHP-CS-Fixer 같은 도구도 익힙니다.

팀 전체가 컴퓨터 한 대를 쓰는 앙상블 방식으로, 일부러 코드를 엉성하게 작성한 가상의 프로젝트를 매주 한 시간 정도 여러 차례 다룹니다. 먼저 애플리케이션을 실행해 문제를 이해합니다. 그런 다음 골든 마스터 기법으로 기존 동작을 기록합니다. 결과를 재현하려면 난수 시드를 관리해야 합니다. 이후에야 더 낮은 수준의 테스트를 작성하고 테스트할 단위를 분리합니다. 가상의 코드이고 마감 압박도 없어 팀원들은 모르는 부분을 편하게 인정할 수 있습니다. 매 세션을 마치며 배운 내용과 다음에 살펴볼 방향을 돌아봅니다.

## [Trimodal Nature of Tech Compensation in the US, UK and India](https://newsletter.pragmaticengineer.com/p/trimodal)

The Pragmatic Engineer의 Gergely Orosz는 Levels.fyi의 데이터 포인트 2만 개 이상을 사용해 미국, 영국, 인도 기술 업계의 보수가 "세 봉우리"(trimodal)를 이루는 분포 모델을 검증합니다. 이 모델에서 Tier 1은 나머지 회사의 대부분, Tier 2는 빅테크, Tier 3은 최상위 스케일업과 헤지펀드, 퀀트 트레이딩 회사입니다. 미국에서는 주니어와 시니어 엔지니어 모두 중위값과 75번째 백분위수에서 Tier 2와 Tier 3의 보수가 보통 Tier 1의 약 두 배입니다. Tier 2와 Tier 3 사이의 보수는 상당히 겹칩니다.

글은 그룹별로 보수가 가장 높은 회사를 나열하고 몇 가지 특징을 짚습니다. 헤지펀드는 지분을 주지 않지만 연말 현금 보너스가 매우 커서, 현금 보수가 빅테크보다 높은 유일한 그룹입니다. 영국에서는 헤지펀드와 금융 회사가 선두입니다. 인도에서는 일부 회사가 시니어 엔지니어에게 1크로어 루피 이상을 지급합니다. 저자는 비상장 회사의 지분이 총보수를 높일 수 있는 만큼 위험도 따른다고 덧붙입니다. 보수 시장을 이해하고 경력 방향을 정하는 데 참고할 만한 자료입니다.

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86)

Soma의 글은 분산 시스템에서 데이터 흐름과 통신을 관리하는 데 쓰이는 아키텍처 패턴 아홉 가지를 개괄합니다. 시스템 설계 면접에서도 자주 나오는 주제입니다. 앞의 다섯 가지는 중앙 조정자 없이 노드들이 직접 통신하는 Peer-to-Peer, 인증과 속도 제한 및 백엔드 서비스 라우팅을 맡는 단일 진입점 API Gateway, 주제를 통해 비동기로 통신하는 Pub-Sub, 클라이언트와 서버 사이의 익숙한 동기 방식인 Request-Response, 모든 상태 변경을 이벤트의 연속으로 저장하는 Event Sourcing입니다.

나머지 네 가지는 데이터 처리와 조정에 초점을 맞춥니다. ETL은 데이터를 추출, 변환, 적재하고, Batching은 데이터를 일괄 처리합니다. Stream Processing은 데이터를 실시간으로 연속 처리합니다. Orchestration에서는 중앙 컴포넌트가 서비스 간 워크플로를 조정합니다. 패턴마다 간단한 설명과 예시 다이어그램, 사용 사례가 곁들여져 있습니다. 각각의 패턴을 깊이 살펴보기에 앞서 기본 개념을 빠르게 익히기에 적합한 글입니다.

## [Extending Java APIs - Add Missing Features Without the Hassle](https://foojay.io/today/extending-java-apis-add-missing-features-without-the-hassle/)

Shai Almog는 최신 Java 버전을 기다리지 않고 기존 클래스에 빠진 메서드를 추가할 수 있는 Manifold의 확장 기능을 소개합니다. 확장 대상 클래스의 전체 이름이 포함된 패키지 안에 `@Extension`으로 표시한 클래스를 쓰고 첫 매개변수에 `@This`를 붙인 static 메서드를 정의합니다. 예를 들어 `Collection`에 `map()`을 바로 추가하면 `stream()` 호출을 생략할 수 있습니다. Manifold는 실제 클래스를 수정하는 대신 컴파일 시점에 호출을 확장 메서드 호출로 바꿉니다. 런타임에 중간 계층이 추가되지 않습니다. 나중에 Java에 같은 시그니처의 메서드가 추가되면 실제 메서드가 우선되어 매끄럽게 업그레이드할 수 있습니다.

Manifold는 컬렉션, `String`, I/O, JSON용 확장 라이브러리도 여러 가지 제공합니다. `removePrefix()`와 `padStart()`가 그 예입니다. 배열에는 `isEmpty()` 같은 메서드도 추가됩니다. 글은 `@Structural`을 붙인 구조적 인터페이스도 설명합니다. implements를 선언하지 않아도 `String`과 `Collection`을 직접 정의한 하나의 인터페이스로 다룰 수 있어 Java에 구조적 타입 언어의 특성이 생깁니다. Java 코드를 더 간결하게 쓰고 싶은 개발자에게 흥미로운 도구입니다.

## [How Spring Boot Reloads Configuration Without Restart](https://medium.com/@AlexanderObregon/how-spring-boot-reloads-configuration-without-restart-4d9dc9e8b926)

Alexander Obregon은 애플리케이션을 재시작하지 않고 Spring Boot 설정을 갱신하는 방식을 설명합니다. 기본적으로 설정은 시작할 때만 로드됩니다. 애플리케이션 실행 중에 변경을 적용하려면 보통 Spring Cloud Config Server에서 설정을 가져오고, 새로고침할 빈에 `@RefreshScope`를 붙이고, Actuator 엔드포인트 `/actuator/refresh`를 호출합니다.

글은 내부 동작을 자세히 살펴봅니다. 엔드포인트를 호출하면 Spring은 `RefreshEvent`를 발행합니다. `ConfigurableEnvironment`는 외부 설정 소스의 새 값으로 갱신됩니다. CGLIB 프록시로 감싼 `@RefreshScope` 빈은 무효화되고 다음번에 호출될 때 새 설정으로 다시 생성됩니다. 새로고침할 수 있는 빈 외부에 있는 속성은 재시작한 뒤에야 적용된다고 저자는 설명합니다. 인스턴스가 여러 개인 경우에는 Spring Cloud Bus가 RabbitMQ나 Kafka 같은 메시지 브로커를 통해 `/actuator/bus-refresh`로 새로고침 이벤트를 모든 서비스에 동시에 전파합니다. 이 글을 통해 습관적으로 애너테이션을 붙이기보다 내부 동작을 이해할 수 있습니다.

## [Building High-Performance RPC Services with gRPC and Spring Boot](https://www.javacodegeeks.com/2025/03/building-high-performance-rpc-services-with-grpc-and-spring-boot.html)

Eleftheria Drosopoulou는 gRPC를 Spring Boot에 통합해 고성능 RPC 서비스를 만드는 방법을 설명합니다. gRPC는 Google의 오픈 소스 RPC 프레임워크로, 전송에는 HTTP/2를 쓰고 인터페이스 정의에는 Protocol Buffers를 사용합니다. JSON보다 작은 이진 형식, HTTP/2 멀티플렉싱, 양방향 스트리밍, `.proto` 파일을 통한 클라이언트 및 서버 코드 자동 생성 덕분에 마이크로서비스 간 통신에 적합합니다. 저자는 프로토콜, 데이터 형식, 성능, 스트리밍, 사용 편의성을 기준으로 gRPC, REST, WebSockets를 비교한 표도 제공합니다.

실습에서는 `grpc-spring-boot-starter` 라이브러리를 추가하고, `.proto` 파일에 서비스를 정의하고, Maven 플러그인으로 Java 클래스를 생성합니다. 이어서 서비스를 구현하고 gRPC 서버를 설정한 뒤 애플리케이션을 실행합니다. 마지막에는 기술별로 적합한 상황을 제안합니다. 높은 성능과 양방향 스트리밍이 필요한 마이크로서비스에는 gRPC, 브라우저 호환성이 필요한 단순한 CRUD API에는 REST, 지속 연결이 필요한 실시간 통신에는 WebSockets가 어울립니다. gRPC를 써 보고 싶은 Java 개발자에게 좋은 출발점입니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Latency and Partition Tolerance in Distributed Systems](https://substack-post-media.s3.amazonaws.com/public/images/39f5b04d-ad39-4bbe-a32f-f47792d4ef62_2250x2682.png)

## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
