---
title: "Newsletter #85"
date: 2026-02-28
tags: ["AI-Assisted", "Newsletter", "Claude Code", "Java", "Databases", "Go", "Cloud"]
categories: ["Newsletter"]
---

*Newsletter #85를 즐겨 주세요.*

## [How I Use Claude Code](https://boristane.com/blog/how-i-use-claude-code/)

Boris Tane은 약 9개월 동안 Claude Code와 함께 써 온 작업 방식을 공유합니다. 원칙은 계획을 문서로 작성해 꼼꼼히 읽고 승인하기 전까지는 Claude에게 절대 코드를 쓰게 하지 않는 것입니다. 이렇게 하면 개발자가 아키텍처에 대한 결정권을 유지하면서 훨씬 나은 결과를 얻을 수 있습니다. 조사 단계에서 저자는 Claude에게 관련 코드를 “아주 깊이” 읽고 파악한 내용을 `research.md`에 기록하라고 요청합니다. 이렇게 강조하지 않으면 Claude가 대충 훑어보기 때문입니다. 이 파일로 Claude가 시스템을 제대로 이해했는지 확인할 수 있습니다. AI와 코딩할 때 가장 대가가 큰 실수는 변경 사항이 개별적으로는 작동해도 나머지 시스템을 망가뜨리는 경우입니다.

다음으로 Claude는 접근 방식, 예제 코드, 수정할 파일, 절충점을 담은 `plan.md`를 작성합니다. 가장 가치 있는 단계는 메모를 주고받는 과정입니다. 저자는 계획 문서에 직접 메모를 달아 잘못된 가정을 바로잡고, 불필요한 방안을 빼거나, 업무 지식을 보충합니다. 그런 다음 “아직 구현하지 마세요”라는 문구를 덧붙여 Claude에게 문서를 갱신하라고 합니다. 이 과정을 1~6번 반복한 뒤 계획에 상세한 할 일 목록을 추가합니다. 결정이 모두 끝나면 정해진 프롬프트로 Claude에게 모든 작업을 완료하고, 계획 문서에 직접 진행 상황을 표시하며, 계속 타입을 검사하라고 합니다. 그러면 구현은 “지루한” 일이 됩니다. 짧게 피드백을 주고, 방향이 어긋나면 되돌리며, Claude가 맥락을 쌓을 수 있도록 전체 과정을 하나의 긴 세션에서 진행하면 됩니다.

## [Next-Generation DB Ingestion at Pinterest](https://medium.com/pinterest-engineering/next-generation-db-ingestion-at-pinterest-66844b7153b7)

Pinterest는 기존 배치 작업을 대체하는 차세대 데이터베이스 수집 프레임워크를 소개하는 시리즈의 첫 글을 공개했습니다. 기존 시스템은 지연이 24시간을 넘길 때가 많았고, 변경분이 5% 미만이어도 매일 테이블 전체를 다시 처리했으며, 행 단위 삭제를 지원하지 않았습니다. 새 프레임워크는 Debezium/TiCDC, Kafka, Flink, Spark, Iceberg를 활용하는 변경 데이터 캡처(CDC) 기반이며 MySQL, TiDB, KVStore를 지원합니다. CDC 서비스는 1초 미만의 지연으로 이벤트를 Kafka에 기록합니다. Flink는 5분 미만의 지연으로 이벤트를 S3의 추가 전용 Iceberg CDC 테이블에 기록합니다. Spark는 주기적으로 기본 키별 최신 변경분을 가져와 `Merge Into`로 기반 테이블을 갱신합니다. 기반 테이블은 온라인 테이블의 사본이며 지연은 15분에서 1시간 사이입니다.

팀은 Copy-on-Write의 저장 비용이 훨씬 높아 Merge-on-Read를 선택했습니다. 글은 세 가지 최적화 방법을 소개합니다. 첫째, `bucket()` 함수로 기본 키의 해시값에 따라 기반 테이블을 파티셔닝해 데이터를 고르게 분산하고 Spark가 병렬로 처리하게 합니다. 둘째, `WRITE DISTRIBUTED BY PARTITION`을 설정해 같은 파티션의 데이터를 한 번에 기록함으로써 작은 파일이 지나치게 많이 생기는 문제를 해결합니다. 셋째, 규모가 아주 큰 테이블은 같은 방식으로 파티셔닝한 임시 테이블에 CDC 데이터를 넣어 버킷 조인을 적용합니다. 병합할 때마다 기반 테이블 전체를 셔플하지 않아도 되어 컴퓨팅 비용을 40% 넘게 줄이고 지연도 크게 단축했습니다. 다음 글에서는 데이터 스키마를 자동으로 진화시키는 방법을 다룰 예정입니다.

