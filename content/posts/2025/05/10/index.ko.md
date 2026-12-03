---
title: "Newsletter #23"
date: 2025-05-10
tags: [ "AI-Assisted", "Java", "Software Engineering", "AI", "Career Development", "Performance", "Database" ]
categories: [ "Newsletter" ]
---

*Newsletter #23을 즐겨 주세요.*

## [LLMs: An Operator's View](https://theengineeringmanager.substack.com/p/llms-an-operators-view)

James Stanier는 기술 조직을 운영하는 사람의 관점에서 LLM을 살펴봅니다. 개발자 생산성의 “기준선”이 높아지고 있다고 봅니다. 회의적인 사람도 Copilot이나 Cursor 같은 도구 덕분에 시제품을 더 빨리 만들고, 코드를 제안받고, 테스트를 자동으로 생성할 수 있다는 점은 인정합니다. 그래서 관리자는 팀에 유료 플랜을 적극 지원하고 계획을 세워 도입해야 합니다. 사용 현황을 조사하고, 먼저 써 본 사람을 골라 경험을 퍼뜨리고, 시간에 따른 효과를 확인합니다. 생산성이 높아지면 조직은 더 적은 인원으로 더 많은 일을 할 수 있습니다. 도구와 교육으로 기존 팀의 역량을 끌어올리는 편이 시니어 개발자를 채용하는 것보다 훨씬 저렴하므로, 채용을 늘리기 전에 이 방법으로 기존 팀부터 최적화하라고 권합니다.

다만 코드 생성 속도가 빠르다고 품질이 저절로 좋아지지는 않습니다. Stanier는 여러 사람의 승인을 요구하고 팀에 보안 지식을 정기적으로 상기시키는 등 리뷰 절차를 강화하라고 권합니다. 원격 면접에서 지원자가 LLM을 쓰면 평가 결과를 해석하기 어려워집니다. 회사는 사용을 허용하고 비판적 사고를 집중적으로 보거나, 사용을 전면 금지하는 등 명확한 정책을 세워 지원자에게 미리 알려야 합니다. 전반적으로 LLM 도입은 이제 필수 인프라 투자이며, 코드와 채용의 품질을 지킬 관리 체계가 필요하다는 메시지입니다.

## [The Reality of Tech Interviews in 2025](https://newsletter.pragmaticengineer.com/p/the-reality-of-tech-interviews)

Gergely Orosz는 전 Meta Staff Engineer Evan King과 Amazon과 Meta의 전 Engineering Manager Stefan Mai와 함께, 회복세를 보이면서도 더 까다로워진 채용 시장을 설명합니다. 대형 기술 기업의 채용 규모는 전년 대비 약 40% 증가했습니다. 기술 분야 전체 공고는 2023년 저점인 16만 3,000건에서 약 23만 건으로 늘었지만, 2020~2022년의 정점에는 크게 못 미칩니다. 회복은 직군에 따라 다릅니다. AI 인프라와 ML 운영 직군은 매우 높은 보수를 받는 반면 신입 엔지니어는 구직이 어렵습니다. 100개 회사에 연락해 면접을 네 번만 보고, 6개월 뒤까지 아무 제안도 받지 못한 사람도 있습니다. 중간 직급의 절차도 길어져, 채용 제안을 받기까지 면접을 열한 차례 치른 지원자도 있었습니다.

자료구조, 알고리즘, 시스템 설계 면접의 난이도도 뚜렷이 높아졌습니다. 회사는 오류 처리와 입력 검증을 갖춘 완전한 답을 기대합니다. 눈에 띄는 흐름은 두 가지입니다. Staff급 지원자가 구직이 길어지면서 Senior급 직위를 수락하는 “downleveling”이 있고, 팀 매칭이 추가 선별 단계가 되어 절차를 몇 달씩 늦추기도 합니다. 저자들은 직급과 관계없이 기술 면접과 행동 면접을 모두 철저히 준비하고, 전문 분야라면 특히 더 준비하라고 권합니다. 여러 곳의 채용 제안을 활용하면 팀 매칭 단계에 발이 묶이는 것도 피할 수 있습니다.

## [Senior Developer Skills in the AI Age: Leveraging Experience for Better Results](https://manuel.kiessling.net/2025/03/31/how-seasoned-developers-can-achieve-great-results-with-ai-coding-agents/)

