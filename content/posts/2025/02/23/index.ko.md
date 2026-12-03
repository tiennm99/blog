---
title: "Newsletter #3"
date: 2025-02-23
tags: ["AI-Assisted", "Newsletter", "Java", "JVM", "Redis", "Database Sharding", "Career"]
categories: [ "Newsletter" ]
---

*안녕하세요, 여러분. 또 한 번의 주말이 지나갔네요. MiTi의 Newsletter #3과 함께 느긋한 시간 보내세요.*

## [Java's Plans for 2025 - Inside Java Newscast #83](https://www.youtube.com/watch?v=y26XGt8d_kI)

Java 공식 채널에 올라온 Inside Java Newscast #83은 Babylon, Loom, Leyden, Lilliput, Panama, Valhalla 등 주요 OpenJDK 프로젝트를 중심으로 Java의 2025년 로드맵을 살펴봅니다. 영상은 프로젝트별로 지금까지의 성과와 앞으로 계획된 작업을 정리합니다. Amber 프로젝트는 별도 회차에서 다룹니다. Java 언어와 플랫폼이 어떤 방향으로 발전하는지 빠르게 파악할 수 있습니다.

## ~~[Why You Should Learn Kotlin in 2025](https://dev.to/empiree/why-you-should-learn-kotlin-in-2025-47g0)~~

~~Dev.to에 실린 이 글은 Kotlin의 현대적인 기능, Java와의 상호 운용성, 다양한 활용 분야를 강조하며 개발자들에게 2025년에 Kotlin을 배워 보라고 권합니다. Kotlin 개발자의 채용 시장과 기대 연봉도 살펴봅니다.~~

## [Mastering Java Logging: Best Practices for Effective Application Monitoring](https://dev.to/nithinbharathwaj/mastering-java-logging-best-practices-for-effective-application-monitoring-20h7)

Dev.to의 이 글은 Java 애플리케이션의 로깅 모범 사례를 정리합니다. 저자는 SLF4J를 추상화 계층으로 두고 Logback과 함께 쓰면 소스 코드를 수정하지 않고도 실제 로깅 라이브러리를 바꿀 수 있다고 설명합니다. 중요한 오류를 놓치거나 경보 시스템에 불필요한 알림을 쌓지 않도록 TRACE부터 FATAL까지 적절한 로그 레벨을 고르는 방법도 다룹니다(글에는 FATAL도 나오지만 SLF4J와 Logback이 제공하는 레벨은 TRACE, DEBUG, INFO, WARN, ERROR입니다). logstash-logback-encoder로 구조화된 JSON 로그를 남기고 MDC로 요청 ID나 사용자 ID 같은 맥락 정보를 모든 로그 줄에 자동으로 붙이는 방법도 소개합니다.

후반부는 성능과 운영을 다룹니다. 비동기 appender를 사용하고, 로그 호출에서 비용이 큰 계산을 피하며, 메시지 생성은 필요한 시점까지 미루라고 권합니다(SLF4J 2에서는 메서드 체이닝 API로 `Supplier`를 넘길 수 있습니다). 보안 측면에서는 신용카드 번호나 비밀번호처럼 민감한 데이터를 마스킹해야 한다고 강조합니다. 마지막으로 ELK나 Graylog를 사용해 로그를 중앙에서 수집하고, 디스크가 가득 차지 않도록 로그 로테이션과 보존 기간을 설정하는 방법을 소개합니다.

## [Fixed Window Counter Rate Limiter (Redis & Java)](https://foojay.io/today/fixed-window-counter-rate-limiter-redis-java/)

foojay.io의 이 글은 Redis와 Java로 고정 윈도 카운터 알고리즘을 사용하는 요청 속도 제한기를 만드는 방법을 설명합니다. 이 알고리즘은 시간을 고정된 구간으로 나눠 각 구간의 요청 수를 세고, 한도를 초과하는 요청은 거부합니다. 구현이 단순하지만 두 윈도의 경계에 요청이 몰릴 수 있습니다. 구현 예제는 Jedis를 사용해 클라이언트마다 별도의 키를 둡니다. GET으로 카운터를 읽은 뒤 MULTI/EXEC 트랜잭션에서 INCR로 카운터를 늘리고 NX 옵션을 붙인 EXPIRE로 만료 시간을 설정합니다. 키가 처음 만들어졌을 때만 만료 시간이 설정되므로 요청이 들어올 때마다 윈도가 늘어나지 않습니다.