## [Thank you, AI](https://www.kraxel.org/blog/2026/01/thank-you-ai/)

Gerd Hoffmann은 2011년부터 공개 운영해 온 자체 Git 서버를 종료해야 했던 일을 들려줍니다. 그전에는 CVS 서버를 운영했습니다. AI용 데이터를 수집하는 봇이 cgit 웹 인터페이스에 무의미한 요청을 계속 보내 결국 작은 서버가 완전히 멈췄습니다. 정작 저장소 전체를 얻는 가장 효율적인 방법은 그냥 클론하는 것인데도 말입니다. 저자는 여가 시간을 봇과 싸우는 데 쓰고 싶지 않아 서버를 다시 구축하지 않고 GitLab과 GitHub로 완전히 옮기기로 했습니다. 대부분의 저장소는 해당 서비스에 이미 사본이 있었고, 기존 링크도 그쪽을 가리키도록 바꿨습니다.

직접 운영하는 서비스는 이제 블로그를 호스팅하는 웹 서버뿐입니다. 2018년에 WordPress에서 Jekyll로 옮긴 덕분에 정적 페이지만 제공해 과부하가 걸리기 어렵습니다. 그래도 봇 때문에 또 다른 문제가 생겼습니다. 404 응답을 수백만 번 받아도 봇이 cgit이 사라진 사실을 알아채지 못했습니다. 로그 파일이 너무 빨리 불어나 기본 설정의 logrotate로는 제때 교체할 수 없어 디스크가 가득 찼습니다. 저자는 설정을 조정했습니다. 이 짧은 이야기는 AI 데이터 수집의 물결이 작은 서비스를 직접 운영하는 사람들에게 어떤 부담을 주는지 보여 줍니다.

## [Java UI in 2026: The Complete Guide](https://robintegg.com/2026/02/08/java-ui-in-2026-the-complete-guide)

Robin Tegg는 2026년 기준 Java로 작성된 UI 프레임워크와 라이브러리 25개 이상을 웹, 데스크톱, 모바일, 터미널의 네 플랫폼으로 나누어 정리합니다. 글의 요지는 이들이 간신히 명맥을 잇는 오래된 프로젝트가 아니라 실서비스에 쓸 수 있고 활발히 유지보수되며, 사용자 수가 수억 명 규모에 이르는 대기업, 은행, 정부 기관에서 운영 중인 기술이라는 것입니다. 웹에서는 Vaadin과 Apache Wicket으로 JavaScript 없이 Java만으로 전체 UI를 작성할 수 있습니다. PrimeFaces와 Jakarta Faces는 Jakarta EE 생태계에 쓰이고, HTMX와 Spring Boot를 조합하면 하이퍼미디어 방식으로 개발할 수 있습니다. j2html은 타입 안전한 HTML을 생성하고, Thymeleaf는 전통적인 템플릿 방식의 선택지이며, TeaVM은 Java 바이트코드를 JavaScript나 WebAssembly로 컴파일합니다.

데스크톱에서는 JavaFX가 현대적인 표준이고, JCEF는 Chromium을 내장해 HTML/CSS UI를 사용할 수 있게 합니다. Swing은 FlatLaf로 새롭게 꾸밀 수 있으며 NetBeans Platform과 Eclipse RCP는 플러그인 시스템을 갖춘 대규모 모듈형 앱에 적합합니다. 모바일에서 Codename One은 한 번 작성한 코드를 어디서나 실행하고 Mac 없이 클라우드에서 iOS용으로 컴파일할 수 있게 합니다. Gluon Mobile은 GraalVM의 네이티브 컴파일로 JavaFX를 확장합니다. 터미널에서는 Maven과 Gradle이 사용하는 JLine이 명령줄 입력을 처리하며, Lanterna는 텍스트 기반 UI 도구 모음을 제공합니다. 각 프레임워크에는 설명, 코드 예제, 시작에 필요한 링크가 붙어 있고, 상황별로 도구를 고르는 표도 있습니다.

## [Java Full Stack Development in 2026](https://www.ophion.org/2026/02/java-full-stack-development-in-2026/)