Manuel Kießling은 Cursor 같은 AI 코딩 에이전트가 숙련 엔지니어의 경험을 무용하게 하기보다 그 효과를 키운다고 봅니다. 모델은 프로그래밍 지식이 넓어도 프로젝트 고유의 아키텍처를 거의 모르므로, 결과는 사람이 얼마나 잘 이끄느냐에 달려 있습니다. Joboo 팀의 경험을 바탕으로 세 가지 방법을 제시합니다. 첫째, 데이터 관계, 시스템 아키텍처, 작업 범위를 명확히 설명해 요구 사항에 구조를 부여합니다. 둘째, 린터, 정적 분석, 테스트로 계속 피드백을 제공해 검사가 실패하면 AI가 스스로 고칠 수 있게 합니다. 셋째, 파일로 “키프레이밍”합니다. 네임스페이스와 명명 규칙이 올바른 빈 뼈대 파일을 개발자가 먼저 만들어, AI가 임의로 파일을 만들기보다 조직에 맞는 코드를 쓰게 합니다.

이 방법을 적용한 팀은 여러 애플리케이션과 저장소에 걸친 계약 관리 기능을 몇 시간 대신 몇 분 만에 만들었습니다. 저자는 Python 경험이 적지만, 요구 사항을 자세히 문서로 남기고 적절한 검증 장치를 갖춰 AI가 모니터링 앱을 몇 시간 만에 처음부터 만들게 해 보기도 했습니다. 교훈은 계획이 그 어느 때보다 중요하다는 것입니다. AI는 거의 모든 것을 구현할 수 있지만, 숙련 엔지니어가 필요한 것을 제대로 만드는지 확인해야 합니다.

## [JEP 483: Ahead-of-Time Class Loading & Linking](https://www.morling.dev/blog/jep-483-aot-class-loading-linking/)

Gunnar Morling은 Project Leyden의 일부로 Java 24에 들어간 JEP 483을 시험합니다. 소스 코드를 수정하지 않고도 Java 애플리케이션 시작 시간을 줄일 수 있습니다. 기존 Application Class Data Sharing(AppCDS)을 기반으로 클래스 로딩과 링크를 런타임에서 빌드 시점으로 옮기는 방식입니다. AOT 캐시를 만들려면 두 단계의 학습 실행이 필요합니다. 로딩한 클래스 목록을 구성 파일에 기록한 뒤 그 파일에서 캐시를 생성합니다. 학습 실행과 실제 실행의 클래스패스는 같아야 합니다.

Apache Kafka 4.0에서는 캐시 파일이 약 66MB였고 시작 시간은 690ms에서 285ms로 59% 줄었습니다. 대부분의 이득은 클래스 읽기와 분석을 생략한 데서 나왔습니다. Apache Flink의 첫 메시지까지 걸린 시간은 1.875초에서 0.913초로 51% 줄었습니다. 제약도 있습니다. 사용자 정의 클래스 로더는 아직 지원하지 않고, JVM 시작 인수를 바꿔야 하며, 학습 실행을 컨테이너 이미지 빌드에 넣기가 복잡할 수 있습니다. GraalVM 네이티브 컴파일은 몇 밀리초 만에 시작하고 메모리도 덜 쓰지만, 앱을 수정해야 하고 동적 클래스 로딩을 허용하지 않는 “닫힌 세계” 가정을 따릅니다. Project Leyden은 그 중간 지점을 목표로 하며 시작이 빨라야 하는 클라우드 네이티브 서비스에 유용합니다.

## [Specifications in Jakarta Data](https://in.relation.to/2025/03/28/repository-specifications/)

Hibernate의 Gavin King은 Spring Data에서 널리 쓰이는 “specifications” 패턴을 Jakarta Data에서 직접 구현하는 방법을 소개합니다. Specification을 이용하면 복잡한 코드를 많이 쓰지 않고 JPA Criteria API로 쿼리에 필터 조건을 유연하게 추가할 수 있습니다. Jakarta Data에는 아직 기본 지원이 없지만, 공통 상위 인터페이스 `JpaRepository<T>`에 두 메서드만 두면 됩니다. `session()`은 Hibernate의 `StatelessSession`을, `entityClass()`는 엔티티 클래스를 반환합니다. 이 위에서 `find()`와 `count()`는 `BiFunction<CriteriaBuilder, Root<T>, Predicate>` 형태로 specification을 받아 해당 Criteria 쿼리를 만듭니다.

JPA 정적 메타모델 덕분에 타입 안전성이 있어 속성 이름이나 타입이 잘못됐을 때 컴파일 시점에 알아낼 수 있습니다. 저자는 여러 specification을 결합하는 `compose()` 유틸리티도 제공하며, Jakarta Data 1.1에서는 “훨씬 더 흥미로운” 해결책을 준비하고 있다고 밝힙니다. 아래 예제 두 개는 각각 제목으로 책의 수를 세고, 제목과 저자 이름으로 책을 찾습니다.

