---
title: "Newsletter #15"
date: 2025-05-02
tags: [ "AI-Assisted", "Java", "LLMs", "GitHub Copilot", "Microservices", "Spring Boot", "Performance" ]
categories: [ "Newsletter" ]
---

*평소에는 하루에 글을 하나만 올리는 형식을 따릅니다. 그런데 요즘 글 쓰기를 미루다 보니 재미있는 글이 너무 많이 쌓였어요. 그래서 당분간은 잔꾀를 좀 부려 날짜를 거슬러 올리고, “쌓인 글을 다 소개할 수 있게” 더 자주 써 보려고 합니다. 예를 들면 오늘은 5월 10일인데 이 글은 5월 2일자로 씁니다. git 기록을 보면 바로 들통나요, 헤헤. Newsletter \#15를 즐겨 주세요.*

## [Here’s how I use LLMs to help me write code](https://simonwillison.net/2025/Mar/11/using-llms-for-code/)

Simon Willison은 대규모 언어 모델(LLM)의 도움으로 2년 넘게 코드를 작성한 경험을 정리합니다. LLM을 효과적으로 쓰는 것은 저절로 생기는 능력이 아니라 연습해야 하는 기술이라고 강조합니다. 저자는 LLM을 고급 자동 완성 도구로 봅니다. 지식의 빈틈을 메워 주지만 예상치 못한 실수도 하므로 사람이 계속 주도권을 가져야 합니다. 학습 데이터의 기준 시점도 중요합니다. 그 뒤에 라이브러리가 크게 바뀌었다면 프롬프트에 최신 예제를 넣어야 합니다. 대화의 맥락이 결정적이므로 기존 코드와 예제를 먼저 제공하거나, 프로젝트 전체를 불러올 수 있는 도구를 사용하라고 권합니다.

저자는 초기에는 LLM으로 라이브러리와 구현 방식을 조사합니다. 실제 코드를 작성할 때는 함수 시그니처와 명확한 요구 사항을 제시하고, 첫 결과를 바로 버리기보다 여러 차례 수정을 요청하며 구조를 다듬습니다. 직접 코드를 실행하고 테스트하는 과정은 필수입니다. 예로 Claude Code를 써서 커밋 내역을 모아 보여 주는 페이지를 약 17분 만에 0.61달러를 들여 만든 사례를 소개합니다. GitHub Actions 설정은 여전히 직접 해야 했습니다. 가장 큰 이점은 속도입니다. LLM은 예전에는 수고를 들일 만하지 않았던 프로젝트를 가능하게 하고, 개발자가 이미 가진 전문성을 더 넓게 활용하게 합니다.

## ~~[I use Cursor daily - here's how I avoid the garbage parts](https://www.nickcraux.com/blog/cursor-tips)~~

VS Code 기반으로 GPT-4 같은 대규모 언어 모델을 깊이 통합한 코드 편집기 Cursor를 매일 쓰며 얻은 경험을 소개합니다. 중요한 단축키, AI가 더 정확하게 답하도록 프롬프트를 쓰는 방법, 프로젝트의 전체 코드에 관해 채팅하는 기능의 활용법, 작업 흐름을 개선하고 사용자와 프로젝트마다 Cursor를 설정하는 요령이 나옵니다.

저자가 특히 강조하는 것은 도구에 맡겨 버리지 않고 사람과 AI가 잘 협력해 짧은 시간에 더 좋은 코드를 만드는 것입니다. Cursor가 처음인 사람과 이미 쓰고 있지만 더 효과적으로 활용하고 싶은 사람 모두에게 유용한 자료입니다.

## [Why Java endures: The foundation of modern enterprise development](https://github.blog/developer-skills/why-java-endures-the-foundation-of-modern-enterprise-development/)

GitHub Blog의 글은 1995년 Sun Microsystems에서 탄생한 Java가 거의 30년이 지난 뒤에도 엔터프라이즈 소프트웨어 개발의 토대인 이유를 설명합니다. 핵심은 “한 번 작성하면 어디서나 실행한다”는 원칙입니다. 코드를 한 번 작성하면 다시 컴파일하지 않고 여러 운영체제에서 실행할 수 있습니다. Java는 지금도 현대화되고 있습니다. 예를 들어 2024년 9월에 나온 Java 23은 초보자를 위해 문법을 단순화했고, 패턴 매칭과 record 클래스는 코드를 간결하고 유지보수하기 쉽게 만듭니다.