저자는 www.scanii.com을 webpack과 TypeScript를 쓰는 Spring Boot 애플리케이션에서 모든 렌더링을 서버에서 처리하는 더 단순한 아키텍처로 옮긴 일을 들려줍니다. React와 TypeScript를 쓰고 코드베이스를 둘로 나누는 방식은 전문 팀이 따로 있을 때에만 합리적이라고 봅니다. 여러 역할을 맡는 사람들로 구성된 작은 팀에서는 단순한 방식이 생산성을 더 높입니다. 결과적으로 코드베이스가 하나로 통합돼 IntelliJ에서 “Run” 버튼만 누르면 됩니다. 프런트엔드 번들링 시간은 0이 됐고 자동 새로 고침도 지원합니다. 페이지는 여전히 단일 페이지 앱처럼 일부만 갱신되고, Lighthouse 성능 점수는 100점에 이르렀습니다. 트랜스파일 단계가 사라져 디버깅도 쉬워졌습니다.

전환 과정은 세 단계였습니다. 먼저 Spring Boot가 지원하는 템플릿 엔진을 골랐습니다. 템플릿 안에서 JDK 전체를 사용할 수 있는 JTE를 선택했습니다. 다음으로 번들러를 없애고 HTML 표준의 import maps를 사용했습니다. WebJars를 결합해 외부 CDN 없이 애플리케이션이 라이브러리를 직접 제공하도록 했습니다. 마지막으로 Rails의 방식에 따라 Hotwire의 Turbo와 Stimulus로 상호작용을 추가했습니다. 이를 통해 페이지 일부를 갱신하고, 여전히 필요한 JavaScript에는 익숙한 MVC 구조를 적용할 수 있었습니다. 큰 걸림돌은 두 가지였습니다. 핫 리로드는 브라우저가 변경 사항을 주기적으로 확인하고 서버가 파일 시스템을 감시하게 해 해결했습니다. Spring Security는 폼마다 무작위 토큰을 두어 CSRF를 방지하는데, 이 방식이 Turbo의 페이지 캐시와 충돌했습니다. 팀은 브라우저의 `Sec-Fetch-Site` 헤더를 기준으로 자체 CSRF 필터를 작성했습니다.

## [Sharding Databases with Spring Boot: Patterns, Pitfalls, and Failure Modes](https://dev.to/adamthedeveloper/sharding-databases-with-spring-boot-patterns-pitfalls-and-failure-modes-4p37)

이 가이드는 데이터를 수평으로 나누어 여러 작은 데이터베이스에 분산하는 샤딩과 이를 Spring Boot에서 구현하는 방법을 설명합니다. 단일 서버의 증설이 한계에 부딪히거나, 데이터가 늘면서 쿼리가 느려지거나, 쓰기 처리량에 병목이 생기거나, 가용성을 높여야 할 때 샤딩이 필요합니다. 가장 중요한 결정은 사용자 ID나 테넌트 ID 같은 샤드 키를 고르는 일입니다. 키는 서로 다른 값이 많고, 대부분의 쿼리를 샤드 하나에서 처리할 수 있게 하며, 값이 거의 바뀌지 않아야 합니다. 글은 범위, 해시, 조회 테이블, 지리적 위치라는 네 가지 분할 기준을 비교합니다. 단순히 나머지 연산으로 분할하면 샤드를 추가하거나 제거할 때 거의 모든 키를 옮겨야 하지만, 일관 해싱은 평균적으로 전체 키의 약 1/N에만 영향을 줍니다.

구현 부분에서는 여러 데이터 소스, 샤드를 결정하는 서비스, 라우팅 기능이 있는 JdbcTemplate을 구성하는 방법을 설명합니다. 샤드 키가 있는 쿼리는 샤드 하나로 바로 가고, 키가 없는 쿼리는 모든 샤드에 보낸 뒤 결과를 합칩니다. 샤드 간 조인이 가장 어려우며, 비정규화하거나 애플리케이션에서 조인하거나 관련 데이터를 같은 샤드에 배치해 처리할 수 있습니다. 2단계 커밋은 느리고 코디네이터에 장애가 나면 멈추기 쉬워, 저자는 Saga 패턴을 사용하고 최종 일관성을 받아들이라고 권합니다. Actuator 모니터링, 이중 쓰기를 통한 데이터 이전, 키를 잘못 고르거나 샤드 수를 고정하거나 샤드별 백업을 하지 않는 등의 흔한 실수도 다룹니다. 저자의 조언은 꼭 필요할 때만 샤딩하라는 것입니다.

## [Go Made Me Fast, Rust Made Me Care, AWS Made Me Pay](https://dev.to/tirixa-hub/go-made-me-fast-rust-made-me-care-aws-made-me-pay-2f82)

