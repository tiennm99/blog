---
title: "Newsletter #33"
date: 2025-07-22
tags: ["AI-Assisted", "Java", "Garbage Collection", "JavaScript", "AI Agents", "Refactoring", "UX"]
categories: ["Newsletter"]
---

*Newsletter #33을 즐겨 주세요.*

## [How ZGC allocates memory for the Java heap](https://joelsiks.com/posts/zgc-heap-memory-allocation/)

ZGC는 Java의 저지연 가비지 컬렉터입니다. 이 글은 ZGC가 힙 메모리를 할당하는 방식을 자세히 살펴봅니다. ZGC는 힙을 세 종류의 논리적 "페이지"로 나눕니다. 대부분의 객체에는 2MB짜리 작은 페이지를 사용합니다. 중간 페이지는 4~32MB 사이에서 크기를 동적으로 정하며, 큰 페이지는 객체 하나만 담습니다. ZGC는 물리 메모리와 가상 메모리를 분리하고 최대 힙 크기의 최대 16배(NUMА 시스템에서는 32배)에 이르는 가상 주소 공간을 미리 확보합니다. 그러면 연속된 주소 영역을 찾기 쉬워 단편화를 줄일 수 있습니다.

사용하지 않는 메모리는 레드-블랙 트리로 구성한 매핑 캐시에 둡니다. 할당이 필요하면 캐시에서 연속 영역을 가져오는 가장 빠른 방법부터 시도합니다. 이어서 물리 메모리를 추가로 할당하거나, 흩어진 영역 여러 개를 연속 영역 하나로 다시 매핑해 "수확"하거나, 두 방법을 조합합니다. 모두 실패한 뒤에야 가비지 컬렉션을 실행하거나 OutOfMemoryError를 던집니다. NUMA 시스템에서는 힙을 각 노드에 연결된 파티션으로 균등하게 나누어 로컬 메모리 할당을 우선합니다. 글은 실무적인 절충점도 짚습니다. 최소 힙 크기와 최대 힙 크기를 같게 설정하면 시작할 때 메모리 전체를 할당합니다. 실행 중 동적으로 할당하면 지연 시간이 늘어납니다.

## [Optimizing the Garbage Collector when Migrating Cloud Workloads](https://foojay.io/today/optimizing-the-garbage-collector-when-migrating-cloud-workloads/)

"한 번 작성하면 어디서나 실행된다"는 원칙 덕분에 Java 애플리케이션은 x86 머신에서 AWS Graviton이나 Azure Cobalt처럼 Arm 칩을 쓰는 클라우드 서버로 비교적 순조롭게 옮길 수 있습니다. Arm Neoverse 아키텍처에서 최상의 성능을 내려면 가비지 컬렉터(GC)를 조정해야 합니다. 글은 최신 Arm 플랫폼에 맞춘 최적화를 활용할 수 있도록 Java 11 이상의 OpenJDK를 권합니다. 처리량과 지연 시간의 균형이 좋은 G1을 대부분의 서버 애플리케이션에 무난한 출발점으로 삼고, 지연에 민감하고 힙이 큰 애플리케이션에는 ZGC나 Shenandoah(Java 17 이상)를 고려하라고 합니다.

설정할 때는 `-XX:MaxGCPauseMillis`로 정지 시간 목표를 정하고 JVM이 알아서 조정하도록 하라고 제안합니다. `-XX:+UseAdaptiveSizePolicy`를 켜면 JVM이 실제 부하에 따라 힙과 세대별 영역의 크기를 바꿀 수 있습니다. 또한 수집 빈도와 정지 시간의 균형을 고려해 힙 크기를 신중히 정해야 합니다. 마지막으로 `-Xlog:gc`로 GC 로그를 켜고 Java Flight Recorder로 GC 동작을 추적하라고 권합니다. 성능 목표를 충족하는 설정은 실제 워크로드로 시험해 봐야 알 수 있습니다.

## [How JavaScript Works Behind the Scenes](https://www.deepintodev.com/blog/how-javascript-works-behind-the-scenes)

JavaScript는 단일 스레드 언어입니다. 어떻게 멈추지 않고 비동기 작업을 처리할까요? 글은 Chrome과 Node.js의 V8 같은 JavaScript 엔진 내부에서 설명을 시작합니다. 엔진의 주요 부분 두 가지 가운데 힙은 객체와 변수를 담는 메모리 영역이고, 호출 스택(call stack)은 프로그램 실행을 관리하며 JavaScript의 단일 실행 스레드 모델을 반영합니다. 함수가 호출될 때마다 지역 변수, 매개변수, `this` 값, 바깥 스코프 참조를 담은 새 실행 컨텍스트가 스택에 쌓입니다. 컨텍스트는 차례로 실행되므로 오래 걸리는 루프는 뒤에 있는 모든 코드의 실행을 막습니다.