표준 라이브러리부터 Spring Boot, Hibernate 같은 프레임워크까지 생태계가 커서 흔히 쓰는 해결책을 개발자가 처음부터 만들 필요가 없습니다. Minecraft, Netflix, LinkedIn이 대표적인 사례입니다. AI 연구에서는 Python이 우세하지만 Java는 Uber의 Michelangelo처럼 대규모 배포에 강합니다. Deeplearning4j와 LangChain4j를 이용하면 기존 Java 시스템에 AI 기능을 더할 수 있습니다. 저자는 Java를 시장에서 여전히 수요가 높은 기술로 보며, 오래 유지할 수 있고 확장과 유지보수가 쉬운 코드를 중시하는 덕분에 그 입지가 이어질 것이라고 결론짓습니다.

## [Part 5: Implementing a Web UI using Vaadin and GitHub Copilot Agent Mode](https://itnext.io/part-5-implementing-a-web-ui-using-vaadin-and-github-copilot-agent-mode-563e74f131aa)

AI 통합 IDE로 Java 애플리케이션을 개발하는 Saeed Zarinfam의 연재 5편입니다. 저자는 VS Code에서 GitHub Copilot의 Agent Mode와 Claude 3.5 Sonnet으로 Spring AI를 사용하는 예제 프로젝트 Employee Assistance Chatbot의 웹 UI를 만듭니다. UI는 전부 Java로 웹 화면을 작성할 수 있는, 비교적 덜 알려진 Vaadin Flow로 구현합니다. Copilot Agent Mode가 실제로 어떻게 동작하는지 보여 주기 위해 사용한 단계와 프롬프트를 모두 기록합니다. 앞서 Spring Boot로 캐시 계층이 있는 REST 서비스를 무리 없이 구현하는 데 사용한 Windsurf의 Cascade 에이전트와도 비교합니다.

이번에는 저자가 Vaadin Flow에 익숙하지 않아, 사용자가 많지 않은 프레임워크를 다룰 때 LLM이 실제로 도움이 되는지 알아보는 실험이기도 합니다. 부제에서 시사하듯 답은 조심스럽습니다. LLM은 널리 쓰이지 않는 언어와 프레임워크에는 아직 잘 맞지 않으므로, 새로운 기술을 다룰 때 개발자가 AI에 전적으로 의존할 수는 없습니다.

## [Microservices vs. Monoliths: How to Choose the Right Architecture for Your Project](https://dev.to/jhonifaber/microservices-vs-monoliths-how-to-choose-the-right-architecture-for-your-project-2bep)

개발팀이 맞는 방향을 고를 수 있도록 모놀리스와 마이크로서비스를 비교합니다. 모놀리스에서는 UI, 비즈니스 로직, 데이터베이스 작업이 하나의 배포 단위에 있어 빌드, 테스트, 디버깅, 운영이 쉽습니다. 그러나 확장이 필요한 부분만 따로 확장할 수 없어 전체 시스템을 복제해야 합니다. 팀이 커지면 코드 병합 충돌이 잦아질 수 있고, 애플리케이션 전체에 같은 기술을 써야 하며, 작은 변경에도 모든 것을 다시 배포하므로 위험이 커집니다.

마이크로서비스는 애플리케이션을 각기 다른 비즈니스 기능을 담당하고 API로 통신하는 독립 서비스로 나눕니다. 필요한 서비스만 확장할 수 있고, 팀이 자율적으로 일하며 서비스별로 기술을 선택할 수 있습니다. 서비스 분리는 장애를 격리하는 데 도움이 되지만 의존 서비스로 장애가 전파되지 않는다고 보장하지는 않습니다. 대신 오케스트레이션, 모니터링, 서비스 디스커버리가 필요하고 네트워크 지연과 데이터 일관성을 다뤄야 해 복잡해집니다. 글은 일련의 로컬 트랜잭션과 보상 작업을 묶는 SAGA, 그리고 중앙 조정자 없이 이벤트로 구현하는 choreography와 중앙 조정자가 있는 orchestration을 소개합니다. 어떤 아키텍처를 고를지는 애플리케이션의 요구 사항, 팀 규모, 장기 목표에 달려 있습니다.

## [Designing a Scalable Architecture - with Some Spring Boot Examples](https://dev.to/jhonifaber/designing-a-scalable-architecture-with-some-spring-boot-examples-340o)

