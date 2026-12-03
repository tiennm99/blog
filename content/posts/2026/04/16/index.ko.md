---
title: "Newsletter #96"
date: 2026-04-16
tags: ["AI-Assisted", "Go", "Garbage Collection", "AI Agent", "Software Engineering", "Clean Architecture", "Algorithms"]
categories: ["Newsletter"]
---

*Newsletter #96을 즐겨 주세요.*

## [Clean Architecture → Separation of Concerns trong Go](https://vjerci.com/writings/clean/separation-of-concerns/)

이 글은 관심사 분리(Separation of Concerns) 원칙을 설명합니다. 시스템 한곳에서 이미 처리하는 일에 다른 부분이 신경 쓰거나 같은 일을 반복해서는 안 된다는 원칙입니다. 저자는 함수 하나가 HTTP 요청 처리와 데이터 검증, 데이터베이스 작업을 모두 맡는 나쁜 예로 시작합니다. 이렇게 모든 일이 얽히면 어느 한곳을 고치기 위해 전체를 이해해야 하며, 복잡성이 커질수록 애플리케이션은 금세 유지보수하기 어려워집니다.

해법은 시스템을 네 계층으로 나누는 것입니다. HTTP는 요청을 받고 응답하는 일만 맡습니다. Service에는 인프라에서 분리된 비즈니스 로직을 두고, Repository는 모든 데이터베이스 작업을 처리합니다. Model은 다른 계층에 의존하지 않고 데이터 구조를 정의합니다. Go는 구조적 타이핑 덕분에 이런 구성을 지원합니다. 상속을 선언할 필요 없이 구조체가 인터페이스의 요건을 갖추면 자동으로 인터페이스를 충족합니다. 저자는 각 패키지에 한눈에 파악할 수 있는 명확한 책임 하나만 두고, 생성자에 의존성을 주입해 구성 요소의 관계가 초기화 코드에 드러나게 하라고 권합니다. IDE의 “find all implementations” 기능으로 인터페이스를 구현하는 구조체를 찾고, `var _ MyInterface = (*MyStruct)(nil)` 선언으로 해당 구현을 컴파일러가 검사하게 하는 방법도 제안합니다.

## [The Garbage Collector](https://internals-for-interns.com/posts/go-garbage-collector)

이 글은 GreenTea GC를 도입한 Go 1.26의 가비지 컬렉터(Garbage Collector, GC)를 깊이 살펴봅니다. Go의 GC는 객체를 이동하지 않고(non-moving), 프로그램과 동시에 실행되며(concurrent), 삼색 마크 앤 스윕(tri-color mark-and-sweep) 알고리즘을 사용합니다. 객체의 주소가 수명 내내 그대로라 포인터가 계속 유효하며, unsafe 코드나 C 코드와 함께 쓰기도 더 간단합니다. 각 주기는 네 단계로 이루어집니다. 스윕 종료(sweep termination), 프로그램과 동시에 실행되며 CPU의 약 25%를 사용하는 마킹(mark), 마킹 종료(mark termination), 할당 요청에 맞춰 지연 실행되는 스윕(sweep)입니다. 전체 주기에서 프로그램은 두 번만 아주 짧게 멈춥니다.

GreenTea의 새로운 점은 개별 객체 대신 크기가 같은 객체를 담은 메모리 영역인 span 전체를 큐에 넣는 것입니다. 이렇게 하면 스캔 전에 표시된 객체 여럿을 모으고 CPU 캐시를 더 잘 활용할 수 있습니다. 표시된 객체 비율이 12.5%를 넘는 span은 x86-64의 SIMD AVX-512 명령으로 4~8배 빠르게 스캔합니다. Yuasa-Dijkstra 하이브리드 쓰기 장벽은 프로그램이 포인터를 덮어쓸 때 이전 포인터와 새 포인터를 모두 표시해 살아 있는 객체를 놓치지 않도록 합니다. 고루틴의 할당 속도가 마킹보다 빠르면 mark assist로 고루틴도 마킹에 참여하게 해 백프레셔를 적용합니다. 마지막으로 GC Pacer는 `GOGC`(기본값은 100으로, 힙이 두 배로 늘면 실행)와 `GOMEMLIMIT`(런타임이 관리하는 메모리의 소프트 한도)를 기준으로 실행 시점을 결정합니다.

