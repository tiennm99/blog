---
title: "Newsletter #72"
date: 2025-12-15
tags: ["AI-Assisted", "Newsletter", "Compilers", "System Design", "Replication", "DDD", "Software Architecture"]
categories: ["Newsletter"]
---

*Newsletter #72를 즐겨 주세요.*

## [The Easiest Way to Build a Type Checker](https://jimmyhmiller.com/easiest-way-to-build-type-checker)

Jimmy Miller는 Hindley-Milner와 알고리즘 W에 관한 자료를 읽고도 타입 검사기가 실제로 어떻게 구현되는지 이해하기 어려웠다고 합니다. 양방향 타입 검사를 접하면서 비로소 이해했습니다. 핵심은 작업의 방향을 둘로 나누는 것입니다. `infer`는 식의 타입을 추론하고, `check`는 식이 예상 타입과 일치하는지 확인합니다. 이렇게 구현을 단순화하는 대신 약간의 타입 표기가 필요하지만, 보통 함수 정의에만 붙이면 되고 지역 변수는 자동으로 추론합니다. 저자는 숫자, 문자열, 함수, 함수 호출, `let`, 블록을 지원하는 작은 언어에 대해 약 100줄의 TypeScript로 구현한 타입 검사기를 보여 줍니다.

글은 구현의 각 부분을 설명합니다. 추상 구문 트리(AST)를 쓰면 프로그램을 문자열보다 쉽게 순회할 수 있습니다. 컨텍스트는 변수 이름을 타입에 대응시키는 `Map`이며, 새 함수나 블록으로 들어갈 때마다 복사합니다. 덧셈을 추가하는 예에서는 `infer`와 `check`가 가장 단순한 경우에 도달할 때까지 서로 어떻게 재귀 호출하는지 보여 줍니다. 완성된 검사기와는 거리가 있지만, 어려운 학술 논문부터 읽지 않고도 직접 기능을 추가하며 타입 시스템을 이해할 수 있는 출발점입니다.

## [Deprecation](https://abseil.io/resources/swe-book/html/ch15.html)

『Software Engineering at Google』의 15장은 오래된 시스템을 계획적으로 폐기하는 일을 다룹니다. 전제는 코드가 자산이라기보다 부담이라는 것입니다. 모든 시스템에는 운영비와 유지보수 비용이 들고, 기능이 비슷한 대체 시스템을 마련한 뒤에도 두 시스템을 함께 유지하면 복잡성이 늘고 새 시스템의 발전이 더뎌집니다. 다만 오래됐다는 사실만으로 폐기할 이유가 되지는 않습니다. 조직은 감당할 수 있는 만큼만 폐기 대상으로 삼고 끝까지 진행해야 합니다.

저자들은 폐기가 어려운 이유를 설명합니다. 하이럼의 법칙에 따라 사용자는 보장되지 않은 동작에 의존합니다. 새 시스템은 기존 시스템과 완전히 같기 어렵고, 엔지니어는 자신이 작성한 코드에 애착을 느끼며, 정리 작업에 필요한 자원을 요청해도 설득하기 어렵습니다. Google은 권고 수준의 사용 중단과 기한이 정해진 강제 폐기를 구분합니다. 책임자를 명확히 정하고, 일정을 세우고, 마이그레이션을 지원하며, 정적 분석과 대규모 코드 변경 등의 수단으로 새로운 사용을 막는 것도 중요합니다. 개발자가 얻을 교훈은 처음부터 부분별 교체가 가능하게 설계하고, 전체를 다시 쓰기보다 기존 시스템을 점진적으로 개선하는 것입니다.

## [16 Replication Concepts Every Software Engineer Should Know (Simple Guide for 2026)](https://designgurus.substack.com/p/16-replication-concepts-every-software)

Arslan Ahmad는 대규모 시스템의 신뢰성, 속도, 내결함성을 높이는 복제 개념 16가지를 실제 사례와 함께 설명합니다. 먼저 세 가지 모델을 소개합니다. 단일 리더 복제에서는 한 노드가 모든 쓰기를 받습니다. 다중 리더 복제는 여러 지역을 아우르는 애플리케이션에 적합하지만 충돌을 처리해야 합니다. Dynamo 같은 리더 없는 복제에서는 어느 노드에서나 쓰기를 받을 수 있습니다. 이어 동기, 비동기, 반동기 복제를 다루며 데이터 내구성과 지연 시간 사이의 절충을 보여 줍니다. 예를 들어 은행은 복제본이 거래를 확인할 때까지 기다리고, 소셜 네트워크는 다른 지역에 사진이 몇 초 늦게 표시되는 것을 감수합니다.

후반부에서는 읽기와 쓰기의 쿼럼(예를 들어 복제본 다섯 개 중 세 개의 확인이 필요함), 복제 지연과 오래된 값을 읽을 위험, 주 노드 장애 시 장애 조치, 지리적으로 분산된 복제, 읽기 복구(read repair)와 힌티드 핸드오프(hinted handoff) 같은 자동 복구 기법을 설명합니다. 개발자가 평소 사용하는 분산 데이터베이스 내부에서 어떤 일이 일어나는지 파악하기 좋은 간결한 입문 자료입니다.

## [50 System Design Concepts for Beginners in 90 Minutes [2026 Edition]](https://designgurus.substack.com/p/50-system-design-concepts-for-beginners)

