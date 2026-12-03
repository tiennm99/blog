---
title: "Newsletter #30"
date: 2025-05-17
tags: ["AI-Assisted", "Education", "LLMs", "Caching", "JavaScript", "Developer Experience", "PostgreSQL"]
categories: ["Newsletter"]
---

*Newsletter #30에 오신 것을 환영합니다. 오늘의 기술 소식을 모았습니다.*

## [What I'd do as a College Freshman in 2025](https://muratbuffalo.blogspot.com/2025/04/what-id-do-as-college-freshman.html)

컴퓨터 과학 교수 Murat Demirbas는 2025년에 대학 신입생으로 돌아간다면 무엇을 할지 자문합니다. 첫 답은 여전히 컴퓨터 과학을 공부하겠다는 것입니다. “이제 아무도 프로그래밍을 배울 필요가 없다”는 말과 달리, AI 도구가 진짜 숙련을 대신하지는 못한다고 봅니다. 디버깅 능력, 추상화하는 사고, 빠른 적응력은 스스로 길러야 합니다. 컴퓨터 과학과 AI 양쪽의 기초를 다진 뒤, AI를 시스템, 데이터베이스, 프로그래밍 언어처럼 깊이 파고들 분야와 결합하라고 권합니다. 두 분야에 깊이가 있고 여러 다른 분야에는 폭넓은 이해가 있는 “π자형” 인재가 목표입니다.

전문성뿐 아니라 소프트 스킬도 빼놓을 수 없습니다. 명확한 의사소통은 원격 근무, 공개적인 지식 공유, LLM과의 작업에 도움이 됩니다. 관리 역량은 자기 자신을 관리하는 데서 시작합니다. 저자는 여전히 미국이 기술 경력을 시작할 가장 좋은 곳이고, 대학은 뛰어난 사람을 만나 함께 프로젝트를 할 가장 좋은 곳이라고 봅니다. 친구의 비유를 빌려, 창업가처럼 생각하며 어떤 길이든 달릴 수 있는 Jeep이나, 길이 나 있으면 빠르게 달리는 전문적인 Ferrari가 되라고 권합니다. 하지만 쉽게 대체되는 Corolla는 되지 말라고 합니다. AI 시대에는 바로 그런 것이 자동화되기 때문입니다. 마지막으로 유행을 좇기보다 장기적으로 보고, 역량과 인간관계를 복리처럼 쌓으라고 합니다.

---

## [LLMs Are Weird Computers](https://www.phillipcarter.dev/posts/llms-computers)

Phillip Carter는 대규모 언어 모델(LLM)을 익숙한 “전통적인” 컴퓨터 옆에 놓고, “이상한” 또는 “뒤집힌” 컴퓨터로 보는 관점을 제안합니다. 전통적인 컴퓨터는 매우 정확하게 처리하지만 모호한 요구에는 약합니다. LLM은 반대로 모호성을 잘 처리하지만 완벽한 정확성이 필요할 때 어려움을 겪습니다.

LLM을 고유한 특성이 있는 새 컴퓨터 유형으로 보면, 개발자는 장점과 한계를 더 잘 이해할 수 있습니다. 어떤 일을 LLM에 맡기고 언제 기존 계산 방식을 써야 할지도 판단하기 쉬워집니다.

---

## [Every Caching Strategy Explained in 5 Minutes](https://www.swequiz.com/blog/every-caching-strategy-explained-in-5-minutes)

SWE Quiz는 애플리케이션의 성능을 개선하는 데 필요한 대표적인 캐시 전략을 빠르게 훑습니다. 지연 로딩이라고도 부르는 Cache-Aside는 애플리케이션이 캐시를 직접 관리합니다. 캐시를 먼저 확인하고, 데이터가 없을 때만 데이터베이스를 조회합니다. 읽기가 많고 데이터가 잠깐 오래되어도 괜찮은 시스템에 적합합니다. Read-Through에서는 애플리케이션이 캐시만 사용하고 캐시가 필요할 때 데이터베이스에서 데이터를 불러오므로 코드가 간결해집니다.

쓰기에서 Write-Through는 캐시와 데이터베이스에 동시에 써 일관성을 지키지만 쓰기가 느려집니다. Write-Behind(Write-Back)는 캐시에만 먼저 쓰고 나중에 데이터베이스와 비동기로 동기화합니다. 쓰기는 빠르지만 캐시가 고장 나면 데이터를 잃을 수 있습니다. Write-Around는 쓸 때 캐시를 건너뛰고 읽을 때만 사용하므로, 쓰고 난 직후에는 거의 읽지 않는 데이터에 알맞습니다. 선택은 애플리케이션이 요구하는 성능, 일관성, 장애 허용 범위에 달려 있습니다.

## [Some features that every JavaScript developer should know in 2025](https://waspdev.com/articles/2025-04-06/features-that-every-js-developer-must-know-in-2025)

WaspDev의 글은 코드를 간결하고 효율적으로 만드는, 개발자가 익혀 둘 만한 최신 JavaScript 기능을 정리합니다. `drop()`, `take()`, `filter()` 같은 이터레이터 보조 메서드는 중간 배열을 만들어 메모리를 쓰지 않고 큰 데이터 집합의 원소를 하나씩 처리할 수 있게 합니다. `at()`은 음수 인덱스를 허용해 `arr.at(-1)`로 마지막 원소를 가져올 수 있습니다. `Promise.withResolvers()`를 쓰면 Promise를 만들면서 `resolve`와 `reject`를 간단히 외부에서 꺼내 쓸 수 있습니다.

