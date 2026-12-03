---
title: "Newsletter #84"
date: 2026-02-26
tags: ["AI-Assisted", "Newsletter", "AI Coding", "Performance", "Go", "Clean Architecture", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #84를 즐겨 주세요.*

## [Automatic programming](https://antirez.com/news/159)

Redis를 만든 Antirez는 AI의 도움으로 소프트웨어를 작성하는 과정을 “자동 프로그래밍(automatic programming)”이라고 부릅니다. 머지않아 그냥 “소프트웨어 작성”이라고 부르게 될 것이라고 믿습니다. 그는 이를 “바이브 코딩”과 구분합니다. 바이브 코딩에서는 대략적인 설명을 주고 언어 모델이 알아서 소프트웨어를 만들도록 하며, 사용자는 과정에 거의 관여하지 않고 작동하지 않는 부분만 알려 줍니다. 자동 프로그래밍은 다릅니다. 개발자가 무슨 일이 일어나는지 제대로 이해합니다. 전체 아키텍처부터 특정 함수 작성법을 알려 주는 일까지 여러 수준에서 자신의 비전에 따라 모델에 계속 방향을 제시하고, *무엇을 만들지*도 결정합니다. 그래서 같은 모델이라도 누가 이끄느냐에 따라 결과가 크게 달라집니다.

Antirez는 이런 방식으로 만든 코드는 여러분의 것이며, 그 코드에 자부심을 가져도 된다고 말합니다. 모델의 원래 학습 데이터는 사람이 만들었으므로, 남의 것을 빼앗은 결과보다 모두가 함께 준 선물에 가깝다고 봅니다. 그는 Redis를 예로 듭니다. 기술적으로 Redis에는 새로운 것이 많지 않습니다. 역량 있는 시스템 프로그래머라면 누구나 작성할 수 있는 기본 자료 구조와 네트워크 코드의 모음입니다. Redis를 유용하게 만드는 것은 그 안에 담긴 아이디어와 비전입니다. 그의 결론은 이제 프로그래밍은 자동화할 수 있지만 비전은 아직 자동화할 수 없다는 것입니다.

## [Software Performance Engineering: The Ideas I Keep Coming Back To](https://ricomariani.medium.com/software-performance-engineering-the-ideas-i-keep-coming-back-to-6f421b6a9505)

Rico Mariani는 언어나 시대를 가리지 않고 반복해서 마주치는 성능 엔지니어링의 아이디어 여덟 가지를 정리합니다. 공통된 메시지는 성능이 기교나 영리한 코드가 아니라 사고방식에 달려 있다는 것입니다. 먼저 성능은 시스템 전체의 문제입니다. 까다로운 문제는 과도한 메모리 할당, 낮은 데이터 지역성, 암묵적 동기화, 통제되지 않는 증가 같은 아키텍처 문제에서 비롯되는 경우가 많고, 느린 함수 하나 때문인 경우는 드뭅니다. 추상화는 공짜가 아니라 비용을 숨길 뿐이므로 실제로 무엇으로 구현되고 몇 번 실행되는지 알아야 합니다. API보다 비용 모델이 중요합니다. 비슷해 보이는 두 API도 한쪽이 호출마다 메모리를 할당하거나 캐시에 없는 영역에 접근하면 비용이 10배 차이 날 수 있습니다. 프로파일러는 시간이 *어디에* 쓰였는지는 보여 주지만 *왜* 그렇게 오래 걸렸는지는 알려 주지 않습니다.

실제 병목은 메모리입니다. CPU와 메모리의 속도 차이가 갈수록 커지고 있기 때문입니다. “섣부른 최적화는 모든 악의 근원”이라는 말은 흔히 잘못 이해됩니다. 진짜 문제는 비용을 모르는 채 시스템을 설계해 “섣부른 비관화(premature pessimization)”를 일으키는 것입니다. 프로그래밍 언어도 비용을 생각하는 방식에 영향을 줍니다. 데이터 소유권과 수명 주기가 명시적인 언어에서는 비용을 추론하기가 더 쉽습니다. 마지막으로 성능은 눈에 거의 띄지 않는 작은 변경 수천 개를 거치며 서서히 떨어지므로, 설계 의도와 실제 동작을 주기적으로 대조해야 합니다.

## [Go's synctest is amazing](https://oblique.security/blog/go-synctest/)

Oblique의 Eric Chiang은 Go 1.25의 `testing/synctest` 패키지로 백그라운드 루프가 많은 코드를 테스트한 경험을 공유합니다. 데이터베이스의 만료 레코드를 삭제하거나 인스턴스끼리 리더를 선출하는 코드가 그 예입니다. 가장 자주 언급되는 특징은 synctest가 가상 시계를 갖춘 “버블” 안에서 테스트를 실행해 `time.Sleep`이 거의 즉시 끝난다는 것입니다. 하지만 저자가 더 중요하게 보는 것은 이벤트의 *순서*를 결정적으로 추론할 수 있다는 점입니다. synctest는 버블의 모든 고루틴이 채널 연산, wait group, 시간 관련 함수 등에서 지속적으로 차단됐을 때만 시간을 진행시킵니다. 이때 가장 짧은 sleep 호출을 깨우는 데 필요한 만큼만 시계를 앞으로 돌립니다. 덕분에 일반 프로그램에서는 피해야 할 방식인 시간 기반 동기화를 테스트에서 활용할 수 있습니다. 예를 들어 1분씩 기다리는 루프는 가상 시간 3분 동안 정확히 세 번 실행됩니다.

실제로 `RunDeleteExpiredSessions`의 주기보다 더 오래 sleep하면 테스트는 결과를 확인하기 전에 만료 세션 삭제가 완료됐음을 확신할 수 있으며, 전체 테스트는 1초도 걸리지 않습니다. 저자의 팀은 코드를 수정하지 않고도 수십 개의 루프로 이루어진 리더 선출 로직에 synctest를 적용했습니다. 어느 시점에서든 멈춰 데이터베이스 상태를 확인할 수 있었습니다. 저자는 어떤 연산이 차단으로 간주되는지 이해하고 모든 고루틴이 제대로 정리되도록 해야 한다고 덧붙입니다.

## [Why Clean Architecture Confuses Everyone (And How I Learned to Stop Worrying)](https://dev.to/rpereira15/why-clean-architecture-confuses-everyone-and-how-i-learned-to-stop-worrying-1i5k)

10년 넘게 소프트웨어를 개발해 온 Rômulo Pereira는 Clean Architecture가 사람들을 혼란스럽게 하는 이유를 설명합니다. 팀이 디렉터리 구조를 두고 몇 시간씩 논쟁하느라 핵심을 놓친다는 것입니다. Spring Boot 같은 프레임워크에서는 애너테이션 하나만 추가해도 비즈니스 로직이 JPA나 Jackson 등에 의존하게 되어 원칙을 어기기 쉽습니다. controller, service, repository, model 같은 기술 계층으로 구성하면 기술 중심으로 생각하게 됩니다. order, product, customer처럼 기능별로 구성하면 시스템이 *무엇을 하는지*에 집중할 수 있습니다. 저자는 대규모 트래픽을 처리하는 과금 시스템과 실시간 데이터 플랫폼을 만든 경험을 바탕으로 비즈니스 로직은 “지루해야” 한다고 봅니다. 데이터 저장 위치, 요청이 REST로 오는지 메시지 큐로 오는지, 어떤 프레임워크를 쓰는지에 관심을 둘 필요가 없다는 뜻입니다. “Clean Architecture에는 포트와 어댑터가 필요하다”는 이유만으로 인터페이스를 만들지 마세요. 앞으로도 구현이 하나뿐인 인터페이스는 형식적인 절차에 그칩니다.

진짜 시험은 변경 가능성입니다. 비즈니스 로직에 손대지 않고 데이터베이스를 바꾸거나 REST에서 GraphQL로 옮기거나 프레임워크를 교체할 수 있을까요? 저자는 애너테이션 없는 순수한 유스케이스를 작성하고 Spring 코드는 시스템 경계에 둡니다. 패키지 이름을 놓고 논쟁하는 대신 비즈니스 로직을 테스트하기 쉬운지, 프레임워크를 업그레이드할 때 파일을 몇 개나 수정해야 하는지, 새로 온 사람이 시스템의 역할을 이해할 수 있는지 자문하세요. 단순하게 시작해 비즈니스 규칙을 깔끔하게 유지하고, 모든 것을 모의 구현하지 않고도 테스트할 수 있게 하세요.

## [The third golden age of software engineering – thanks to AI](https://newsletter.pragmaticengineer.com/p/the-third-golden-age-of-software)

The Pragmatic Engineer의 이 팟캐스트에서 Gergely Orosz는 UML 공동 창시자이자 IBM 소프트웨어 엔지니어링 수석 과학자인 Grady Booch와 이야기를 나눕니다. Booch는 업계의 역사를 세 번의 “황금기”로 나눕니다. 첫 번째는 알고리즘의 시대(1940년대~1970년대), 두 번째는 객체 지향 추상화의 시대(1970~2000년), 세 번째인 지금은 시스템의 시대입니다. 이 시대는 AI 열풍에서 시작된 것이 아니라, 추상화 수준이 라이브러리와 플랫폼 전체로 높아지면서 시작됐습니다. 그는 직업의 존립을 둘러싼 불안이 새롭지 않다고 말합니다. 컴파일러와 고급 언어가 나왔을 때도 개발자는 대체될까 두려워했지만 직업은 계속 발전했습니다. AI 코딩 도구는 추상화 수준을 한 단계 더 높일 뿐입니다. 그의 말처럼 “도구는 바뀌지만 문제는 바뀌지 않습니다.”

Booch는 현재 AI 도구가 주로 반복해서 등장하는 문제를 학습했기 때문에 웹 CRUD 시스템 같은 익숙한 패턴을 자동화하는 데 뛰어나다고 말합니다. 그러나 컴퓨팅이 개척할 영역은 훨씬 넓습니다. 분야가 매우 빠르게 변할수록 탄탄한 기초 지식이 더 중요해집니다. 그는 소프트웨어 전달 과정이 가장 자동화하기 쉬운 대상이라는 점도 인정하며, 관련 직무에 있는 사람은 새로운 기술을 익혀야 한다고 봅니다. 그의 마지막 말은 지금이 심연을 두려워할 때가 아니라 날아오를 때라는 것입니다.

## [AI coding workflow](https://newsletter.systemdesign.one/p/ai-coding-workflow)

Louis-François Bouchard는 The System Design Newsletter의 기고문에서 문제를 붙여 넣으면 작동하는 해법을 뱉는 “자판기”가 AI는 아니라는 사실을 깨달은 뒤 정립한 AI 코딩 작업 흐름을 공유합니다. 그의 관점에서 AI는 5분 전에 프로젝트에 합류한 똑똑한 동료와 같습니다. 코드는 매우 빨리 쓰지만 설명해 주지 않으면 프로젝트의 아키텍처, 규칙, 제약을 알지 못합니다. AI는 여섯 단계의 반복 과정에서 가장 잘 작동합니다. Context에서는 README, `AGENTS.md`나 `CLAUDE.md` 같은 규칙 파일, 관련 코드와 스택 트레이스 또는 로그를 제공합니다. Plan에서는 코드를 작성하기 전에 전략을 요청합니다. 코드의 문제를 고치는 것보다 계획을 고치는 편이 저렴하기 때문입니다. Code에서는 검토하기 쉽게 작은 단계로 변경합니다. 이어 Review, Test, Iterate를 진행합니다.

저자는 네 역할로 나누는 간단한 멀티에이전트 방식도 씁니다. Planner는 작업을 나누고 경계 사례를 짚습니다. Implementer는 승인된 계획에 맞춰 코드를 작성합니다. Tester는 테스트를 작성하고, Explainer는 무엇이 왜 바뀌었는지 요약합니다. 계획에는 추론 능력이 뛰어난 모델을, 구현에는 더 빠른 모델을 사용합니다. 글은 긴 대화에서 맥락이 흐려지는 문제, API 버전 불일치, 디버깅이 엉뚱한 방향으로 반복되는 문제, 코드 품질의 점진적 하락, AI에 대한 과도한 의존 같은 흔한 실수도 나열합니다. 기본 원칙은 AI가 내놓은 결과물을 초안으로 보고 리뷰와 테스트를 안전망으로 삼는 것입니다.

### Bonus

**이미지:**
![Git pull vs. git fetch](https://substack-post-media.s3.amazonaws.com/public/images/625a6789-c32d-4a27-a5f5-c174fb920637_2360x2960.png)
![Top Authentication Techniques](https://substackcdn.com/image/fetch/$s_!-Lov!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcf928dd3-de16-4605-a702-762df269c9f2_2250x2862.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
