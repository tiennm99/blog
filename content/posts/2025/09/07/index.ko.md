---
title: "Newsletter #52"
date: 2025-09-07
tags: [ "AI-Assisted", "Java", "Design-Patterns", "Security", "LLM", "Complexity", "Work-Life-Balance" ]
categories: [ "Newsletter" ]
---

*Newsletter #52를 즐겨 주세요.*

## [Traps to Developers](https://qouteall.fun/qouteall-blog/2025/Traps%20to%20Developers)

qouteall의 글은 프로그래밍의 여러 "함정"을 모은 참고 자료입니다. 직관적이지 않아 오해하기 쉽고, 보통 버그가 난 뒤에야 드러나는 동작들입니다. 저자는 주제별로 나누어 HTML과 CSS부터 살펴봅니다. flexbox나 grid에서는 `min-width: auto` 때문에 요소가 줄어들지 않을 수 있습니다. 마진이 상쇄되는 현상(margin collapse), `z-index`의 효력이 하나의 스태킹 컨텍스트 안으로 제한되는 현상, 모바일 브라우저에서 `100vh`가 실제 표시 영역보다 큰 경우도 다룹니다. 이어 Unicode와 텍스트 처리, 부동소수점의 NaN과 무한대 및 반올림 오차, 시간 관련 문제를 살펴봅니다.

후반부는 언어와 플랫폼별로 더 깊이 들어갑니다. Java, Go, C/C++, Python, Rust, SQL 데이터베이스, 동시 및 병렬 프로그래밍, 전이 의존성 충돌, Linux와 bash, 백엔드, React, Git, 네트워크, 로캘(locale), 정규 표현식, Microsoft 생태계를 다룹니다. 항목마다 몇 줄의 설명과 참고 링크가 달려 있어 먼저 훑어보고 이상한 버그를 만났을 때 돌아와 찾기 좋습니다. 초보 개발자에게는 몇 시간씩 디버깅하기 전에 "맞는 줄 알았는데 틀리기 쉬운" 부분을 빠르게 알아 두는 방법입니다.

## [Active Record vs. Repository Pattern](https://javabulletin.substack.com/p/active-record-vs-repository-pattern)

Suraj Mishra는 객체 지향 프로그래밍에서 자주 쓰는 데이터 접근 패턴 두 가지를 비교합니다. Active Record에서는 Rails의 익숙한 방식처럼 클래스 하나가 테이블 하나에 직접 매핑되고, 객체 하나가 행 하나에 대응하며 `find`나 `save` 같은 CRUD 메서드를 자체적으로 가집니다. 쓰기 쉽고 "설정보다 관례"라는 원칙으로 설정을 줄여 단순한 애플리케이션을 빠르게 개발할 수 있습니다. 하지만 모델이 데이터베이스 스키마에 밀접하게 결합되고 단일 책임 원칙(Single Responsibility)을 위반하며, 비즈니스 로직이 복잡해지면 비대해지기 쉽습니다.

Repository는 컬렉션처럼 동작하는 인터페이스를 통해 데이터 접근 로직을 비즈니스 로직과 분리합니다. Spring Data JPA에서는 `JpaRepository`를 상속한 인터페이스를 서비스 클래스에 주입합니다. 리포지토리를 모의 객체로 대체할 수 있어 단위 테스트가 쉽고, 관계형 데이터베이스에서 NoSQL로 바꾸는 등 데이터 소스를 변경해도 비즈니스 로직에 미치는 영향이 작습니다. 대신 추상화 계층이 하나 늘어 복잡성이 커지고 초기 개발이 느려집니다. 저자는 비즈니스 로직이 단순한 소규모 앱에는 Active Record가 어울리고, 유지보수성, 확장성, 테스트 용이성이 우선이면 Repository가 적합하다고 결론짓습니다.

## [Thread.sleep(0) is not for free](https://mlangc.github.io/java/performance/2025/08/14/thread-sleep0-is-not-for-free.html)

이 짧은 글은 Java에서 `Thread.sleep(0)`을 호출해도 비용이 없다는 흔한 오해를 바로잡습니다. 공식 문서는 대기 시간이 0이면 인터럽트 상태만 확인하고 끝내는 최적화를 허용합니다. 실제 구현은 네이티브 코드로 내려가 `os::naked_yield()`를 호출하며, Linux에서는 이것이 `sched_yield()`입니다. 해당 함수의 문서는 불필요한 컨텍스트 전환을 일으키므로 남용하지 말라고 권합니다. 저자가 JMH로 측정한 결과 호출 한 번의 비용은 난수 128바이트를 생성하는 것과 비슷했습니다. CPU가 이미 과부하일 때 비용이 가장 컸습니다. 스레드 20개로 `Thread.sleep(0)`을 사용하는 버전의 처리량이 스레드 하나로 실행할 때보다도 낮았습니다.

