---
title: "Newsletter #39"
date: 2025-07-29
tags: ["AI-Assisted", "Java", "Interview", "Prompt Engineering", "MCP", "PostgreSQL", "Refactoring"]
categories: ["Newsletter"]
---

*Newsletter #39를 즐겨 주세요.*

## [100+ Senior Java Developer Interview Questions and Answers – 2025 Edition](https://dev.to/haraf/100-senior-java-developer-interview-questions-and-answers-2025-edition-4f6n)

DEV Community의 이 글은 2025년 시니어 Java 개발자 면접을 위한 질문과 답변 100개 이상을 다섯 주제로 나누어 정리합니다. Core Java는 25문항으로, 멀티스레딩과 동시성(데드락, `volatile` 키워드), 컬렉션과 내부 구현, 객체 지향 원칙, 메모리 관리(가비지 컬렉션, 힙 구조), 함수형 인터페이스나 스트림, `Optional` 같은 Java 8 이후 기능을 고르게 다룹니다. Spring Boot와 마이크로서비스도 25문항입니다. 자동 구성, 빈의 수명 주기, 서비스 간 통신(REST, gRPC, 메시지 큐), JWT와 OAuth2 및 역할 기반 인가를 활용한 보안, Sleuth, Zipkin, Prometheus 같은 모니터링 도구, 배포와 장애 복구 전략을 다룹니다.

나머지 세 부분은 디자인 패턴(Singleton, Factory, Strategy, Builder, Observer, Proxy, Adapter) 20문항, 알고리즘과 자료 구조(복잡도, 정렬, 탐색, 그래프 순회, 트라이, LRU 캐시) 15문항, SQL과 데이터베이스(JOIN, 정규화, 인덱스, ACID 속성, 분산 시스템의 일관성) 15문항으로 구성됩니다. 질문이 단순한 문법보다 실제 상황에 초점을 맞춘다는 점이 돋보입니다. 시니어 역할을 준비하는 주니어 개발자가 어떤 지식이 부족한지 파악하기에 좋은 자료입니다.

## [The Prompt Engineering Playbook for Programmers](https://addyo.substack.com/p/the-prompt-engineering-playbook-for)

Google의 Addy Osmani는 AI 코딩 도우미와 일할 때 효과적인 프롬프트를 작성하는 방법을 일곱 가지 원칙으로 정리합니다. 언어, 프레임워크, 오류 메시지, 예상 동작 등 필요한 맥락을 제공하고, 목표를 구체적으로 밝히며, 큰 작업을 나눕니다. 입출력 예시를 주는 퓨샷 프롬프팅(few-shot prompting)을 활용하고, 코드 리뷰어나 보안 전문가 같은 역할을 AI에 부여합니다. 대화를 여러 번 주고받으며 다듬고, 코드도 간결하게 유지하고 이름을 명확하게 붙입니다. 저자는 제공한 정보 외에는 AI가 프로젝트에 대해 아무것도 모른다고 가정하라고 권합니다. 디버깅할 때는 "코드가 X를 해야 하는데 입력 Z를 받으면 Y를 합니다"라고 설명하는 방식이 유용합니다. 글의 예제에서는 오류 메시지, 샘플 데이터, 예상 결과를 포함한 프롬프트로 AI가 루프의 오프바이원 오류를 바로 찾아냈습니다.

리팩터링할 때는 "이 코드를 리팩터링해 줘"라고만 하기보다 가독성 개선, 속도 향상, 중복 제거, 기존 오류 메시지 유지처럼 목표를 명확히 밝힙니다. 새 기능은 큰 틀을 먼저 세운 뒤 단계별로 만듭니다. 예를 들어 컴포넌트의 뼈대를 만들고 상태를 추가한 다음 마지막에 API를 통합합니다. 너무 포괄적인 프롬프트를 쓰거나, 여러 요청을 한꺼번에 맡기거나, 성공 기준을 밝히지 않는 일이 흔한 실수입니다. Osmani는 AI를 매우 주의 깊은 주니어 개발자처럼 대하라고 조언합니다. 명확히 안내하고 인내심을 갖고 반복하며, 설명 능력을 활용해 문제를 해결하는 동시에 더 배울 수 있습니다.

## [Why Your AI Coding Assistant Keeps Doing It Wrong, and How To Fix It](https://blog.thepete.net/blog/2025/05/22/why-your-ai-coding-assistant-keeps-doing-it-wrong-and-how-to-fix-it/)

