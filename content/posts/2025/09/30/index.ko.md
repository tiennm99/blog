---
title: "Newsletter #57"
date: 2025-09-30
tags: ["AI-Assisted", "Agentic AI", "Career", "Monorepo", "Distributed Systems", "Code Quality", "Java"]
categories: ["Newsletter"]
---

*~~이번 글은 [Claude Code Router](https://github.com/musistudio/claude-code-router)와 [iFlow Platform](https://platform.iflow.cn/docs/api-mode)에서 실행한 `qwen3-coder` 모델로 작성했어요.~~ Newsletter #57을 즐겨 주세요.*

## [Agentic AI has changed my career](https://medium.com/@elliotgraebert/agentic-ai-has-changed-my-career-2c6e3dd29708)

Skydio의 엔지니어링 책임자 Elliot Graebert는 너무 일찍 관리자가 된 탓에 경력 내내 코드를 거의 쓰지 않았다고 털어놓습니다. 약 4개월 전부터 회사의 드론 편대를 제어하는 수백만 줄 규모의 모노레포에서 "vibe coding"을 시작했고, 이제는 기여도 상위 5명에 들며 한 시간에 pull request를 최대 10건씩 보내기도 합니다. 저자는 두 방식을 구분합니다. Windsurf나 Cursor로 하는 vibe coding은 AI와 페어 프로그래밍을 하는 것과 비슷합니다. 반복 주기가 몇 초 단위라 계속 주의를 기울여야 합니다. 에이전트형 AI는 열정적인 인턴에게 일을 맡기는 것과 비슷합니다. 반복 주기가 몇 분 단위라 일이 끝났을 때 돌아오면 됩니다. 그는 편집기 하나로 작은 인터페이스 버그를 직접 고칠 때 0.5배 속도에서 시작했습니다. 어려운 버그 하나를 "여러 방향에서 공략"하려고 Gemini, Claude, GPT를 각각 별도 환경에서 병렬로 실행하자 1.5배가 됐습니다. 코드 규칙과 테스트 명령을 기록한 컨텍스트 파일(Windsurf Rules)을 만들고 AI가 막힐 때마다 조금씩 개선하면서 3배에 이르렀습니다.

속도가 10배로 뛴 것은 프롬프트에서 pull request까지 자동으로 처리하는 환경인 Coder Tasks에 두 가지 MCP 연동을 결합한 덕분입니다. GitHub로 이슈를 읽고 pull request를 만들어 CI와 Vercel 미리보기를 실행합니다. Playwright로는 AI가 브라우저를 직접 열어 버그를 재현하고 수정한 뒤 다시 확인합니다. 핵심 교훈은 사람이 답을 해 줄 필요 없는 피드백 루프가 있어야 에이전트형 AI가 성공한다는 것입니다. 그런 환경에서는 수십 개의 작업을 동시에 실행할 수 있습니다. 예를 들어 데이터 필터링 컴포넌트 마이그레이션 전체를 하루에 마쳤습니다. AI가 모든 문제를 스스로 해결하는 것은 아니므로 도구에 투자해야 한다고 강조합니다. 디자이너, 제품 관리자, 시험 비행 팀까지 제품에 직접 기여할 수 있다는 점이 가장 흥미롭다고 합니다.

## ~~[The Evolution Of Garbage Collectors From Javas CMS To ZGC And A JVM Vs Go Vs Rust Latency Shootout](https://codemia.io/blog/path/The-Evolution-of-Garbage-Collectors-From-Javas-CMS-to-ZGC-and-a-JVM-vs-Go-vs-Rust-Latency-Shootout)~~

~~메모리 관리는 프로그래밍에서 중요한 주제이며 특히 Java, Go, Rust 같은 언어에서 그렇습니다. 이 글은 Java의 전통적인 Concurrent Mark-Sweep(CMS)부터 현대적인 Z Garbage Collector(ZGC)까지 가비지 컬렉터(GC)가 발전한 과정을 살펴봅니다.~~

~~ZGC는 애플리케이션 일시 정지 시간을 줄인 큰 진전입니다. 힙 크기와 관계없이 정지 시간을 10ms 미만으로 유지하는 것이 목표입니다. CMS 같은 이전 세대 GC와 비교하면 성능에 큰 차이를 만듭니다.~~

~~글은 플랫폼별 지연 시간도 비교합니다.~~
~~- JVM(ZGC). GC 설계 개선으로 일시 정지 시간이 크게 줄어듭니다.~~
~~- Go. 동시 실행 알고리즘과 삼색 마킹으로 낮은 지연 시간을 유지하는 효율적인 GC를 구현합니다.~~
~~- Rust. 소유권 모델로 GC를 완전히 피하며 GC 비용 없이 예측 가능한 성능을 제공합니다.~~

~~**주요 내용:**~~
~~- ZGC는 애플리케이션 일시 정지 시간을 10ms 미만으로 줄입니다.~~
~~- Go는 효율적인 마킹 알고리즘으로 지연 시간을 낮게 유지합니다.~~
~~- Rust는 소유권 모델로 GC의 필요성을 없앱니다.~~
~~- 언어 선택은 성능과 사용자 경험에 큰 영향을 미칩니다.~~

## ~~[New in Java25: Generational Shenandoah GC is no longer experimental](https://theperfparlor.com/2025/09/14/new-in-java25-generational-shenandoah-gc-is-no-longer-experimental/)~~

Java 25에서는 Generational Shenandoah가 실험 단계를 벗어나 정식으로 운영 환경에 적용할 수 있게 됐습니다. Shenandoah는 Java 12에 등장한 저지연 가비지 컬렉터로 애플리케이션과 거의 동시에 실행됩니다. Java 24에서 실험 기능으로 처음 선보인 세대별 버전은 메모리를 젊은 객체와 오래된 객체를 위한 영역으로 나눕니다. 대부분의 객체가 "일찍 죽기" 때문에 오래 살아남는 객체를 불필요하게 다시 스캔하지 않아도 됩니다. 덕분에 성능이 좋아지고 메모리 사용량이 줄어듭니다.

Java 25에서는 기능을 안정화하고 여러 버그를 수정했습니다. 가비지 컬렉션 비용이 줄고 메모리 영역을 더 효율적으로 관리하며 도구와 로그도 개선됐습니다. 글에 따르면 이런 개선으로 Generational Shenandoah는 실제 애플리케이션에 쓸 만큼 성숙했으며, 활성화할 때 `-XX:+UnlockExperimentalVMOptions` 플래그도 더는 필요하지 않습니다. Java 가비지 컬렉션 최적화에서 중요한 진전입니다.

## [If all the world were a monorepo](https://jtibs.substack.com/p/if-all-the-world-were-a-monorepo?utm_source=tldrnewsletter)

Julie Tibshirani는 R의 중앙 패키지 저장소인 CRAN을 사용한 경험을 이야기합니다. CRAN은 업데이트를 받아들이기 전에 제출된 패키지뿐 아니라 그 패키지에 의존하는 모든 패키지도 검사합니다. 저자가 호환성을 깨는 API 변경을 담은 `grf` 2.0을 출시하려 하자, CRAN은 다운스트림 패키지인 `policytree`가 업데이트될 때까지 게시를 막았습니다. 처음에는 왜 다른 사람의 코드까지 신경 써야 하는지 이해하기 어려웠습니다. 시간이 지나면서 이것은 속도와 안정성의 절충에서 다른 지점을 택한 정도가 아니라, 소프트웨어를 유지보수할 때 발휘하는 "극단적인 공감"이라는 점을 깨달았습니다. 모노레포에서처럼 사용자의 코드도 라이브러리 작성자가 책임진다는 사고방식입니다.

저자는 Elasticsearch에서 일할 때와 비교합니다. 각 프로젝트가 알아서 업그레이드하게 두자 수천 개의 프로젝트가 몇 년 뒤에도 이전 버전에 머물렀습니다. Databricks의 대규모 마이그레이션을 보면서, 의존하는 코드까지 고치는 등 엔지니어링 팀이 처음부터 끝까지 책임질 때 완료율이 눈에 띄게 오른다는 점을 확인했습니다. R 패키지는 npm이나 PyPI 같은 생태계보다 API 일관성이 떨어지는 것을 감수하지만, 사용자는 의존성을 거의 어려움 없이 업데이트할 수 있습니다. 다른 생태계도 생각해 볼 만한 교훈입니다.

## [9 Software Architecture Patterns for Distributed Systems](https://dev.to/somadevtoo/9-software-architecture-patterns-for-distributed-systems-2o86?=&aid=recZm2jVus1yqUHWw)

이 글은 분산 시스템에서 자주 쓰이는 아키텍처 패턴 아홉 가지를 소개합니다. 실제 설계에 유용하고 시스템 설계 면접에도 자주 나옵니다. 통신 계열에는 Peer-to-Peer, API Gateway, Pub-Sub, Request-Response가 있습니다. Peer-to-Peer에서는 중앙 조정자 없이 노드끼리 직접 통신하며 파일 공유와 블록체인에 쓰입니다. API Gateway는 백엔드 서비스의 단일 진입점으로 마이크로서비스 아키텍처의 보안과 로드 밸런싱을 맡습니다. Pub-Sub는 브로커를 통해 메시지 발신자와 수신자를 분리하며 실시간 메시징, 이벤트 기반 시스템, IoT에 적합합니다. Request-Response에서는 클라이언트가 요청을 보내고 서버에서 그에 해당하는 응답을 받습니다. REST API와 웹 애플리케이션에서 일반적으로 쓰이며 동기 방식으로만 구현할 필요는 없습니다.

데이터 관리 및 처리 계열에는 Event Sourcing, ETL, Batching, Streaming Processing, Orchestration이 있습니다. Event Sourcing은 상태를 불변 이벤트의 연속으로 저장해 감사와 재생이 쉬우며 금융 시스템에서 흔히 쓰입니다. ETL(추출, 변환, 적재)은 여러 소스의 데이터를 데이터 웨어하우스로 모아 분석하고 이전하는 데 쓰입니다. Batching은 데이터를 묶어 한꺼번에 처리해 성능을 높입니다. Streaming Processing은 금융, IoT, 사이버 보안에 필요한 연속적인 데이터 흐름을 실시간으로 처리합니다. Orchestration은 중앙 조정자가 서비스 간 작업 흐름을 정리합니다. 각 패턴의 강점과 절충점을 이해하면 요구가 바뀌어도 신뢰할 수 있고 확장과 유지보수가 쉬운 시스템을 만들 수 있다고 저자는 설명합니다.

## [Sort Lines in Source Code](https://testing.googleblog.com/2025/09/sort-lines-in-source-code.html?=&aid=recV8wgDMqTb7Hwko)

Google Testing Blog의 Kyle Freeman은 "Tech on the Toilet"의 한 편을 각색한 글을 익숙한 상황으로 시작합니다. 설정 파일 마지막 줄에서 2인 플레이를 켰는데 게임을 실행해도 기능이 보이지 않습니다. `enable_two_players` 플래그가 서로 다른 값으로 두 번 선언됐고, 줄의 순서가 뒤섞여 있어 찾아보기 어려웠습니다. 정렬만 해도 중복된 두 줄이 나란히 놓여 문제를 바로 알아볼 수 있습니다. 목록과 소스 코드 줄을 정렬하면 읽기와 유지보수가 쉽고 버그를 예방하는 데 도움이 된다는 것이 요지입니다.

이를 자동화하는 도구로 keep-sorted([github.com/google/keep-sorted](http://github.com/google/keep-sorted))를 소개합니다. 정렬할 줄 앞뒤에 `keep-sorted start`와 `keep-sorted end` 주석을 추가하고 `keep-sorted [file1] [file2] ...`를 실행합니다. pre-commit에 연결해 커밋할 때마다 자동으로 실행할 수도 있습니다. 대소문자를 무시하거나 숫자, 접두사, 정규 표현식에 따라 정렬하는 옵션도 있습니다. 예를 들어 `by_regex`로 Go 배열을 각 줄 끝의 주석에 따라 정렬할 수 있습니다. 정렬하기 전에 의존성 로딩 순서처럼 기존 순서에 의미가 있는지 반드시 확인해야 합니다.

## [Rating 26 years of Java changes](https://neilmadden.blog/2025/09/12/rating-26-years-of-java-changes/)

Neil Madden은 1999년 Java 1.1.8부터 Java 25까지 26년간 Java를 써 온 경험을 돌아보며 언어와 핵심 라이브러리의 변화에 주관적인 점수를 매깁니다. 인터페이스, 그래픽, 가상 머신, GC는 제외했습니다. 높은 점수를 받은 기능 가운데 java.util.concurrent(10/10)는 설계가 좋아 기존 컬렉션 클래스 대신 쓰이고, try-with-resources(10/10)는 예외 처리를 훨씬 안전하게 해 줍니다. Records(10/10)는 "오래전에 나왔어야" 한다고 평가했고, UTF-8 기본값(10/10)은 수천 건의 문자 인코딩 오류를 한 번에 고쳤습니다. Generics(8/10)와 `var` 타입 추론(9/10)도 높은 점수를 받았습니다. Collections Framework는 4/10에 그쳤고, 람다는 스택 트레이스가 보기 어려워 4/10, switch 표현식은 반가운 작은 개선이라 6/10입니다.

반대로 API가 복잡한 NIO는 0/10을 받았습니다. Streams는 복잡하고 병렬 처리에 관해 과도하게 약속하며 리소스 누수를 일으키기 쉽다는 이유로 1/10에 그쳤고, 현대 Java의 가장 큰 실수 가운데 하나로 꼽혔습니다. 잘못 쓰기 쉬운 암호학 API도 1/10입니다. 최악은 Modules로, 큰 혼란을 일으켰는데 실질적인 이점은 적어 -10/10을 받았습니다. 가상 스레드는 유망하지만 아직 점수를 매길 만큼 검증되지 않았다고 봅니다. 글은 시간 기반 릴리스 주기, 패턴 매칭, 양자내성 암호도 언급한 뒤 독자에게 평가를 함께 토론하자고 제안하며 끝맺습니다.


## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Python vs Java](https://substack-post-media.s3.amazonaws.com/public/images/aa5ea98b-c832-429d-8e48-63f25b7feb5a_3000x3900.jpeg)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/4863d93c-ca2a-4b5a-b0b4-fe3621a6c184_2250x2920.png)
![Design Patterns Cheat Sheet](https://substack-post-media.s3.amazonaws.com/public/images/d6d04f12-2adc-4d8e-a9ca-2de16399066f_2250x3376.png)
![CI/CD Simplified Visual Guide](https://substack-post-media.s3.amazonaws.com/public/images/a370bb6a-82d3-45ad-b6f4-a2a9a4317402_800x1099.jpeg)
![How Apache Kafka Works?](https://substack-post-media.s3.amazonaws.com/public/images/5d9faeeb-3428-44c8-94fd-4b52fc287da3_3000x3900.png)
![Load Balancers vs API Gateways vs Reverse Proxy](https://substack-post-media.s3.amazonaws.com/public/images/45136e24-79ee-4c6d-a53a-89df6afebef6_3000x3900.png)
![Understanding Load Balancers: Traffic Management at Scale](https://substackcdn.com/image/fetch/$s_!4Uyj!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1a1213e2-86cb-4fa8-bf72-e37ffe0da44d_2250x2624.heic)

*전반적으로 내용이 간결해서 꽤 만족해요. Claude Code에 Claude 모델을 붙여 쓸 때의 80% 정도인 것 같은데, 무료라서 아주 마음에 들어요 :)))*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