따라서 오류나 과부하 때 잠시 물러나려고 `sleep`을 쓰는 코드에서는 첫 예제처럼 지연 시간 0을 `Thread.sleep`에 넘기기보다, 두 번째 예제처럼 실제로 기다려야 할 때만 호출합니다. 저자는 이런 최적화 동작이 문서에 명시된 `TimeUnit.sleep`도 제안합니다. 실제로 CPU를 양보하려는 목적이라면 `Thread.yield()`를 직접 호출하는 편이 의도가 분명합니다.

```java
int delay = allGood ? 0 : waitShorty;
Thread.sleep(delay);
```

```java
if (!allGood) {
    Thread.sleep(waitShortly);
}
```

## [Why do video games use kernel-mode anti-cheats?](https://malwaresourcecode.com/home/my-projects/write-ups/why-do-video-games-use-kernel-mode-anti-cheats)

이 글은 커널 모드에서 동작하는 부정행위 방지 소프트웨어에 대한 우려에 반박합니다. Windows는 사용자 모드와 커널 모드를 나누며, 커널은 드라이버를 통해 소프트웨어와 하드웨어를 중재하는 "관리자" 역할을 합니다. 오늘날 드라이버가 커널에 들어가려면 Microsoft의 심사와 서명을 거쳐야 하고(Driver Signature Enforcement), Patchguard가 다른 커널 구성 요소를 수정하지 못하게 하며, 안전하지 않다고 판단되면 차단 목록에 올라갈 수 있습니다. 부정행위 방지 소프트웨어에 커널이 필요한 이유는 프로세스가 생성될 때마다 `PsSetCreateProcessNotifyRoutine`을 통해 알림을 받으려면 커널 모드가 필요하기 때문입니다. 안티멀웨어와 EDR도 같은 기법을 사용합니다. 막 실행된 프로그램은 정적 분석으로 부정행위 도구 특유의 바이트 패턴을 찾고, 코드 무결성 검사, ETW, API 후킹, 미니필터 등으로 동작도 분석합니다.

개인정보 침해 우려의 상당 부분은 이해가 부족한 데서 비롯된다고 저자는 봅니다. 서명된 커널 구성 요소가 악성인 경우는 극히 드뭅니다. 공격자가 데이터를 훔치는 데에는 아주 적은 권한만 있으면 되므로 오늘날 악성코드의 약 99.9%는 사용자 모드에서 실행되며, 게임 이용자를 "감시"하는 데 커널을 쓰는 것은 필요 이상이라는 설명입니다. 저자에 따르면 커널 모드 부정행위 방지 소프트웨어를 믿을지는 결국 보안 모델에 대한 관점의 문제이며, 판단이 잘못된 정보에 근거해서는 안 됩니다.

## [Why LLMs Can't Really Build Software](https://zed.dev/blog/why-llms-cant-build-software)

Zed의 Conrad Irwin은 면접 경험을 바탕으로 뛰어난 소프트웨어 엔지니어가 일정한 과정을 반복한다고 봅니다. 요구 사항의 머릿속 모델을 만들고, 코드를 쓰고, 코드가 실제로 하는 일의 모델을 만든 다음, 둘의 차이를 찾아 코드나 요구 사항을 고칩니다. LLM은 코드를 잘 쓰고 읽으며 테스트를 실행하고 로그를 추가할 줄도 알지만, 명확한 머릿속 모델을 유지하지 못합니다. 자신이 작성한 코드는 맞다고 전제하고, 테스트가 실패하면 코드와 테스트 중 무엇을 고칠지 추측하며, 막히면 전부 지우고 다시 시작합니다. 모델은 부족한 맥락을 알아차리는 데 약하고, 컨텍스트 창의 가장 최근 정보에 크게 치우치며, 세부 사항을 지어내기 쉽습니다. 사람은 문제 하나에 집중해 해결하려고 잠시 맥락을 내려놓고 나서 전체 그림으로 돌아올 수 있습니다.