이런 블로킹을 피하려고 오래 걸리는 작업은 브라우저의 `fetch`, `setTimeout`, geolocation 같은 Web API에 맡깁니다. 작업이 끝나면 콜백은 태스크 큐(task queue)에 들어가고, Promise 기반 작업(`.then`, `.catch`, `async/await`)은 마이크로태스크 큐(microtask queue)에 들어갑니다. 이벤트 루프는 스택을 계속 확인합니다. 스택이 비면 마이크로태스크 큐를 먼저 모두 처리한 뒤 일반 태스크를 꺼냅니다. 그래서 Promise 콜백이 보통 `setTimeout` 콜백보다 먼저 실행되며, 실행 스레드를 추가하지 않아도 JavaScript 코드가 논블로킹 방식으로 동작할 수 있습니다. 계산량이 많은 루프는 여전히 사용자 인터페이스를 멈추게 할 수 있습니다.

## [Why embedding models should match + Advice for starting a blog](https://foojay.io/today/breaktime-tech-talks-ep39-why-embedding-models-should-match-advice-for-starting-a-blog/)

Breaktime Tech Talks의 이 회차에서 Jennifer Reif는 임베딩 모델(embedding model)을 일치시켜야 하는 이유를 실제 경험을 통해 설명합니다. OpenAI의 서로 다른 두 모델(text-embedding-ada-002와 text-embedding-3-small)로 Pinecone과 Neo4j에 벡터를 만들고, 애플리케이션에서는 검색 대상 벡터를 만들 때와 다른 모델을 사용했습니다. 같은 계열의 모델인데도 벡터 표현이 너무 달라 유사도 검색에서 의미 없는 결과가 나오거나 아무것도 나오지 않았습니다. 데이터베이스에 저장할 데이터와 애플리케이션에서 보낼 쿼리 모두에 동일한 모델을 사용하면 해결됩니다. 모델이 일치해도 벡터 데이터베이스마다 유사도 검색 구현이 달라 결과가 조금씩 다를 수 있습니다. RAG 시스템을 만들 때 염두에 둘 점입니다.

후반부는 기술 블로그를 시작하려는 사람을 위한 조언입니다. 먼저 자신을 위해 쓰고, 나중에 찾아볼 수 있도록 무엇을 배웠고 문제를 어떻게 해결했는지 기록합니다. 대화하듯 자연스러운 말투를 씁니다. 완료한 프로젝트를 글의 개요로 삼고 지나치게 공들이지 않으면서 필요한 만큼 다듬습니다. 독자가 필요한 부분만 골라 읽을 수 있다는 점을 활용합니다. 온라인에서 답을 찾느라 애썼던 문제부터 쓰는 편이 좋습니다. 다른 사람들도 바로 그런 답을 찾고 있기 때문입니다.

## [HULA: Human-in-the-loop LLM-based agents for software development](https://www.atlassian.com/blog/atlassian-engineering/hula-blog-autodev-paper-human-in-the-loop-software-development-agents)

Atlassian은 사람이 개입하는(human-in-the-loop) 대규모 언어 모델(LLM) 기반 에이전트 프레임워크 HULA를 소개합니다. 일상적인 개발 작업을 자동화하면서 결정권은 엔지니어에게 남겨 둡니다. 연구는 ICSE 2025의 SEIP 트랙에 채택됐습니다. 작업은 네 단계로 진행됩니다. 엔지니어가 Jira에서 작업을 골라 맥락을 추가합니다. HULA가 수정할 파일과 변경 사항을 명시한 계획을 작성하면 엔지니어가 승인하거나 수정을 요청합니다. HULA는 코드를 생성하고 컴파일러와 린터 피드백을 받아 검사를 통과할 때까지 고친 뒤 엔지니어의 승인을 기다립니다. 마지막으로 생성한 코드를 팀의 일반적인 절차에 따라 pull request로 제출합니다. 보고 당시 Atlassian에 따르면 HULA의 pull request 약 900건이 병합됐습니다.

2024년 9월 SWE-bench Verified 평가에서 HULA는 문제의 31%에서 테스트를 통과했습니다. GPT 기반 척도는 45%의 사례에서 HULA의 코드가 사람이 작성한 코드와 매우 비슷하다고 평가했습니다. 두 달 동안 작업 663건을 살펴본 결과 79%에서 계획을 작성했고, 그중 82%가 엔지니어의 승인을 받았습니다. 승인된 계획의 87%에서 코드를 생성했고 25%는 pull request 생성 단계까지 갔으며, 생성된 pull request의 59%가 병합됐습니다. 엔지니어 109명을 대상으로 한 설문에서는 62%가 수정할 파일을 정확히 골랐다고 답하고 61%가 코드를 이해하기 쉽다고 답했으나, 실제로 작업을 해결했다고 본 비율은 33%였습니다. 엔지니어들은 시간이 절약되고 문서가 개선된 점을 높이 평가하면서도 기능을 직접 손봐야 했고 사용 경험도 나아지기를 바랐습니다.

## [Refactoring Gone Wild: Avoiding Code Smells and Cleaning Up the Mess](https://techhub.iodigital.com/articles/refactoring-gone-wild-avoiding-code-smells-and-cleaning-up-the-mess)