`replace()`나 `replaceAll()`에 콜백을 전달해 복잡한 문자열 치환을 하고, 임시 변수 대신 `[a, b] = [b, a]`로 두 변수를 바꾸고, `JSON.parse(JSON.stringify())` 대신 `structuredClone()`으로 객체를 깊은 복사하는 잘 쓰이지 않는 기법도 소개합니다. 태그드 템플릿으로 템플릿 문자열을 유연하게 처리하고, 메모리 회수를 막지 않으면서 객체에 부가 데이터를 연결하는 `WeakMap`과 `WeakSet`을 쓸 수 있습니다. `Set`의 새 집합 연산 `union()`, `intersection()`, `difference()`도 다룹니다.

## [What Makes a Great Developer Experience?](https://www.codesimplicity.com/post/what-makes-a-great-developer-experience/)

Max Kanat-Alexander는 20년 넘게 개발자 경험(DX)을 다루고 Google과 LinkedIn에서 DX의 주요 부분을 설계한 경험을 바탕으로 기본 원칙을 정리합니다. 좋은 경험을 위해서는 세 가지를 개선해야 합니다. 개발자가 어떤 일을 하려는 순간부터 마칠 때까지 걸리는 피드백 주기의 길이, 작업 중 방해받지 않고 계속 집중할 수 있는 정도, 그리고 일을 마치기 위해 알아야 할 정보와 내려야 하는 결정의 양인 인지 부하입니다.

글은 주로 DX 개선 과정의 어려움을 다룹니다. 데이터와 개발자 피드백으로 문제를 정확히 파악하고, 도구를 단계적으로 배포하고 채택을 도와 변화를 관리합니다. 기계 자원만 아끼기보다 개발자의 시간을 크게 절약하는 도구를 제공하고, 맞지 않는 요청에는 정중하게 “안 됩니다” 또는 “아직은 아닙니다”라고 답하며, 문제를 일으킨 쪽이 그 부담을 맡도록 합니다. DX에서 가장 어려운 부분이 기술보다 사람에게 있는 경우가 많다는 점을 보여 줍니다.

## [When Life Gives You Java](https://oblac.rs/when-life-gives-you-java/)

Igor Spasić는 Java를 써야 할 때도 좋은 코드를 만들기 위해, 표현력이 더 높은 함수형 언어에서 배운 방법을 적용합니다. 클래스는 기본적으로 package-private으로 두고 정말 필요할 때만 공개하며, 각 패키지를 하나의 모듈로 봅니다. 참조의 약 95%를 `final`로 선언해 불변성을 활용합니다. 그 결과 `null`은 거의 사라지고 매우 좁은 범위에만 남습니다. 외부 라이브러리와 연동할 때 필요한 경우를 빼면 코드에서 더 이상 상속을 쓰지 않고, 객체 합성을 선호합니다.

저자는 함수처럼 “입력, 처리, 출력”을 중심으로 생각합니다. Java에는 일급 함수가 없으므로 클래스 하나에 함수 하나나 서로 밀접한 함수 몇 개를 담는 경우가 많습니다. 대수적 데이터 타입(ADT)은 `sealed interface`를 구현하는 `record`로 표현합니다. 비즈니스 오류는 종류별 별도 ADT를 사용해 결과의 일부로 반환하고, 예외는 메모리, I/O, 데이터베이스 연결 끊김 같은 실제 런타임 오류에만 씁니다. 작은 클래스는 더 많아지지만, 코드가 더 모듈화되고 예상 밖 동작이 줄어들 만큼 가치 있는 절충이라고 봅니다.

## [Just Throw It Into Postgres](https://simonsafar.com/2025/throw_it_into_postgres/)

Simon Safar는 모든 데이터를 엄격하게 정규화된 관계형 스키마에 끼워 넣는 방식과 원본 데이터를 디렉터리 트리의 수많은 파일에 보관하는 방식 사이에 중간 선택지가 있다고 봅니다. 구성 방식을 깊이 고민하기 전에 일단 PostgreSQL에 데이터를 넣는 것입니다. JSONB로 JSON 문서 안의 필드를 직접 조회할 수 있고, 인덱스와 중요한 열은 데이터가 쌓인 뒤에 추가할 수 있습니다.

세 가지 예를 듭니다. 첫째, Emacs용 Java 코드 탐색기를 만들었습니다. 컴파일된 class 파일을 분석해 “함수 A가 함수 B를 호출한다”와 같은 관계를 기록하고, `COPY` 명령으로 수십만 건을 수십 초 만에 PostgreSQL에 넣었습니다. 자동 완성을 위해 초당 여러 차례 `psql`을 호출할 수 있을 만큼 빨랐습니다. 둘째, Make Me a Hanzi의 한자 SVG 이미지 수만 개를 JSONB 열이 있는 테이블에 넣고, 사전 테이블과 결합해 빠르게 조회했습니다. 셋째, MQTT 서버를 통해 전송된 온도 센서 데이터를 저장해 Grafana로 그래프를 그렸습니다. 처음부터 완벽한 스키마를 설계하기보다 데이터를 먼저 저장하고 나중에 정리하라는 것이 공통된 메시지입니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