Pete Hodgson은 "AI가 코드를 잘 쓰는가?"라는 논쟁보다 AI가 어떤 일을 잘하고 어떤 일을 맡기지 말아야 하는지 묻는 편이 낫다고 봅니다. AI 도우미는 시니어 엔지니어 수준으로 구현하면서도 설계는 초보자처럼 결정합니다. 코드베이스와 팀 규칙, 업무 맥락에는 깜깜해 늘 "근무 첫 시간"인 팀원 같기도 합니다. 저자는 두 축으로 평가하는 매트릭스를 제시합니다. 첫째는 해법의 범위입니다. 기능 플래그를 제거하는 일처럼 뻔한 방법 하나뿐인 좁은 작업부터, 여러 사진 업로드를 지원하는 일처럼 합리적인 방법이 여럿인 넓은 작업까지 있습니다. 둘째는 필요한 맥락입니다. 팀의 암묵지에 의존하는지, 그 맥락을 명시적으로 제공할 수 있는지 봅니다. 해법의 범위가 좁고 맥락이 충분할 때 AI는 가장 잘합니다. 가능한 해법이 너무 많으면 그중 "표준적인" 방식을 고르기 어렵기 때문입니다.

저자는 두 가지 개선 방향을 제시합니다. 해법의 범위를 좁히려면 AI가 스스로 계획을 세우게 하기보다 진행 방법을 구체적으로 지시하고 문제를 더 작은 단계로 나눕니다. 맥락을 보충하려면 프롬프트에 정보를 명시하거나 도구의 메모리 기능과 규칙을 사용합니다. AI가 코드베이스를 검색하고 문서를 읽으며 MCP 서버로 데이터베이스 스키마나 티켓 관리 시스템에 연결할 수 있게 하는 방법도 있습니다. AI가 스스로 적응하기를 기대하기보다 AI의 강점에 맞게 일을 구성하라는 결론입니다.

## [Why AI Agents Need a New Protocol](https://glama.ai/blog/2025-06-06-mcp-vs-api)

Glama.ai의 이 글은 AI 에이전트에 기존 HTTP API만으로는 부족하고 Model Context Protocol(MCP)이 필요한 이유를 설명합니다. 출발점은 HTTP API가 AI 에이전트가 아니라 사람인 개발자와 브라우저 애플리케이션을 위해 발전해 왔다는 것입니다. 각양각색인 API를 기존 형태 그대로 기술하는 OpenAPI와 달리, MCP는 프로토콜 계층에서 일관성을 요구합니다. 저자는 문서를 더 잘 쓰는 것만으로 일관성 부족을 해결할 수 없다고 봅니다. 차이점은 다섯 가지입니다. MCP는 정적 문서에 의존하지 않고 런타임에 서버 기능을 조회할 수 있습니다. API를 쓰는 모델은 HTTP 요청을 직접 작성하며 잘못된 경로나 매개변수를 지어내기 쉽습니다. MCP에서는 모델이 도구를 고르면 내부 코드가 결정론적으로 동작합니다. MCP는 양방향 통신을 핵심 기능으로 다룹니다. 작업이 여러 엔드포인트에 흩어지는 대신 도구 하나가 사용자 작업 하나를 온전히 담당합니다. MCP는 네트워크 계층 없이 stdio를 사용하는 로컬 프로세스로도 실행할 수 있습니다.

표준화의 장기적인 장점도 있습니다. 모델은 수천 가지 API 변형을 배우는 대신 통일된 패턴 하나만 익히면 됩니다. 저자는 API와 MCP를 함께 쓰자고 결론짓습니다. 개발자용 API를 유지하고 AI 에이전트용 통합 계층으로 MCP를 추가합니다.

## [Understanding logical replication in Postgres](https://www.springtail.io/blog/postgres-logical-replication)

Springtail의 CTO Garth Goodson은 PostgreSQL의 논리 복제(logical replication), 즉 물리적 데이터 블록 대신 논리적 변경 단위로 데이터를 복제하는 방식을 설명합니다. 기반은 Write-Ahead Log(WAL)입니다. 모든 변경은 데이터 파일에 쓰기 전에 로그에 기록되고 각 레코드에는 고유한 Log Sequence Number(LSN)가 붙습니다. 원본에서 publication을 선언해 복제할 테이블이나 스키마를 선택하고, 대상에서 subscription을 만들어 해당 publication을 받습니다. 복제 슬롯은 어떤 WAL 레코드를 보냈고 수신 확인을 받았는지 추적합니다. 복제본이 확인한 위치보다 오래된 WAL만 해제할 수 있습니다. 데이터 손실을 막는 데 도움이 되지만 디스크 사용량을 감시해야 합니다. 끝으로 논리 디코딩과 출력 플러그인은 WAL에 있는 변경 사항을 처리하기 쉬운 형식으로 변환합니다. 기본 플러그인 pgoutput은 실제 변경 사항을 담은 XLogData와 연결을 유지하는 KeepAlive, 두 종류의 메시지를 보냅니다.