Redis TestContainers, JUnit 5, AssertJ를 사용하는 테스트 방법도 나옵니다. 한도 이내 요청은 허용되고, 초과 요청은 거부되며, 윈도가 만료되면 카운터가 초기화됩니다. 클라이언트마다 카운터가 독립적이고 거부된 요청은 카운터에 더해지지 않는지도 확인합니다. 카운터를 읽고 한도를 확인하는 단계는 MULTI/EXEC 트랜잭션 밖에서 실행되므로 동시에 들어온 요청들이 함께 한도를 넘길 수 있습니다. 한도를 더 엄격하게 지키려면 Lua를 사용하거나 WATCH와 재시도를 함께 사용해야 합니다.

## [How JVM handles exceptions](https://foojay.io/today/how-jvm-handles-exceptions/)

foojay.io의 이 글은 Java 가상 머신(JVM)이 바이트코드 수준에서 예외를 처리하는 방식을 설명합니다. 메서드에는 예외 테이블이 있을 수 있습니다. 각 행에는 보호하는 명령어 범위(from, to), 예외 처리를 위해 이동할 위치(target), 잡을 예외 타입이 들어갑니다. "any"는 모든 예외 타입을 처리한다는 뜻입니다. athrow 명령을 만나면 JVM은 피연산자 스택에서 예외 객체를 꺼내 이 테이블에서 알맞은 처리기를 찾습니다. 처리기를 찾지 못하면 호출 스택의 프레임을 거슬러 올라갑니다. 호출 체인 어디에서도 예외를 잡지 못하면 미처리 예외 처리 단계를 거친 뒤 실행 중인 스레드가 종료됩니다.

저자는 컴파일러가 try-catch-finally 구문을 어떻게 바이트코드로 바꾸는지도 분석합니다. 예제에서는 정상 실행 경로에도 finally 코드가 들어 있고, try나 catch에서 예외가 발생하면 "any" 항목이 제어 흐름을 finally로 보냅니다. 예외가 던져졌을 때 실제로 어떤 일이 일어나는지 이해하고 싶은 독자에게 도움이 되는 글입니다.

## [Database Sharding Explained](https://architecturenotes.co/p/database-sharding-explained)

Architecture Notes의 글은 데이터베이스 서버 한 대로 부하를 감당하기 어려울 때 여러 서버로 데이터를 나누는 샤딩을 설명합니다. 저자는 샤딩에 앞서 더 단순한 방법을 검토하라고 권합니다. 뚜렷한 병목이 없다면 그대로 두거나, 하드웨어를 수직으로 확장하거나, 데이터를 복제해 읽기 처리 능력을 높일 수 있습니다. 검색에는 Elasticsearch, 큰 파일에는 S3처럼 용도에 맞는 시스템으로 일부 데이터를 옮기는 방법도 있습니다.

이어서 글은 세 가지 샤딩 방식을 소개합니다. 키를 해시하는 방식은 데이터를 고르게 분산하지만 다시 나누기 어렵습니다. 값의 범위로 나누는 방식은 조회 테이블이 필요하고 특정 샤드에 부하가 몰리지 않도록 분포가 고른 키를 골라야 합니다. 관계에 따라 나누는 방식은 관련 데이터를 같은 샤드에 둡니다. 저자는 샤드 키의 역할을 설명하고 논리 샤드와 물리 샤드를 구분합니다. 원자성을 보장해야 할 때 여러 샤드에 걸친 트랜잭션을 조정하는 방법으로 2단계 커밋도 소개합니다. 여기에는 추가 쓰기 비용과 상당한 복잡성이 따릅니다. 핵심 메시지는 샤딩이 규모 확장에 도움이 되지만, 그 대가로 운영 부담이 매우 커진다는 것입니다.

## [Protecting your time from predators in large tech companies](https://www.seangoedecke.com/predators/)

Sean Goedecke는 대형 기술 기업에서 일하는 유능한 엔지니어들에게 끊임없이 남의 시간을 차지하려 드는 사람들을 경계하라고 합니다. 저자는 이들을 "포식자"라고 부릅니다. 대표적으로 다른 부서의 제품 관리자가 공식 우선순위 결정 절차를 피해 개인 메시지로 "잠깐 고쳐 달라"고 부탁합니다. 역량이 부족한 엔지니어가 스스로 배우는 대신 반복적으로 도움을 요청하며 남의 노력을 쓰고도 그 기여를 인정하지 않는 경우도 있습니다.