저자도 LLM이 유용하다는 점은 인정합니다. 코드를 빠르게 생성하고 요구 사항과 문서를 잘 정리하며 단순한 작업은 통째로 맡을 수 있습니다. 조금만 복잡한 작업에서는 반복을 거쳐 제대로 동작하는 해법에 이르기까지 정확한 맥락을 충분히 유지하지 못합니다. 요구 사항을 명확히 하고 코드가 선언한 대로 동작하도록 보장하는 책임은 여전히 엔지니어에게 있습니다. Zed에서는 사람이 방향을 잡고 LLM은 그 사람이 쓰는 도구 중 하나입니다.

## [The Java Type System is Broken](https://wouter.coekaerts.be/2018/java-type-system-broken)

Wouter Coekaerts는 2018년 글에서 JDK 10으로 시험한 타입 시스템의 허점을 설명합니다. raw type이나 검사하지 않는 캐스팅처럼 이전 버전과의 호환성을 위해 의도적으로 남겨 놓은 허점도 있습니다. 이런 기능은 매개변수화된 타입의 실제 내용이 선언된 타입과 맞지 않는 "힙 오염"(heap pollution)을 일으킬 수 있지만 컴파일러가 경고를 냅니다. 저자는 컴파일러가 경고 없이 안전하다고 판단하면서도 명시적인 캐스팅이 없는 곳에서 `ClassCastException`을 일으키는 구조를 찾아봅니다. 와일드카드와 캡처 변환을 소개한 다음, 람다, 지역 내부 클래스, 제네릭 클래스 안의 내부 클래스, 타입 변수의 경계 검사, 내부 클래스의 경계로 쓰인 외부 클래스의 타입 변수가 타입 보장을 깨뜨릴 수 있다고 설명합니다. 람다의 언박싱과 `TreeSet`도 "언급할 만한" 사례로 듭니다.

비슷한 버그가 몇 건 이미 보고되어 있음을 확인했고, JDK에 새 버그도 등록했습니다. 저자에 따르면 이러한 허점은 보안에 영향을 주지 않고 우연히 마주치기도 어렵지만, Java 제네릭이 취약할 수 있음을 일깨우고 컴파일러 경고를 무시하지 말아야 할 이유를 보여 줍니다. 그는 "모든 게 망가졌고, 모든 게 괜찮다"는 말과 함께, 하위 호환성과 새 기능의 요구를 오랫동안 감당해 온 타입 시스템을 다시 살펴보자고 제안합니다.

## [The Pragmatic Engineer 2025 Survey: What's in your tech stack? Part 2](https://newsletter.pragmaticengineer.com/p/the-pragmatic-engineer-2025-survey-part-2)

2025년 4~5월 The Pragmatic Engineer 독자 약 3,000명의 응답을 받은 설문의 두 번째 부분은 소프트웨어 엔지니어가 프로젝트 관리, 소통, 협업, 데이터 저장, 백엔드 인프라 운영에 쓰는 도구를 살펴봅니다. JIRA는 한때 가장 싫어하는 도구로 뽑혔지만 여전히 프로젝트 관리 부문 선두입니다. Linear가 만만찮은 경쟁자로 떠오르고 있으며 Azure DevOps는 뜻밖에 널리 쓰입니다. 소통에서는 Slack이 채팅을, Microsoft Teams가 화상 통화를 주도합니다. 가장 많이 쓰는 문서 도구는 Confluence이고, 디자인에서는 Figma가 압도적입니다. 데이터베이스 35개 가운데 PostgreSQL이 가장 많이 언급됐고 MySQL, Redis, MongoDB가 뒤를 이었습니다. 백엔드 인프라는 AWS 서비스, Docker, Kubernetes, Terraform을 중심으로 돌아갑니다.

저자는 몇 가지 관찰을 덧붙입니다. 프로젝트 관리 도구가 IDE만큼 자주 언급된다는 점은 프로젝트 관리도 개발자 업무의 일부임을 보여 줍니다. PostgreSQL을 골라서 잘못될 일이 드물기 때문에 실용적인 질문은 "Postgres를 쓰는 데 걸림돌이 무엇인가?"입니다. 아직 사용하지 않더라도 Kubernetes를 알아 둘 만합니다. 응답자의 4분의 1이 이미 시스템에서 쓰고 있기 때문입니다. Redis와 Terraform이 오픈 소스 라이선스를 떠난 뒤 포크가 생겼어도 사용률에는 큰 영향이 없어 보입니다. Amazon의 지원을 받는 OpenSearch의 사용률은 Elasticsearch의 약 25%에 이르렀습니다.

## [Why do software developers love complexity?](https://kyrylo.org/software/2025/08/21/why-do-software-developers-love-complexity.html)

