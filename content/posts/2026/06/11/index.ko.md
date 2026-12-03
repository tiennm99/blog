---
title: "Newsletter #111"
date: 2026-06-11
tags: ["AI-Assisted", "Newsletter", "Rust", "PostgreSQL", "LLMs", "AI Agents", "Infrastructure"]
categories: ["Newsletter"]
---

*Newsletter #111을 즐겨 주세요.*

## [Learnings from 100K Lines of Rust with AI](https://zfhuang99.github.io/rust/claude%20code/codex/contracts/spec-driven%20development/2025/12/01/rust-with-ai.html)

Cheng Huang은 Claude Code, Codex CLI, Copilot 같은 AI 에이전트를 활용해 Azure의 Multi-Paxos 합의 엔진 Replicated State Library(RSL)를 Rust로 현대화한 과정을 들려줍니다. 최종적으로 코드는 약 13만 줄에 이르렀고 테스트는 1,300개를 넘었습니다. 이처럼 복잡한 분산 시스템의 코드를 AI가 올바르게 작성하도록 저자는 코드 계약(code contracts)을 활용했습니다. AI는 주요 함수의 사전 조건, 사후 조건, 불변식을 직접 작성하고, 테스트에서 이를 `assert`로 사용했으며, 특정 동작을 겨냥한 테스트와 속성 기반 테스트를 생성하는 데에도 활용했습니다. 그 덕분에 Paxos의 안전성을 위반하는 미묘한 버그를 프로덕션에 배포하기 전에 발견했습니다.

두 번째 기법은 가벼운 방식의 명세 주도 개발입니다. 엄격한 요구 사항과 설계 문서 세트를 유지하는 대신, spec-kit의 `/specify` 명령으로 인수 기준이 포함된 사용자 스토리를 만들고, `/clarify`로 AI가 스스로 비판적으로 검토하게 했습니다. 사용자 스토리 하나가 에이전트에게 맡기기 적당한 작업 단위가 됐습니다. 세 번째는 성능 최적화입니다. 약 3주 동안 AI는 지연 시간 계측을 추가하고, 벤치마크를 실행하고, 병목을 분석하고, 메모리 할당 축소, 제로 카피, 락 경합 완화 같은 개선을 제안했습니다. Rust의 메모리 안전성을 유지하면서 처리량을 초당 약 23,000회에서 300,000회로 높였습니다. 저자는 앞으로 AI가 사용자 스토리 하나를 처음부터 끝까지 처리하고, 계약 작업을 자동화하며, 더 큰 코드베이스에서 스스로 성능을 최적화하기를 기대합니다. 아키텍처에는 여전히 사람의 감독이 필요합니다.

## [Always Be Blaming](https://matklad.github.io/2026/05/18/always-be-blaming.html)

matklad는 코드를 여러 “차원”에서 읽는 방법을 제안합니다. 2차원 읽기는 먼저 해법을 떠올린 뒤 실제 코드와 비교해 이상한 점을 찾는 것입니다. 3차원 읽기는 코드가 시간에 따라 어떻게 바뀌었는지 추적하는 것입니다. 실제 코드 대부분은 마르코프적 성격을 띠므로 오늘의 형태는 풀려는 문제뿐 아니라 어제의 형태에도 영향을 받습니다. 네 번째 차원이자 궁극적인 목표는 처음 코드를 작성한 사람의 이유와 사고 흐름을 재구성하는 것입니다. 코드 읽기에 “마음 이론(theory of mind)”을 적용하는 셈입니다.

이를 위해 저자는 Git 기록을 핵심 조사 도구로 봅니다. GitHub에서 `y`를 눌러 링크를 특정 커밋에 고정하고, blame 모드를 켠 뒤 “blame prior to change”를 반복해서 선택합니다. 관련 커밋을 새 탭에서 열고 그 시점의 주변 파일을 살펴봅니다. 로컬에서는 자체 단축키를 씁니다. `,b l`은 현재 줄을 만든 커밋으로 체크아웃하고, `,b p`는 부모 커밋으로 돌아가며, `,b u`는 이전에 조사하던 지점으로 복귀하고, `,b w`는 GitHub 링크를 복사합니다. 이렇게 “제자리에서 blame”하면 LSP, 테스트 명령, `rg` 같은 검색 도구를 평소처럼 쓸 수 있습니다. 글은 매우 유용한 정보원인 코드 리뷰 코멘트가 Git 저장소에 속하지 않고 외부 서비스의 데이터베이스에 갇혀 있다는 점도 지적합니다.

## [Scaling PostgreSQL to power 800 million ChatGPT users](https://openai.com/index/scaling-postgresql/)