저자는 요청하는 쪽의 수고는 거의 들지 않으면서 받는 쪽에 많은 일이 생기는 불균형한 요청을 알아보고, 요청에 들어간 수고에 비례해 대응하라고 권합니다. 요청을 개인 메시지에서 공개 채널로 옮기면 기여를 인정받고 관리자도 상황을 파악할 수 있습니다. 정당한 요청은 구분해야 합니다. 관리자, 부하 직원, 업무를 배우는 신입 엔지니어를 돕는 일은 여전히 자신의 책임입니다. 무엇보다 프로젝트를 완수하는 것이 본업이라는 점을 기억하라고 합니다.

## [How to improve your WFH lighting to reduce eye strain](https://rustle.ca/posts/articles/work-from-home-lighting)

rustle.ca의 이 글은 재택근무 중 눈의 피로를 줄이는 조명 배치법을 소개합니다. 저자는 주요 원인 세 가지를 꼽습니다. 첫째는 눈에 띄지 않는 화면의 깜박임입니다. 화면 밝기를 낮췄거나 화면이 유일한 광원일 때 특히 문제가 됩니다. 둘째는 창으로 들어오는 눈부신 햇빛이나 밝기가 고르지 않은 방처럼 명암 차가 큰 환경입니다. 셋째는 같은 거리를 너무 오래 보는 습관입니다. 마지막 원인에 대해 저자는 20/20/20 규칙을 제안합니다. 20분마다 약 20피트(약 6m) 떨어진 물체를 최소 20초 동안 바라보는 방법입니다.

구체적으로는 자연광을 최대한 활용하되 햇빛을 완전히 가리는 대신 얇은 커튼으로 고르게 퍼지게 하라고 권합니다. 방 여러 곳에 간접 조명을 두어 어두운 곳을 줄이고, 밝기를 조절할 수 있으며 깜박이지 않고 연색 지수(CRI)가 높고 색온도가 약 2700K인 따뜻한 전구를 고릅니다. 책상 조명이나 모니터 뒤 간접 조명은 화면과 비슷한 밝기로 맞춥니다.

## [Working fast and slow](https://www.seangoedecke.com/working-fast-and-slow/)

Sean Goedecke는 생산성의 기복을 고쳐야 할 문제로 보지 않고, 의식적으로 두 가지 상태에 맞춰 일합니다. 집중력이 높을 때는 복잡한 일도 쉽게 풀리므로 영향이 큰 작업에 힘을 쏟고 방해 요소를 최대한 줄이며 몇 시간씩 연달아 일할 수 있습니다. 이 상태에서는 한정된 에너지를 소모하므로 회복할 시간이 필요합니다.

집중력이 떨어질 때는 쉬운 작업을 처리하거나 pull request를 검토하거나 다른 프로젝트를 지원합니다. 저자는 집중이 안 될 때 어려운 일을 억지로 하면 오류가 생기고, 이를 고치는 데 기다리는 것보다 더 많은 비용이 든다고 말합니다. 머리가 아플 수도 있습니다. 여유로운 시기와 온 힘을 쏟아야 하는 중요한 프로젝트가 번갈아 오는 대형 기술 기업의 자연스러운 업무 흐름에도 맞는 방식입니다.

## Bonus

### Bonus #1: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Top Strategies to Reduce Latency](https://substack-post-media.s3.amazonaws.com/public/images/fe9062b4-fd0e-4530-8e20-eea854b8490e_2250x2814.png)
![The Ultimate API Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/9c309ad3-78a8-4511-a6f2-e69c06d5c500_1280x1566.gif)
![10 Essential Components of a Production Web Application](https://substack-post-media.s3.amazonaws.com/public/images/a44f9f4b-193d-484e-bbf1-169751104380_1280x1568.gif)
![How do we design effective and safe APIs?](https://substack-post-media.s3.amazonaws.com/public/images/d5155be3-163d-479c-a75e-632e0f98dd36_3006x3453.jpeg)
![Code First v.s. API First](https://substack-post-media.s3.amazonaws.com/public/images/aad520f5-00d9-4606-af4b-fdb5d1ac63c4_1600x1483.png)
![Oauth 2.0 Explained With Simple Terms](https://substack-post-media.s3.amazonaws.com/public/images/bb375f63-bf06-4956-b3a3-914fd6aa2d91_1280x1664.jpeg)
![Session, Cookie, JWT, Token, SSO, and OAuth 2.0 Explained in One Diagram](https://substack-post-media.s3.amazonaws.com/public/images/c1155e03-c3dc-4192-8e05-e6b87dc6a574_1280x1664.gif)

### Bonus #2: 그 밖의 흥미로운 링크

- [Self-hosted Alternatives to Popular Software](https://openalternative.co/self-hosted)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