확장 가능한 시스템을 설계하는 핵심 원칙을 Spring Boot 예제로 소개합니다. 저자는 한 대의 성능을 높이는 수직 확장과 인스턴스를 늘리는 수평 확장을 구분합니다. 이어 애플리케이션을 마이크로서비스로 나눠 독립적으로 확장하고, Spring Cloud Config로 설정을 관리하며, Docker로 패키징하는 방법을 설명합니다. JWT 인증으로 서버가 로그인 세션을 저장하거나 조회할 필요가 없게 만드는 등 무상태 서비스 설계도 다룹니다.

데이터 계층에서는 샤딩, 주 데이터베이스의 부하를 줄이는 읽기 복제본(read replica), 일관성과 가용성 사이의 트레이드오프가 있는 MongoDB 같은 NoSQL 선택지를 다룹니다. 비동기 처리를 위해 Kafka, RabbitMQ 같은 메시지 브로커와 메서드를 별도 스레드에서 실행하는 Spring Boot의 `@Async` 애너테이션을 소개합니다. 이외에도 `@Cacheable`, `@CacheEvict` 캐싱과 라우팅, 인증, 요청 빈도 제한, circuit breaker를 맡는 API Gateway가 나옵니다. 저자는 시스템이 커져도 안정적으로 동작하려면 로그, 보안, 모니터링, 오류 처리도 필수라고 강조합니다.

## [Java is Very Fast, If You Don’t Create Many Objects](https://blog.vanillajava.blog/2022/09/java-is-very-fast-if-you-dont-create.html)

고성능 Java 전문가 Peter Lawrey는 가비지 컬렉션(GC) 자체의 비용이 낮아도 대용량 처리 시스템에서는 객체 할당이 성능에 큰 영향을 준다는 점을 보여 줍니다. Ryzen 5950X CPU에서 Chronicle Wire로 벤치마크한 결과, 객체를 전혀 할당하지 않을 때 초당 약 6,000만~6,800만 건의 이벤트를 467~528나노초의 지연으로 처리했습니다. 이벤트마다 44바이트 객체를 하나 추가하자 처리량은 초당 약 3,700만~5,000만 건으로 약 25% 감소했고, 지연은 약 166나노초 늘었습니다.

GC가 차지한 시간은 분당 약 170밀리초, 전체 실행 시간의 0.3%뿐이었습니다. 주원인은 정리 작업이 아니라 여러 코어가 동시에 할당할 때 CPU의 L1/L2/L3 캐시에 걸리는 부담이었습니다. 여러 스레드를 쓰면 할당 속도는 초당 약 2억 2,000만 객체에서 정체됐고 스레드가 8개를 넘으면 지연이 급증했습니다. Chronicle Wire는 역직렬화할 때 기본적으로 이벤트 유형마다 같은 객체를 재사용해 코드를 단순하게 유지하면서 할당을 없앴습니다. 금융처럼 지연에 민감한 시스템에서는 GC를 미세 조정하는 것보다 객체 할당을 줄이는 편이 더 큰 효과를 냅니다.

## ~~[Microbenchmarks: Java Locks vs Atomic](https://blog.tombert.com/posts/2025-03-04-lock-benchmark/)~~

~~멀티스레드 프로그래밍에서 서로 다른 동기화 방식이 어떤 성능을 내는지 자세히 분석합니다. 저자는 mutex, spin lock, read-write lock과 lock-free 방식 등을 벤치마크해 여러 부하 상황에서의 성능을 비교했습니다.~~

~~벤치마크 결과 잠금 방식 사이에 큰 차이가 나타났습니다. 다음과 같은 결과가 특히 눈에 띕니다.~~
~~1. 경쟁이 적고 작업 시간이 짧으면 spin lock이 보통 mutex보다 효율적입니다.~~
~~2. 읽기가 많고 쓰기가 적으면 read-write lock의 이점이 큽니다.~~
~~3. lock-free 방식이 어떤 상황에서는 뛰어난 성능을 보이지만 구현과 유지보수가 훨씬 복잡합니다.~~

~~지연, 처리량, 스레드 수에 따른 확장성, 캐시 일관성 등 잠금 성능에 영향을 주는 요소도 설명합니다. 애플리케이션의 특성과 접근 패턴에 맞는 동기화 방식을 고르는 실용적인 지침도 제공합니다.~~

~~고성능 멀티스레드 시스템을 만드는 개발자가 프로젝트의 요구 사항에 맞게 동기화 방식을 선택하는 데 도움이 되는 자료입니다.~~

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![API Protocols 101](https://substack-post-media.s3.amazonaws.com/public/images/ad16adef-3082-42bd-ac99-9a569ad2e33b_2250x2624.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
