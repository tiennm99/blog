---
title: "Newsletter #67"
date: 2025-12-10
tags: ["AI-Assisted", "Build Systems", "Bazel", "Agentic Coding", "AI Development", "Refactoring", "Software Engineering"]
categories: ["Newsletter"]
---

*~~이번 글에서는 AGENTS.md를 다시 다듬어 봤어요. 결과에 대한 제 평가는 글 끝에 적었어요.~~ Newsletter #67을 즐겨 주세요.*

## [Build better software to build software better](https://slack.engineering/build-better-software-to-build-software-better/)

Slack 엔지니어링 팀은 Quip과 Canvas의 빌드 시간을 60분에서 약 10~30분으로 줄인 과정을 이야기합니다. 소프트웨어 엔지니어링 원칙은 애플리케이션 코드와 빌드 시스템 모두에 적용된다는 것이 글의 요지입니다. 코드 최적화와 마찬가지로 빌드 속도를 높이는 데에는 할 일을 줄이는 캐싱과 작업을 나누는 병렬화가 쓰입니다. Bazel은 두 기능을 기본으로 지원합니다. 입력이 바뀌지 않으면 기존 결과를 자동으로 재사용하고 빌드 단계를 여러 CPU 코어에 분산합니다. 의존성 그래프가 얽혀 있으면 좋은 도구만으로는 충분하지 않습니다.

문제는 프런트엔드가 컴파일된 백엔드 전체에 의존했다는 점입니다. Python 코드가 바뀔 때마다 캐시가 무효화되어 프런트엔드를 다시 빌드해야 했고, 매번 평균 약 35분이 걸렸습니다. 팀은 각 단계가 실제로 무엇을 필요로 하는지 차근차근 파악했습니다. 백엔드와 프런트엔드, Python 인프라와 TypeScript, 빌드 시스템과 애플리케이션 코드를 각각 분리했습니다. 번들과 CSS 파일도 각각 독립적으로 캐시할 수 있게 쪼갰습니다. 계층의 역할도 바로잡았습니다. 프런트엔드 빌드 도구는 비즈니스 로직에만 집중하고, 조율과 병렬화는 Bazel에 맡겼습니다. 그 결과 빌드는 최대 6배 빨라졌습니다. 가장 빠를 때는 10분, 평균 약 12분, 가장 느릴 때는 30분이 걸렸습니다.

## ~~[Things I Don't Like in Configuration Languages](https://medv.io/blog/things-i-dont-like-in-configuration-languages/)~~

~~Anton Medvedev는 여러 설정 언어의 문제점을 분석하고, 자신만의 언어인 MAML(Minimal And Markup Language)을 만들기로 한 이유를 설명합니다. YAML과 JSON부터 더 최근에 나온 언어까지, 각각의 장단점을 자세히 살펴봅니다.~~

~~**주요 내용:**~~
~~- YAML은 사양이 너무 복잡하고 필요 없는 기능이 많습니다.~~
~~- JSON은 범용 데이터 교환 형식으로 자리 잡았지만 개선할 작은 부분이 몇 가지 있습니다.~~
~~- TOML에는 null 값이 없고 테이블 배열 문법은 이해하기 어렵습니다.~~
~~- Pkl, CUE, Dhall 등은 마크업 기능을 넘어 완전한 프로그래밍 언어입니다.~~
~~- 저자는 JSON을 기반으로 엄격한 사양과 독특한 이름을 갖춘 MAML을 만들었습니다.~~
~~- MAML은 JSON의 가독성을 유지하면서 주석과 여러 줄 문자열을 추가합니다.~~

## [Here's What's Next in Agentic Coding](https://seconds0.substack.com/p/heres-whats-next-in-agentic-coding/)

이 글은 AI 에이전트를 활용하는 코딩의 다음 발전 방향을 전망합니다. 핵심은 컨텍스트 관리입니다. 좋은 하네스는 필요한 정보를 컨텍스트에 넣고 잡음을 없앱니다. 저자는 계획 모드(Plan Mode)가 훨씬 정교해지고, 계획과 실행에 들이는 노력의 비율이 20:80에서 80:20으로 바뀌어 AI가 한 번의 실행으로 기능 하나를 완성할 수 있을 것이라고 봅니다. 저장소 검색은 grep과 의미 기반 임베딩을 결합하고, Context7 MCP 같은 참고 자료는 필요할 때 가져옵니다. 규칙(rules)과 스킬(skills)은 컨텍스트에 불필요한 내용이 섞이지 않도록 조건이 맞을 때만 불러옵니다.

여러 에이전트를 조율하는 단계에서는 Best of N 샘플링, 비싼 모델로 계획하고 더 저렴한 모델로 실행하는 조합, 컨텍스트를 분리한 서브에이전트의 병렬 실행 같은 기법을 기대합니다. 주 에이전트가 조율을 맡아 사용자의 부담을 줄입니다. 에이전트의 자체 비평과 평가, 하네스가 설정 개선을 스스로 제안하는 기능, 컨텍스트 창 바깥에도 사용자와 저장소 정보를 보존하는 메모리 시스템으로 결과의 품질이 높아질 것입니다. 저자는 현재의 변화 속도가 전례 없다고 봅니다.