논리 복제는 고가용성, 읽기 쿼리 부하 분산, 장애 복구에 유용하며, 기본 서버에 영향을 주지 않고 분석 쿼리를 실행하는 데도 쓸 수 있습니다. 스키마, 인덱스, 시퀀스 변경 같은 DDL 작업을 자동으로 복제하지 않고, 데이터 양이 많을 때는 물리 복제보다 느리며 설정과 운영 부담이 더 큽니다. UPDATE와 DELETE를 복제하려면 테이블에 기본 키나 알맞은 복제 식별자(replica identity)가 필요합니다. REPLICA IDENTITY FULL을 대안으로 사용할 수 있습니다.

## [One Man Armies](https://quarter--mile.com/One-Man-Armies)

Quarter Mile의 짧은 글은 사람마다 생산성이 믿기 어려울 만큼 다르다는 관찰로 시작합니다. 팀 전체와 500만 달러가 없으면 불가능하다고 여긴 일도 열과 성의를 다한 한 사람이 해내는 경우가 있습니다. 저자는 거의 혼자 또는 완전히 혼자 수행한 프로젝트들을 예로 듭니다. Eric Barone은 4년 반 동안 주 70시간씩 Stardew Valley를 만들었고, Markus Persson은 2년 동안 Minecraft를 작성했습니다. John Resig는 jQuery를, Chris Sawyer는 Rollercoaster Tycoon을 만들었습니다. Chris Hunt는 롤플레잉 게임 Kenshi에 12년을 들였고, Linus Torvalds는 Linux를 시작했으며, Donald Knuth는 아직 완성되지 않은 *The Art of Computer Programming* 시리즈를 집필했습니다. 사례는 소프트웨어에 그치지 않습니다. Ada Lovelace의 최초 컴퓨터 프로그램, Einstein의 일반 상대성 이론, Antoni Gaudí가 40년 넘게 매달린 Sagrada Familia 성당, Marie Tharp가 만든 최초의 과학적 대서양 해저 지도, Karlheinz Stockhausen이 작곡한 약 30시간 길이의 오페라 일곱 편으로 이루어진 *Light*도 있습니다.

저자는 교훈을 독자가 스스로 생각하게 두면서 한 가지를 짚습니다. 한 사람이 일반 상대성 이론, 성당 전체, 29시간짜리 오페라, 10억 달러 규모의 게임을 만들어 낼 수 있다면, 크고 터무니없어 보이는 아이디어도 그리 무리한 목표는 아닐 수 있습니다. 충분히 마음이 간다면 시도할 가치가 있습니다.

## [What's the relationship between developer seniority and code refactoring?](https://rdel.substack.com/p/rdel-96-whats-the-relationship-between)

RDEL(Research-Driven Engineering Leadership) 뉴스레터에서 Lizzie Matusov는 개발자의 경력 수준과 코드 리팩터링 사이의 관계를 다룬 연구를 요약합니다. 연구진은 GitHub의 오픈 소스 Java 프로젝트 800개를 분석해 커밋 111,884건에서 리팩터링 작업 70만 건 이상을 추출했습니다. 개발자별 커밋 비율(Developer Commit Ratio)로 경력 수준을 측정하고, 머신러닝 모델로 리팩터링 동기를 분류했습니다. 기여도가 상위 5%인 개발자는 평균 11.14회 리팩터링을 했고 나머지는 평균 3.57회였습니다. 상위 그룹은 더 다양한 리팩터링 기법을 사용했습니다. 리팩터링 대부분은 코드 품질 개선만을 위한 작업보다 기능 구현과 버그 수정에서 나왔으며, 동기는 경력 수준에 따라 달라지지 않았습니다. 경력 수준이 가장 높은 사람이 경험이 적은 사람보다 리팩터링을 덜 기록했다는 점이 눈에 띕니다.

글은 엔지니어링 팀을 이끄는 사람에게 세 가지를 제안합니다. 첫째, 페어 프로그래밍과 공동 설계 원칙을 통해 모든 경력 단계의 구성원이 리팩터링에 참여하도록 장려합니다. 둘째, 회고와 승진 기준에서 리팩터링을 인정해 이 작업이 드러나게 합니다. 셋째, 커밋 메시지에 간단한 안내를 넣고 경력에 관계없이 적용되는 리뷰 가이드를 마련해 기록 방식을 표준화합니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