## [The Skill of Using AI Agents Well](https://www.lesswrong.com/posts/9xAwybDhtgzGYPnbs/the-skill-of-using-ai-agents-well)

이 글은 AI 에이전트와 일한 경험을 나누며, 병목은 AI의 능력이 아니라 사람이 쏟을 수 있는 주의력이라는 주장을 중심에 둡니다. 그래서 저자는 자신이 작업할 때 겪는 마찰을 줄이는 절차에 집중합니다. 항상 가장 좋은 모델에 가장 높은 추론 수준을 설정하고, 상세 로그를 켜서 AI가 스스로 오류를 조사하게 하며, git worktree로 AI 세션마다 브랜치를 따로 둬 여러 세션을 동시에 실행해도 같은 파일을 건드리지 않도록 합니다. 시나리오 다섯 개를 동시에 테스트하는 것처럼 병렬화할 수 있는 일은 여러 서브에이전트에 나누어 맡깁니다.

접근 권한과 관련해서는 안전이 명백한 명령을 허용 목록에 넣고, 두 번째 AI로 권한 요청을 자동 평가하며, 에이전트가 사람의 답을 기다릴 때 알림음이 나도록 하라고 권합니다. 새 세션에서 다시 리뷰하면 원래 세션이 놓친 문제를 발견하는 경우가 많습니다. 모든 세션을 추적하는 대시보드가 있으면 응답을 기다리는 세션도 빠르게 찾을 수 있습니다. 저자는 데이터베이스 구성이나 UI 테스트 같은 준비 작업을 AI에 전적으로 맡기고, 모델의 성능이 나빠지는 조짐이 보이면 다른 제공업체로 옮깁니다. 세션 간에 기억을 유지하는 시스템도 시험 중이지만 아직 마음에 드는 해법을 찾지 못했습니다.

## [The unwritten laws of software engineering](https://newsletter.manager.dev/p/the-unwritten-laws-of-software-engineering)

이 글은 소프트웨어 엔지니어가 값비싼 실수를 한 뒤에야 배우는 경우가 많은 규칙 일곱 가지를 정리합니다. 배포 직후 프로덕션에 장애가 생기면 내 변경에 문제가 없다고 증명하는 데 몇 시간을 보내는 대신 먼저 롤백한 뒤 조사합니다. 백업은 실제로 복구에 성공했을 때에만 진짜로 존재한다고 할 수 있습니다. 데이터가 늘어날수록 유실될 수 있는 데이터 범위, 복구할 권한이 있는 사람, 실제 복구 시간을 정확히 파악해야 합니다. 로그는 균형을 맞추기 어렵습니다. 장애 때 필요한 정보가 부족하거나, 로그가 너무 장황한데도 서비스 간 추적에 필요한 공통 요청 ID가 없을 수 있습니다.

데이터에 영향을 주는 변경에는 모두 테스트를 거친 롤백 계획이 있어야 합니다. 한 번도 시험하지 않은 계획은 필요할 때 작동하지 않을 가능성이 높습니다. 모든 외부 의존성은 언젠가 실패하므로 요청 제한을 알아 두고, 서비스가 중단됐을 때의 동작을 테스트하고, 캐시와 큐 또는 사용자 알림 계획을 마련합니다. 가용성이 각각 99.9%인 두 시스템을 직렬로 연결하면 장애가 독립적이고 두 시스템이 모두 가용해야 한다는 조건에서 신뢰성은 약 99.8%가 됩니다. 위험한 작업에는 “네 눈” 원칙을 적용해 다른 사람에게 함께 봐 달라고 합니다. 말로 설명하는 것만으로도 스스로 오류를 발견하는 경우가 많습니다. 마지막으로 임시 해법만큼 오래가는 것도 없으므로, 임시방편을 덧대는 대신 범위가 제한적이면서도 단순하고 깔끔한 해법을 작성합니다.