Kyrylo Silin은 모두가 KISS(Keep It Simple, Stupid) 원칙을 아는데도 개발자가 왜 복잡성에 끌리는지 묻습니다. 답의 일부는 마케팅에 있습니다. `cat`의 경쟁 도구에는 아무도 관심을 보이지 않지만, 기능이 가득하고 곳곳에서 광고하는 "catzilla"라면 궁금해집니다. 복잡성은 노력과 전문성, 독점성을 암시하므로 실제 필요를 넘어 지위의 상징이 되기도 합니다. 현대 소프트웨어는 피라미드처럼 의존성, 프레임워크, 추상화 계층을 쌓아 올리지만, 안은 비어 있을 수도 있습니다. 저자의 표현으로 "복잡성은 '나를 봐!'라고 외치고 단순함은 '알아차렸나요?'라고 속삭입니다". 그가 즐겨 드는 예는 React와 순수 JavaScript의 비교입니다.

마케팅 외에 네 가지 요인도 짚습니다. 어려운 "퍼즐"을 푸는 매력, 단순화하기보다 임시방편을 더하기 쉬운 레거시 시스템과 기술 부채, 각자 "혹시 몰라서" 추상화 계층을 추가하는 대규모 팀, 차별화를 위해 혁신해야 한다는 압박입니다. 피라미드를 만들어야 한다면 분명한 목적과 튼튼한 기반, 실제로 가치 있는 내용을 갖추라고 권합니다. 50줄로 할 일에 추상화 코드 500줄을 쓰기 전에 사용자와 유지보수자의 실제 문제를 해결하는지, 그저 자기만족을 얻으려는 것인지 자문해 보라고 합니다.

## [The Important Things in Life](https://hamvocke.com/blog/important-things/)

Ham Vocke는 한동안 블로그가 조용했던 이유를 설명합니다. 봄과 여름을 삶을 달콤하게 하는 일들로 바쁘게 보내 글을 쓰거나 사이드 프로젝트를 할 시간이 없었고, 달랐기를 바라지도 않습니다. 성장하는 스타트업의 일은 여전히 많은 노력을 요구하고 배움과 성장을 주지만, 직장에서의 도전이나 답답함, 성과가 오랫동안 기억에 남는 경우는 드뭅니다. 남는 것은 화면 밖의 순간들입니다. 25년 넘게 알고 지낸 친구들의 결혼식과 기념행사, 20년 만에 간 음악 축제, 친구들과의 주말 바비큐, 오랫동안 떨어져 지낸 형제와의 만남, 은퇴를 준비하는 부모님과 함께 보낸 시간, 아내와 주말에 독일 남부의 풍경을 보러 다녀온 여행입니다.

기술 분야에서 일하는 사람에게 일과 삶의 균형을 되돌아보게 하는 짧은 글은 소박한 조언으로 끝납니다. "친구를 안아 주고, 가족에게 전화하고, 밖에 나가 추억을 만드세요."

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![How Does SSO Work?](https://substack-post-media.s3.amazonaws.com/public/images/4bf62d5c-e538-4fba-8d4f-aa00d0bd064a_3000x3900.png)
![Best Practices in API Design](https://substack-post-media.s3.amazonaws.com/public/images/e249b1bd-134e-4242-ac16-1d50daf804d3_3000x3900.png)
![Top Strategies For Reliability and Fault Tolerance](https://substack-post-media.s3.amazonaws.com/public/images/82b8257a-93c3-4861-b211-88d57b12bc93_2250x2624.png)

## Bonus: 흥미로운 동영상 몇 편

[Vibes won't cut it — Chris Kelly, Augment Code](https://www.youtube.com/watch?v=Dc3qOA9WOnE)
[these coding blogs will make you a better programmer](https://www.youtube.com/watch?v=Z3fwe6AAgaM)

## Bonus: 흥미로운 저장소 몇 곳

[Computer science foundation/ Interview preparation/ Junior to Senior Developer](https://github.com/bansalankit92/java-spring-fullstack-interview-question-answers)

## Bonus: 흥미로운 책 몇 권

[Java interview questions and answers - Boosting your java career](https://enos.itcollege.ee/~jpoial/allalaadimised/reading/Java-Interview-Questions.pdf)

~~[Java Puzzlers - Traps, Pitfalls, and Corner Cases](https://github.com/shannonasmith/Java_books/blob/main/Java%20Puzzlers%20-%20Traps%2C%20Pitfalls%2C%20and%20Corner%20Cases%20(2005).pdf)~~

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