리팩터링은 중요한 기술이며, 잘하려면 먼저 "코드 냄새"(code smell)를 알아볼 수 있어야 합니다. 글은 Kotlin 예제로 흔한 코드 냄새 열 가지 이상을 분석합니다. 조건문이 너무 깊게 중첩된 파멸의 피라미드, 일관성 없는 이름, 의미가 모호한 매개변수, 거대한 함수, 무수한 null 검사, 난해한 불리언 표현식, 뒤죽박죽인 오류 처리, 가변 컬렉션 남용, 검증 로직 중복, 잘못된 코루틴 사용 등이 그 예입니다. 각각은 코드를 읽고 유지보수하기 어렵게 하고 불필요한 복잡성을 더합니다.

저자는 문제마다 구체적인 해결책을 제시합니다. 가드 절(guard clause)로 중첩을 줄이고, 이름 규칙을 통일하고, 관련 매개변수를 데이터 클래스로 묶고, 큰 함수를 테스트하기 쉬운 작은 함수로 나눕니다. null에는 안전 호출 연산자와 Elvis 연산자를 쓰고, 불리언 표현식에는 헬퍼 함수로 이름을 붙입니다. 오류 처리와 검증을 한곳에 모으고, 불변성을 우선하고, 구조적 동시성을 적용하고, `groupBy`, `takeIf`, `runCatching` 같은 표준 라이브러리 함수를 활용합니다. 글의 마지막 메시지는 "작은 진전이 쌓여 큰 차이를 만든다"는 것입니다. 전면 개편 없이도 조금씩 개선하면 코드를 읽고 유지보수하기 쉬워집니다.

## [How to write error messages that actually help users rather than frustrate them](https://piccalil.li/blog/how-to-write-error-messages-that-actually-help-users-rather-than-frustrate-them/)

오류 메시지는 사용자가 곤란을 겪는 바로 그 순간에 나타나지만 기계적으로 쓰인 경우가 많습니다. 글은 실제로 도움이 되는 오류 메시지를 작성하는 방법을 제안합니다. 먼저 폼 오류, 데이터 검증 오류, 404나 500 페이지, 검색 결과 없음, 연결 끊김 등 문제가 생길 수 있는 곳을 모두 점검합니다. 그런 다음 옆에 앉은 사람을 직접 안내하는 것처럼 씁니다. "입력값이 유효하지 않습니다" 대신 "이메일로 보내 드린 6자리 코드를 입력해 주세요"라고 씁니다. "WiFi 연결을 감지하지 못했습니다" 대신 "인터넷에 연결되어 있지 않은 것 같습니다. WiFi에 연결한 뒤 다시 시도해 주세요"라고 씁니다.

저자는 농담조나 귀여운 말투를 피하라고 권합니다. 이미 짜증이 난 사용자에게는 문제가 가볍게 여겨지는 것처럼 느껴질 뿐입니다. 글에는 입력을 틀렸을 때 "silly sausage"라고 불렸다는 이유로 온라인 장바구니를 포기한 사용자의 사례가 나옵니다. 무슨 일이 왜 일어났는지 능동형으로 분명히 씁니다. 예를 들어 "지원하지 않는 파일 형식이라 서류를 처리하지 못했습니다. jpeg 형식으로 다시 첨부해 주세요"라고 안내할 수 있습니다. 사용자가 스스로 고칠 수 있다면 무엇을 해야 하는지 정확히 알려 줍니다. 직접 고칠 수 없다면 재시도를 안내하거나 연락처를 제공하거나 데이터가 사라지지 않는다고 알려 줍니다. 마지막으로 자주 발생하는 상황의 메시지 템플릿을 기록해 제품 전반에서 일관성을 유지합니다.

## [The difficulty in big tech](https://www.seangoedecke.com/difficulty-in-big-tech/)

많은 사람이 대형 기술 기업의 속도가 느린 이유로 나쁜 절차나 게으른 엔지니어를 꼽습니다. Sean Goedecke는 기능이 누적되면서 생기는 복잡성이 실제 원인이라고 주장합니다. 새 기능 하나가 이전의 모든 기능과 상호 작용할 수 있으므로 제품이 커질수록 고려할 상호 작용이 급증합니다. 더 어려운 것은 시스템 전반에 영향을 미치는 "까다로운" 기능입니다. 예를 들어 사용자 유형을 하나 추가하면 엔지니어는 기존 모든 기능의 접근 권한을 다시 검토하고 앞으로도 계속 기억해야 합니다. 인지 부하가 너무 커서 "무엇이든 끝내는 일이 정말, 정말 어렵고", 눈에 뻔히 보이는 문제마저 놓치기 쉽습니다.

그런데도 기업이 기능을 계속 추가하는 것은 매출이 생기기 때문입니다. Dan Luu가 지적했듯 사소해 보이는 기능이 매출에 몇 퍼센트포인트나 기여할 수 있으며, Google Ads나 AWS S3 같은 제품에서는 매출의 1%만 해도 막대한 금액입니다. 저자는 대기업의 느린 속도를 의도적인 절충으로 봅니다. 조직이 혼란스럽다는 징후라기보다, 기능이 많은 제품에서 얻는 매출을 위해 더 느린 개발 속도를 감수하는 선택이라는 것입니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
