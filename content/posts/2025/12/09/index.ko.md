---
title: "Newsletter #66"
date: 2025-12-09
tags: ["AI-Assisted", "Software Architecture", "Books", "AI Coding", "Testing", "PostgreSQL", "Kafka"]
categories: ["Newsletter"]
---

*~~iFlow의 무료 API는 꽤 많이 써 봤으니 오늘은 [iFlow CLI](https://github.com/iflow-ai/iflow-cli)를 시험해 봅니다. 사용한 모델은 GLM-4.6입니다.~~ Newsletter #66을 즐겨 주세요.*

## [The Ultimate List of Best Software Architecture Books (2026)](https://www.workingsoftware.dev/the-ultimate-list-of-software-architecture-books/?&aid=recmw058VtqAJCyyK)

소프트웨어 아키텍처는 제품 품질을 좌우하는 토대입니다. 설계가 좋으면 결함 위험이 줄고 나중에 기능을 추가하기도 쉽습니다. Patrick Roos가 2026년을 위한 소프트웨어 아키텍처 책을 골랐습니다. Richards와 Ford의 『Fundamentals of Software Architecture』, 『Software Architecture in Practice』 제4판, 『Designing Data-Intensive Applications』, 『Enterprise Integration Patterns』 같은 고전부터, 분산 시스템의 절충을 다루는 『Software Architecture: The Hard Parts』와 클라우드용 『Building Multi-Tenant SaaS Architectures』처럼 현대 실무에 맞는 책까지 다룹니다.

사람과 조직에 관한 책도 포함됩니다. Susanne Kaiser의 『Architecture for Flow』는 Wardley Mapping, 도메인 주도 설계, Team Topologies를 결합해 비즈니스 전략과 아키텍처를 연결합니다. Gregor Hohpe의 『The Software Architect Elevator』는 아키텍트가 기술과 비즈니스를 잇는 방법을 보여 줍니다. 『Collaborative Software Design』은 모든 이해관계자를 설계에 참여시키는 법을, 『Facilitating Software Architecture』와 경량 아키텍처 평가법 LASR을 소개하는 『Reviewing Software Systems』는 아키텍트와 개발자가 효과적으로 협업하는 법을 다룹니다. 2025년 말부터 2026년 사이에 나왔거나 나올 예정인 두 권도 소개합니다. Lilienthal과 Schwentner의 『Domain-Driven Transformation』은 레거시 현대화의 로드맵을, Simon Brown의 『The C4 Model』은 구조화된 다이어그램으로 아키텍처를 전달하는 법을 설명합니다.

## [How I use AI (Oct 2025)](https://ben.stolovitz.com/posts/how_use_ai_oct_2025/?utm_source=tldrnewsletter)

Ben Stolovitz는 2025년 10월까지 AI, 주로 대규모 언어 모델을 일상 업무에 어떻게 써 왔는지 공유합니다. 가장 큰 변화는 코딩입니다. 그는 GitHub Copilot의 자동 완성이 익숙한 코드를 마저 쓰고 해당 언어의 관용적 표현을 찾아낼 때 ‘마법 같다’고 합니다. 다만 복잡한 알고리즘에는 약합니다. 에이전트 모드는 큰 변경에 갈수록 유용해지지만, 철저한 테스트, 명확한 안내 문서, 사람의 감독이 여전히 필요합니다. 검색에서는 이름이 잘 기억나지 않는 글을 다시 찾거나 널리 알려진 지식을 설명하는 데 강하지만, 제품이나 연구 자료를 찾는 데는 약합니다. 인용을 지어내거나 사용자가 내놓은 가정을 무조건 맞다고 하기도 합니다.

요약과 받아쓰기는 인상적입니다. 수백 페이지 문서나 회의 전체를 몇 분 만에 간추릴 수 있습니다. 반면 저자는 블로그를 자신을 표현하는 수단으로 봐서 AI에 글을 대신 써 달라고 하지 않습니다. 까다로운 편집자처럼 더 나은 표현을 제안하게 하고, 문장은 자기 뜻대로 다시 씁니다. AI가 만든 그림과 음악에는 가장 신중합니다. 창의적 깊이와 사람 사이의 연결이 부족하다고 보기 때문입니다.

## [Stop Vibe Coding Your Unit Tests](https://www.andy-gallagher.com/blog/stop-vibe-coding-your-unit-tests/?utm_source=tldrnewsletter)

Andy Gallagher는 단위 테스트 작성을 통째로 LLM에 맡기고 확인하지 않는 습관을 경고합니다. LLM은 테스트를 지나치게 많이 만들고, 코드가 무엇을 해야 하는지 검증하기보다 현재 어떻게 동작하는지 확인하는 경향이 있습니다. 단순한 React 버튼 컴포넌트의 경우 Claude Sonnet 4는 약 200줄에 걸쳐 테스트 30개가량을 생성했습니다. 대부분 기본 렌더링, props 값, HTML 속성처럼 프레임워크나 라이브러리가 이미 보장하는 당연한 사항을 검사했습니다. 이런 테스트는 코드를 현재 구현에 묶어 두므로 리팩터링할 때마다 대량으로 수정해야 합니다. 에이전트의 컨텍스트 창도 차지하고 의미 기반 검색 결과에 잡음을 더하며 동료가 검토할 풀 리퀘스트를 불필요하게 키웁니다.

저자는 각 테스트에 분명한 목적을 두라고 제안합니다. 어떤 동작을 검증할지 명시하고, AI가 만든 결과를 직접 확인하고, 테스트 파일은 짧고 집중도 있게 유지합니다. LLM은 알고리즘이나 추상적인 코드에서는 여전히 잘하지만, 일반적인 제품 코드에서 확인할 것은 팀이 필요한 것을 제대로 만들고 있느냐입니다. 핵심은 적더라도 의미 있는 테스트를 쓰는 것입니다.

## [Game design is simple, actually](https://www.raphkoster.com/2025/11/03/game-design-is-simple-actually/?utm_source=tldrnewsletter)

Raph Koster는 게임 디자인을 체계적으로 이해하기 위한 12단계 틀을 제시합니다. 그에게 게임은 문제를 푸는 법을 익히는 일입니다. 표면적인 효과보다 상황을 더 잘 예측하게 되는 발전에서 재미가 생깁니다. 장난감은 제약이 있는 시스템이며, 목표를 더하면 게임이 됩니다. 핵심 메커니즘에는 해결해야 할 ‘문제가 있는 대상’이 있습니다. 플레이어는 조작하고 피드백을 받아 배우는 작동 루프와, 상황이 점점 어려워지고 달라져 예전 해법이 통하지 않는 진행 루프를 오갑니다. 좋은 피드백은 할 수 있는 일, 이미 한 일, 그 결과, 목표에 가까워졌는지를 알려 줍니다. 난이도는 플레이어가 배울 수 있는 수준에 맞춰야 합니다.

시스템 수준에서 게임은 여러 작은 게임으로 이루어집니다. 각 루프가 이어져 경제와 가치 사슬을 만듭니다. 문제를 이야기, 이미지, 소리, 비유로 어떻게 보여 주는지가 경험에 큰 영향을 줍니다. 그래서 게임 디자인은 시스템 설계와 경험 설계를 함께 요구하는 종합 예술입니다. 플레이어마다 동기도 크게 다르므로 모두를 위한 게임은 없습니다. 원칙은 단순해 보여도 열두 가지를 한꺼번에 잘하기는 어렵습니다.

## [Architectural debt is not just technical debt](https://frederickvanbrabant.com/blog/2025-10-31-architectural-debt-is-not-just-technical-debt/?&aid=recufcl24hU9MXCJC)

Frederick Van Brabant는 아키텍처 부채와 기술 부채를 구분합니다. 기술 부채는 흔히 코드의 임시방편에서 생기고, 아키텍처 부채는 코드 범위를 넘어 장기적인 영향을 주는 구조적 결정에서 생깁니다. 저자는 세 층으로 나누어 봅니다. 애플리케이션·인프라 층에서는 엔터프라이즈 아키텍트가 통합 방식, 시스템 간 중복, 공급업체 의존에 집중해야 합니다. 이 층의 부채는 비용을 늘리고 인도 시간을 늦춥니다. 비즈니스 층은 소유권, 관리 책임, 낡은 프로세스와 얽혀 있으며, 부정확한 문서는 감사에서 심각한 문제를 일으킬 수 있습니다. 전략 층이 가장 위험합니다. 조직 역량을 잘못 정의하거나 프레임워크를 어설프게 적용하면 향후 3~5년에 걸쳐 잘못된 가정이 조직 전체에 퍼집니다.

엔터프라이즈 아키텍트에게는 이 부채를 알아볼 시간과 시야가 있지만, 경고만으로는 부족합니다. 현재 상태, 원하는 상태, 사업상 이점을 데이터와 함께 제시하는 설득력 있는 논리를 만들어 경영진의 동의를 얻어야 합니다. 저자는 어느 부채에 맞설지도 신중히 고르라고 권합니다. 원본 데이터를 저장하는 시스템보다 혁신 실험용 시스템에서는 어느 정도 부채를 감수할 수 있습니다. 실험이 끝나면 정리하고, 실제로 해결할 자원도 확보해야 합니다.

## [The Search Problem: Why Your Computer Finds Things Faster Than You Do](https://deyaa1251.github.io/deyaa1251/posts/b_tree/?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

글은 현대 시스템에서 B-트리가 중요한 이유를 설명합니다. 저자가 이진 탐색 트리(BST)를 직접 구현했을 때, 디스크 읽기·쓰기를 모의하자 성능이 무너졌습니다. BST 탐색 비용은 높이에 좌우됩니다. 균형이 맞으면 O(log n), 한쪽으로 치우치면 O(n)까지 갑니다. 노드 하나마다 디스크를 한 번 읽는 모델에서 파일 10만 개를 탐색할 때 BST는 약 17번 읽었지만 B-트리는 3번이면 됐습니다. B-트리는 디스크 블록 하나(4 KB)에 맞는 ‘두툼한 노드’에 키를 여러 개 넣어 높이가 낮습니다. 저자가 보고한 모의실험에서 항목 10만 개를 순차적으로 삽입하자 BST는 4만 층에 이르는 연결 리스트로 변해 약 23.5분 걸렸고, B-트리는 3층 높이에서 3초 만에 끝났습니다.

B-트리와 그 변형은 데이터 순서와 관계없이 최악의 경우에도 안정적인 성능을 보장해 MySQL, PostgreSQL, MongoDB의 인덱스와 여러 저장 구조에 쓰입니다. 자료구조를 넘어서는 교훈은 맥락에 따라 최적의 설계가 달라진다는 것입니다. B-트리는 최선의 성능을 일부 내주는 대신 최악의 경우에 대한 보장을 얻으며, 실제 운영 시스템에서는 이 보장이 중요합니다.

## [Kafka is fast -- I'll use Postgres](https://topicpartition.io/blog/postgres-pubsub-queue-benchmarks?utm_source=bonobopress&utm_medium=newsletter&utm_campaign=2155)

이 글은 Kafka 같은 전용 시스템 대신 Postgres를 pub/sub와 큐로 쓸 때의 성능을 측정합니다. 테스트의 pub/sub 구성에서 메시지 크기가 1 KiB일 때, 4 vCPU 장비는 초당 약 5,000건을 쓰고(4.8 MiB/s), 팬아웃을 5로 설정하면 읽기는 24.6 MiB/s였습니다. p99 지연은 60 ms였습니다. 복제를 사용하는 3대짜리 클러스터에서는 처리량이 그대로였고 p99 지연만 186 ms로 늘었습니다. 96 vCPU 장비는 CPU를 약 10%만 사용하면서 쓰기 238 MiB/s, 읽기 1.16 GiB/s에 이르렀습니다. 큐에서는 4 vCPU 장비가 약 2.81 MiB/s에 p99 지연 17.7 ms를 기록했고, 96 vCPU 장비는 19.7 MiB/s를 처리했습니다.

저자는 요구 사항을 감당할 수 있을 때까지 Postgres를 쓰라고 결론짓습니다. 처리량이 초당 몇 메가바이트보다 낮은 대부분의 조직에서는 20%의 노력으로 약 80%의 경우를 충분히 지원할 수 있습니다. 그 정도 규모에서는 새 시스템 도입에 따른 운영비와 조직의 부담이 이점보다 큰 경우가 많습니다. 단순성과 신뢰성 덕에 ‘그냥 Postgres를 써라(Just Use Postgres)’가 널리 퍼지는 이유이기도 합니다.

## [You Need To Become A Full Stack Person](https://den.dev/blog/full-stack-person/?utm_source=tldrnewsletter)

Den Delimarsky는 AI 시대에 ‘풀스택형 인재’가 되어야 한다고 주장합니다. 많은 기술 역량이 LLM 덕분에 보편화되지만, 창의력과 비판적 사고, 빠른 실행을 결합하면 지속적인 경력상의 강점이 됩니다. 인터페이스와 서버를 모두 맡고 이용자까지 이해하는 제품 엔지니어가 늘어나는 데서 역할 간 경계가 흐려지고 있음을 볼 수 있습니다. 저자는 한 분야의 전문성과 폭넓은 기초를 갖춘 T자형 모델이 낡았다고 봅니다. 대신 여러 분야를 아우르는 넓은 지식 위에 제품 감각과 기술 숙련이라는 두 전문성을 세운 Π자형 모델을 제안합니다.

글은 창의력과 미적 감각, 비판적 사고, 소통, 분야를 넘나드는 지식, AI 활용, 제품 감각, 실행 속도, 빠른 학습력, 시스템 사고, 주도성이라는 열 가지 역량을 꼽습니다. AI는 안목과 판단력을 대신할 수 없습니다. 아이디어를 구현하는 수단으로 코드 작성 비용을 낮추지만, 무엇을 해야 하는지 제대로 고르는 비용은 줄여 주지 못합니다. 코드 작성이 더 이상 병목이 아니므로, ‘일단 시작하고 방법은 해 나가며 찾는다’는 주도적인 태도가 차이를 만듭니다.

**평가**: *iFlow CLI는 처음에는 꽤 잘했지만 뒤로 갈수록 영어를 너무 많이 섞었습니다. 프록시를 통해 더 많은 URL에 접근할 수 있다는 점은 좋았습니다. 다만 중국 프록시라 조금 찜찜하네요. 쓰는 도중 중국어로만 된 줄이 여럿 나와 이해하기 어려웠고 조금 걱정도 됐습니다 :v AGENTS.md를 더 다듬어 다시 시험해 보겠습니다.*

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