## ~~[Why agents DO NOT write most of our code - a reality check](https://octomind.dev/blog/why-agents-do-not-write-most-of-our-code-a-reality-check/)~~

Octomind 팀은 직접 AI 에이전트를 만들지만 회사 코드 대부분은 여전히 사람이 쓴다고 합니다. Cursor, Claude Code, Windsurf를 몇 달 동안 써도 생산성이 크게(20% 이상) 향상됐다고 느낀 사람은 없었습니다. 이를 확인하려고 엔지니어 두 명이 일주일 동안 브랜치마다 별도의 테스트 시나리오 복제본을 만드는 기능을 전적으로 AI로 구현했습니다. 첫 시도에서는 자세한 요구 사항을 쓰고 규칙 파일을 갱신했는데도 에이전트가 데이터베이스 스키마 변경 뒤 Prisma 클라이언트를 다시 생성하지 않고, UI 컴포넌트를 만들고도 어디에도 연결하지 않았으며, 비효율적인 쿼리를 썼습니다. 그래도 작업을 마쳤다고 자신 있게 보고했습니다. 결과는 거의 모든 곳을 검토하고 수정해야 하는 2,000줄짜리 PR이었습니다. 두 번째 시도에서는 작업을 작게 나눴지만 일부만 구현하는 데도 1,200줄이 나왔고 트랜잭션 처리 버그도 있었습니다.

저자가 보는 가장 큰 문제는 AI가 수천 줄의 변경을 계속 밀어 넣을수록 개발자가 코드베이스에 대해 머릿속에 그려 둔 모델을 잃는다는 점입니다. 까다로운 버그를 직접 고칠 때마다 새 회사로 옮긴 기분이 듭니다. 두 번째는 AI가 자기 한계를 모르고 늘 자신 있어 한다는 점입니다. 인턴도 "이 일은 해 본 적이 없어요"라고 말할 줄은 압니다. 그래도 AI는 아이디어 구상, 디버깅, 코드 자동 완성, 단위 테스트 작성, 작은 코드 조각의 리팩터링에 유용합니다. 범위가 좁은 전문 에이전트도 실제 가치를 제공합니다.

## [Clarifying the Rule of Three in Refactoring](https://blog.jbrains.ca/permalink/clarifying-the-rule-of-three-in-refactoring/)

J.B. Rainsberger는 리팩터링에서 논란이 많은 경험칙인 '세 번의 규칙'(Rule of Three)을 설명합니다. 중복이 세 번째로 나타났을 때만 그 부분을 공통 추상화로 묶으라는 조언입니다. 저자는 주로 초보 단계를 막 벗어난 사람(Advanced Beginner)이 기계적으로 중복을 제거하지 않도록 돕는 규칙이라고 봅니다. 두 상황을 구분합니다. 리팩터링으로 설계를 배우는 중이라면 과감히 중복을 없앴다가 후회하는 경험 자체가 판단력을 길러 줍니다. 업무 효율이 우선이라면 나중에 설계상 중복을 다시 도입하며 재작업할 가능성을 줄이기 위해 중복 제거를 미룰 수 있습니다. 세 번의 규칙은 학습과 실무의 균형을 돕는 교육 도구입니다. 절대적으로 적용되는 법칙은 아닙니다.

저자는 추출이 잘못됐다고 깨달으면 코드를 기꺼이 다시 인라인으로 돌려놓으므로 일찍 중복을 없애는 것을 좋아합니다. 이 과정도 학습의 자연스러운 일부로 여깁니다. 중복을 없애면 설계에 숨어 있는 유용한 추상화가 드러나기도 합니다. 개발자에게는 리팩터링을 되돌리는 일을 편하게 받아들이고, 세 번의 규칙을 적용할 때도 막연한 두려움보다 명확한 근거를 따르라고 권합니다.

### Bonus

**이미지:**
![Top Strategies to Share Data Between Services](https://substackcdn.com/image/fetch/$s_!9vpY!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff5f41f86-4bf2-4b21-85aa-69659c039111_2250x2624.png)
![Scalability Patterns for Modern Distributed Systems](https://substackcdn.com/image/fetch/$s_!aRQC!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa760cf81-6245-4051-be41-f867616e0faf_2250x2862.png)

**동영상:**
[Design a Web Crawler: FAANG Interview Question](https://www.youtube.com/watch?v=6u25GckPhLU)

**평가:** *URL 처리는 그럭저럭 괜찮았어요. 영어는 덜 쓰게 됐는데 이번에는 중국어가 조금… 섞였어요 :| Bonus 부분 처리는 좀 허술했어요. 주된 이유는 AI에 URL을 보내면 맞는 제목을 잘 찾지 못하고, 심지어 전혀 관련 없는 제목을 적기도 하기 때문이에요.*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다.*