Bohan Zhang은 OpenAI가 약 8억 명의 사용자에게 ChatGPT와 API를 제공하기 위해 PostgreSQL을 확장한 방법을 공유합니다. 불과 1년 사이 PostgreSQL 부하가 10배 넘게 늘었지만, 여전히 Azure의 단일 프라이머리가 모든 쓰기를 받고 여러 리전에 걸쳐 읽기 복제본 50개 가까이가 배치되어 있습니다. 가장 큰 약점은 쓰기 부하입니다. PostgreSQL의 MVCC는 갱신할 때마다 행 전체를 복제하므로 쓰기와 읽기가 모두 증폭되고 테이블과 인덱스가 비대해집니다. 그래서 OpenAI는 프라이머리의 부하를 최대한 덜어 주기 위해 쓰기가 많고 단편화되기 쉬운 워크로드를 Azure Cosmos DB로 옮겼습니다. 기존 PostgreSQL 클러스터에는 새 테이블을 추가하지 못하게 했고, 샤딩에는 엔드포인트 수백 개를 수정해야 하므로 서두르지 않았습니다.

과부하 장애의 대부분은 같은 흐름을 따릅니다. 대량 캐시 미스, 비용이 큰 조인 쿼리, 새 기능 출시 때 집중되는 쓰기처럼 상위 계층에서 문제가 발생하면 지연이 늘고 요청이 타임아웃됩니다. 재시도가 다시 부하를 키워 악순환이 생깁니다. OpenAI는 이 고리를 끊기 위해 쿼리를 최적화하고 PgBouncer로 연결을 풀링하며, 캐시 락으로 캐시 미스 폭주를 막고 우선순위에 따라 워크로드를 격리합니다. 여러 계층에서 요청 속도를 제한하고, 스키마 변경은 최대 5초까지만 허용하며 백필을 통제합니다. 프라이머리의 WAL 전송 부담을 추가로 늘리지 않고 복제본 수를 늘리기 위해 Azure와 함께 연쇄 복제도 시험 중입니다. 그 결과 PostgreSQL이 초당 쿼리 수백만 건을 처리하며, 클라이언트 측 p99 지연은 수십 밀리초, 가용성은 99.999% 수준을 유지합니다.

## [Scaling Managed Agents: Decoupling the brain from the hands](https://www.anthropic.com/engineering/managed-agents)

Anthropic은 장기 실행 AI 에이전트를 자사에서 운영하는 서비스인 Claude Managed Agents의 아키텍처를 설명합니다. 하네스에는 모델이 아직 할 수 없는 일에 관한 가정이 들어가곤 하는데, 모델이 강해지면 그런 가정은 금세 낡습니다. 그래서 Anthropic은 모델, 하네스, 샌드박스, 세션을 컨테이너 하나에 묶는 대신 운영체제가 하드웨어를 가상화하듯 안정적인 인터페이스를 가진 세 구성 요소로 분리했습니다. 세션은 추가 전용 이벤트 로그이고, 하네스는 Claude와 도구 호출을 조율하는 루프이며, 샌드박스는 코드 실행 환경입니다. 구성 요소는 `execute()`, `emitEvent()`, `getSession()`, `getEvents()` 같은 함수로 통신합니다.

이 분리로 컨테이너는 손수 돌봐야 하는 “반려동물”에서 교체 가능한 리소스로 바뀝니다. 샌드박스에 장애가 나더라도 도구 호출 하나가 실패할 뿐이며 샌드박스를 다시 만들 수 있습니다. 하네스는 상태를 보관하지 않아 재시작하고 이벤트 로그에서 이어갈 수 있습니다. 하네스 하나로 여러 샌드박스와 작업할 수 있고, 네트워크 피어링 없이 고객 VPC에 연결할 수도 있습니다. 보안을 위해 신뢰할 수 없는 코드가 실행되는 샌드박스에는 인증 정보를 절대 두지 않습니다. 토큰은 초기화 시 리소스에 미리 연결하거나 보안 저장소에 보관해 프록시를 거치므로 프롬프트 인젝션으로 탈취하기가 어렵습니다. 컨테이너가 만들어지기를 기다리지 않고 즉시 추론을 시작해 지연도 크게 개선했습니다. 첫 토큰까지 걸리는 시간은 p50에서 약 60%, p95에서 90% 넘게 줄었습니다.

### Bonus

**이미지:**
![How does Claude Code keep long sessions from running out of context?](https://substackcdn.com/image/fetch/$s_!fap_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc111a2c6-71bd-45a7-8938-e8bb4f772cbc_1378x1390.png)
![How does a request actually travel through Claude Code?](https://substackcdn.com/image/fetch/$s_!VfjL!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F38f19060-e838-440a-971d-bdc1f2d3a167_1280x1546.jpeg)
![Forward Proxy, Reverse Proxy, and API Gateway Explained](https://substackcdn.com/image/fetch/$s_!cqW0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2e0de719-d0ac-497e-8f9c-b9c841422db8_2484x3002.png)
![RAGs vs Agents](https://substackcdn.com/image/fetch/$s_!eLEi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F52ccd4c2-dc53-4b9a-95b9-d87d6c353f88_2484x3002.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다.*