저자는 AWS에서 Go를 수년간 썼고, 배포도 빠르고 팀의 생산성도 높아 모든 것이 괜찮아 보였다고 말합니다. 하지만 클라우드에서는 시스템이 요란하게 고장 나는 일은 드물고 “재정적으로 고장” 납니다. Go는 단순한 동시성 모델, 강력한 표준 라이브러리, 작은 실행 파일, 빠른 시작, 예측하기 쉬운 장애 양상 덕분에 백엔드의 기본 선택지가 될 만합니다. 문제는 비효율이 조용히 쌓인다는 점입니다. 여기서는 CPU를 10% 더 쓰고, 저기서는 메모리를 200MB 더 쓰고, “혹시 모르니” 인스턴스를 한 대 더 둡니다. Go의 가비지 컬렉터는 좋지만 그만큼 여유 메모리와 CPU 사이클이 필요하고, 부하가 높을 때 지연을 예측하기 어려우며, 컨테이너 밀도도 낮아집니다. AWS는 그저 청구서를 보낼 뿐입니다.

처리량이 높은 서비스와 스트리밍 데이터 파이프라인이 Go에 부담이 되면서 Rust를 도입했습니다. 저자는 Rust가 마법처럼 빠른 것은 아니라고 강조합니다. 개발자가 메모리 할당, 데이터 소유권, 메모리 배치, 캐시 동작을 직접 마주하게 만듭니다. 첫 Rust 서비스는 작성에 세 배의 시간이 걸렸지만, 실행 중 메모리 사용량이 일정하고 지연이 안정적이었으며 CPU 사용량도 예상대로였습니다. 그 결과 EC2 인스턴스 규모를 줄이고, ECS/EKS에서 컨테이너 밀도를 높이는 동시에 메모리 부족 오류를 줄였으며, CPU 집약적 작업의 Lambda 비용도 낮췄습니다. 교훈은 언어를 알맞은 곳에 쓰라는 것입니다. API, 비즈니스 로직, 연결 코드는 Go로, 데이터 파이프라인과 지연에 민감한 구성 요소, CPU 집약적 작업은 Rust로 작성합니다.

## [The Cloud Is Not Your Computer: Why Go and Rust Developers Secretly Miss the Monolith](https://dev.to/tirixa-hub/the-cloud-is-not-your-computer-why-go-and-rust-developers-secretly-miss-the-monolith-594c)

같은 저자는 풍자적인 어조로 클라우드는 여러분의 컴퓨터가 아니라 일종의 협상이라고 주장합니다. Go나 Rust로 코드를 쓰면 모든 것이 결정적이고 제어할 수 있는 것처럼 느껴집니다. 하지만 클라우드에서 “서버”는 가상이고, “디스크”는 네트워크 너머에 있으며, “네트워크”는 소프트웨어로 정의됩니다. 보안 경계는 어디선가 복사한 IAM 정책 하나뿐입니다. 소프트웨어를 실제로 실행하는 것이 아니라 “확률을 빌리는” 것입니다. Go는 무엇이든 실패할 수 있다고 보고 조용히 `error`를 반환합니다. Rust는 메모리 소유권을 입증하도록 하지만, 그렇게 안전한 프로그램도 컨테이너, 클러스터, VPC, 로드 밸런서, CDN이라는 여러 계층 뒤에서 동작해야 합니다. 코드의 버그를 고치지만 정작 범인은 보안 그룹이나 누락된 인덱스입니다.

저자는 예측하기 쉽고 배포와 디버깅이 간단했던 모놀리스 아키텍처를 그리워합니다. 서버 한 대에 SSH로 접속해 로그를 읽고 고치면 됐습니다. 지금은 CloudWatch, Prometheus, Grafana, Datadog을 열어도 왜 `503` 오류가 발생했는지 모를 수 있습니다. 그런데도 Go와 Rust는 정직하지 않은 환경에서 정직하게 동작하는 언어라 클라우드에서 여전히 널리 쓰입니다. Go는 오류를 일급 값으로 다루고 Rust는 컴파일할 때 여러 메모리 안전 조건을 보장해 둘 다 불확실성을 줄입니다. 그래서 오늘날 능숙한 클라우드 엔지니어는 코드를 잘 쓰는 데 더해 네트워크 구조, IAM의 영향 범위, 모니터링 전략, 지연 시간 예산, 장애 도메인, 비용 모델도 이해합니다.

### Bonus

**이미지:**
![Must-Know Software Architecture Patterns](https://substackcdn.com/image/fetch/$s_!V-F7!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F57c857fb-0db2-4701-93f7-343fac614657_2250x2862.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