```java
library.count((builder, book) ->
    builder.like(book.get(Book_.title), "%" + title + "%"));
```

```java
library.find((builder, book) ->
    builder.and(
        builder.like(book.get(Book_.title), "%" + title + "%"),
        builder.lower(book.join(Book_.authors).get(Author_.name))
            .equalTo(authorName.toLowerCase())
    ));
```

## [There is no Vibe Engineering](https://serce.me/posts/2025-03-31-there-is-no-vibe-engineering)

Sergey Tselovalnikov(SerCe)는 Andrej Karpathy가 직접 코드를 다루기보다 AI에 프롬프트를 주로 보내는 방식을 가리켜 붙인 “vibe coding”과 실제 소프트웨어 엔지니어링을 구분합니다. 핵심은 “소프트웨어 엔지니어링은 시간에 걸쳐 축적되는 프로그래밍”이라는 점입니다. vibe coding은 한 시점의 문제를 해결하지만, 실제 시스템은 현실의 조건을 견디고 수요에 따라 확장하며 보안 위협으로부터 자신을 보호해야 합니다. 사용자 데이터를 이전하고 새 요구 사항에도 맞춰야 합니다. AI는 시제품을 빠르게 만들지만, 이런 관심사를 프롬프트로 표현하거나 결과만 보고 검증하기는 어렵습니다. 엔지니어링에서는 해결 비용이 낮을 때 문제를 미리 다룹니다. vibe coding은 비용이 커질 때까지 뒤로 미룹니다.

저자는 “vibe engineering”이 가능할 미래도 그립니다. AI가 생성한 구성 요소를 단단히 캡슐화해 시스템으로 조립하고 엄격한 테스트, 프로파일링, 트레이싱, 카나리 배포, 프로토콜 호환성 검사로 둘러쌉니다. 엔지니어의 역할은 아키텍트와 플랫폼 엔지니어를 합친 쪽으로 옮겨가며, 코드를 덜 쓰고 설계에 시간을 더 씁니다. 그러나 도구가 달라졌을 뿐 여전히 전통적인 소프트웨어 엔지니어링입니다. 저자는 엔지니어가 AI가 전부 작성한 서비스의 온콜을 자신 있게 맡을 때 진정한 전환점이 온다고 봅니다. 아직 그렇게 하겠다는 사람은 매우 드뭅니다.

## [Refining Var-Handles in Valhalla](https://cr.openjdk.org/~jrose/values/atomic-value-access-api.html)

OpenJDK의 John Rose는 기술 문서에서 Project Valhalla의 값 타입을 지원하려면 var-handle이 어떻게 달라져야 하는지 설명합니다. var-handle은 Java 힙의 변수에 접근하는 수단으로, getfield와 putfield에 해당하는 작업과 CAS 같은 원자적 작업을 제공합니다. 한 변수를 여러 메모리 레이아웃에 저장할 수 있을 때 인터프리터, JIT 컴파일러, JNI가 일관된 방식으로 접근하게 하는 것이 핵심 과제입니다. `LayoutKind` enum에는 여섯 종류가 있습니다. `REFERENCE`는 null이 될 수 있는 기존 관리 포인터, `ATOMIC_FLAT`은 64비트 안에 들어가는 값, `NON_ATOMIC_FLAT`은 64비트를 초과하는 여러 필드의 값입니다. 각각에 null 플래그를 더한 `NULLABLE_ATOMIC_FLAT`과 `NULLABLE_NON_ATOMIC_FLAT`, 읽기 전용 복사본을 가리키는 `BUFFERED`도 있습니다.

Rose는 기존 `getValue` 메서드가 요구 사항에 맞지 않아 메타데이터 조회 세 가지와 새 작업 하나로 바꾸자고 제안합니다. `isFlat()`은 평탄화된 값과 일반 참조를 구분합니다. `isConsistent()`는 값에 엄격한 원자적 접근이 가능한지, `isPortableAtomic()`은 CAS 같은 고급 원자적 작업을 지원하는지 알려 줍니다. `copyConsistentValue()`는 레이아웃별 규약을 따라 힙에서 워드 하나를 원자적으로 복사합니다. 설계를 두 계층으로 나누는 것이 핵심입니다. 새 intrinsic은 저수준의 원자적 복사를 담당합니다. 기존 Unsafe 메서드는 스레드별 버퍼인 요소 하나짜리 배열에서 값의 필드를 분해하고 조립합니다. 이렇게 하면 var-handle 로직이 GC와 메모리 레이아웃의 세부 사항까지 처리하지 않아도 됩니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