Arslan Ahmad는 처음 배우거나 면접을 준비하는 사람을 위해 시스템 설계의 주요 개념 50가지를 한 편에 정리합니다. 각 개념은 짧은 설명과 쉽게 그려 볼 수 있는 예를 곁들입니다. 기초는 수직·수평 확장, CAP·PACELC 정리, ACID와 BASE, 처리량과 지연 시간, 암달의 법칙, 강한 일관성과 최종 일관성, 상태 저장형과 무상태 아키텍처, 모놀리스·마이크로서비스·서버리스 간 선택을 다룹니다.

이어 네트워크와 통신(로드 밸런싱, CDN, gRPC와 REST), 데이터 저장(샤딩, 복제, 인덱싱), 회로 차단기·재시도·멱등성 같은 신뢰성 패턴, 캐시 전략, 메시지 큐, 추적과 SLI/SLO를 통한 관측 가능성, OAuth, TLS, 제로 트러스트 등 보안 개념을 다룹니다. 모든 선택에는 절충이 따르므로 설계자는 각 방식의 장단점을 이해한 뒤 실제 문제에 맞춰 골라야 합니다. 좋은 시스템 중에도 모놀리스에서 시작해 필요해졌을 때만 마이크로서비스로 나누는 사례가 많습니다.

## [DDD: A Toolbox, Not a Religion](https://threedots.tech/episode/ddd-toolbox-not-religion)

No Silver Bullet 팟캐스트에서 Three Dots Labs의 Miłosz와 Robert는 유망하게 출발한 소프트웨어 프로젝트가 아무도 손대기 싫은 레거시 코드로 바뀌는 이유를 이야기합니다. 새 기능이 초기 설계와 멀어지는데도 모델을 다시 설계하는 대신 계속 땜질하기 때문입니다. 두 사람은 대부분의 실패가 기술적 난관보다 비즈니스 복잡성을 잘못 다룬 데서 온다고 봅니다. SaaS 앱에 쓰는 기술은 대체로 비슷하며, 기업마다 차이를 만드는 것은 그들이 서비스를 제공하는 분야이기 때문입니다.

두 사람은 도메인 주도 설계(DDD)를 종교가 아닌 도구 상자로 봅니다. 패턴을 모두 적용할 필요 없이 당면한 문제에 맞는 것만 고르면 됩니다. 실제 기능도 없는데 프레임워크나 플랫폼을 몇 달씩 만드는 등 존재하지 않는 문제를 푸는 일을 경고합니다. 제네릭을 쓰는 메시징 프레임워크를 만들다 게임 잼을 끝내지 못한 경험도 들려줍니다. 데이터 스키마를 설계하기에 앞서 비즈니스 모델을 이해하고, 전술 패턴을 쓰지 않더라도 핵심 도메인과 모듈 경계를 정의하는 전략 패턴은 적용하라고 조언합니다. Miłosz의 요약대로 DDD는 ‘자신이 일하는 분야를 이해한 뒤 코드로 잘 모델링하는 일’입니다.

### Bonus

**이미지:**
![Saga Pattern Demystified: Orchestration vs Choreography](https://substackcdn.com/image/fetch/$s_!lwoL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb1ec5785-ad8a-4350-b07d-005f7b04b1f1_2250x2624.png)
![Virtualization vs. Containerization](https://substackcdn.com/image/fetch/$s_!SfCa!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F55ac4874-04fc-4ea7-a083-bde8f6f99cf5_2360x2960.png)
![5 REST API Authentication Methods](https://substackcdn.com/image/fetch/$s_!zlUS!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F156acc80-7588-4fc1-8f43-7fa1458d646c_2360x2770.png)
![What is a Firewall?](https://substackcdn.com/image/fetch/$s_!CYiE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5eb76d35-fba8-48de-84d1-228060740d89_2360x2960.png)
![Modem vs. Router](https://substackcdn.com/image/fetch/$s_!fKIx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7278af0a-b8cb-4b72-bd48-341e92286b1b_2360x2960.png)
![A Guide to Service Mesh Architectural Pattern](https://substackcdn.com/image/fetch/$s_!zdVq!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60a16dc3-e973-4d2d-a0c2-7d426d5fe6c9_2250x2624.png)
![What is a REST API?](https://substackcdn.com/image/fetch/$s_!Q7Mr!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F73400113-5bd5-4c40-a7e3-7346fb229256_3000x3900.jpeg)
![How Java HashMaps Work?](https://substackcdn.com/image/fetch/$s_!Phtx!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7dce573-ac95-46cc-a80d-62f80e6f0602_800x989.jpeg)
![Virtualization Explained: From Bare Metal to Hosted Hypervisors](https://substackcdn.com/image/fetch/$s_!1-F-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F473c684e-3c14-44c1-9889-97fef9caef15_2360x2960.png)
![Must-Know System Performance Strategies](https://substackcdn.com/image/fetch/$s_!yDvA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa3c9b76d-b1b9-4284-a64e-16faa832544e_2250x2624.png)
![Apache Kafka vs. RabbitMQ](https://substackcdn.com/image/fetch/$s_!_5Is!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6ebf5287-65fa-4db7-8490-54792fd1886c_2360x2920.png)
![The HTTP Mindmap](https://substackcdn.com/image/fetch/$s_!1Hk2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fced11d9e-ce25-439e-9a56-4ccf37c1854f_2360x2770.png)
![How DNS Works](https://substackcdn.com/image/fetch/$s_!hn6T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa0f70b08-6fa9-4413-9bd4-0571f99dba60_2360x2664.png)
![Can a web server provide real-time updates?](https://substackcdn.com/image/fetch/$s_!Sny4!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7911abd9-06ce-48f4-98c5-c3305b752fb7_800x1142.jpeg)

**동영상:**
[How Does a URL Shortener Work?](https://www.youtube.com/watch?v=HHUi8F_qAXM)

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했습니다.*