## [Big tech engineers need big egos](https://www.seangoedecke.com/big-tech-needs-big-egos/)

Sean Goedecke는 기술 업계에 자아가 설 자리가 없다는 흔한 견해를 반박하며, 대기업 엔지니어가 성공하려면 충분히 강한 자아가 필요하다고 주장합니다. 이들은 매일 자신의 실수와 이해하기 어려울 만큼 복잡한 코드베이스를 상대합니다. 불가능해 보이는 문제마저 풀 수 있다는 믿음이 필요한 이유입니다. 조직에서도 자신감이 있어야 불확실성이 크더라도 명확한 기술적 견해를 견지하고, 인기가 없더라도 동료 수백 명에게 영향을 미치는 결정을 내리며, 고위 경영진의 오해를 지적할 수 있습니다.

역설적으로 유능한 엔지니어는 조직의 구조 앞에서 자아를 내려놓을 줄도 알아야 합니다. 프로젝트가 취소되거나 내부 정치적 논쟁에서 지거나 모호한 결정이 내려져도 원망하지 않고 받아들일 수 있어야 합니다. 저자는 이를 “카멜레온” 같은 태도라고 부릅니다. 동료에게는 단호하되 위계를 존중한다는 뜻입니다. 그는 또한 번아웃이 과로가 아니라 노력을 인정받지 못하는 데서 온다고 봅니다. 특히 기술적으로 옳은 결정이 조직 정치와 충돌한다는 이유로 불이익을 받을 때 그렇습니다. 이 균형을 잡기가 어려워 뛰어난 시니어 엔지니어는 늘 드뭅니다.

## [Sorting algorithms](https://simonwillison.net/2026/Mar/11/sorting-algorithms/)

Simon Willison은 Claude Artifacts로 정렬 알고리즘을 보여 주는 애니메이션 데모를 만든 과정을 공유합니다. 처음에는 버블 정렬, 선택 정렬, 삽입 정렬, 병합 정렬, 퀵 정렬, 힙 정렬을 넣었습니다. Timsort를 추가하라고 요청하자 Claude는 GitHub에서 CPython 저장소를 직접 복제하고 `Objects/listobject.c` 소스 코드와 `Objects/listsort.txt` 문서를 읽어 구현했습니다. 다만 GPT-5.4 Thinking에 검토를 맡기니 완전한 Timsort 구현은 아니고 Timsort에서 영감을 얻은 단순한 적응형 병합 정렬이라는 평가가 나왔습니다. AI 모델끼리 결과를 교차 검증하는 데 가치가 있음을 보여 주는 예입니다.

인터페이스를 몇 차례 다듬은 뒤에는 “Run all” 버튼으로 일곱 알고리즘이 격자에서 동시에 경쟁하도록 했습니다. 비교와 교환 횟수를 실시간으로 표시하고, 연산별로 색을 달리했습니다. 비교는 분홍색, 교환은 주황색, 피벗은 빨간색, 정렬된 부분은 보라색입니다. 시험 실행에서는 Timsort가 가장 빨랐고 퀵 정렬과 병합 정렬이 그 뒤를 이었으며, 버블 정렬이 가장 느렸습니다. 현재의 AI 도구로는 대화하며 결과를 다듬는 것만으로 대화형 학습 자료를 빠르게 만들 수 있음을 보여 줍니다.

### Bonus

**이미지:**
![12 Claude Code Features Every Engineer Should Know](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F438c4c2f-0fa8-4748-9953-b63fd69674f4_2508x3000.png)
![How does REST API work?](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F75e97a13-b186-4f16-ab59-f9a96867f744_1899x1536.jpeg)
![7 Key Load Balancer Use Cases](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0169578f-af50-4b3a-b8ed-542ee7ebf80f_2250x2814.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
