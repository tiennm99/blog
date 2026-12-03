---
title: "Newsletter #93"
date: 2026-03-28
tags: ["AI-Assisted", "Newsletter", "AI", "PostgreSQL", "Rust", "System Design", "Performance"]
categories: ["Newsletter"]
---

*Newsletter #93을 즐겨 주세요.*

## [Lessons from Building Claude Code: How We Use Skills](https://x.com/trq212/status/2033949937936085378)

Anthropic의 엔지니어 Thariq Shihipar는 사내에서 Claude Code 스킬 수백 개를 운영하며 얻은 교훈을 정리합니다. 먼저 스킬이 “그저 Markdown 파일”이라는 오해를 바로잡습니다. 실제로 각 스킬은 에이전트가 직접 찾아 쓰고 조작할 수 있는 스크립트, 리소스, 데이터를 담는 디렉터리입니다. 동적으로 훅을 등록하는 등 다양한 설정도 가능합니다. 팀이 스킬을 분류해 보니 라이브러리와 API 참고 자료, 제품 검증, 데이터 조회와 분석, 팀 절차 자동화, 스캐폴딩 코드 생성, 코드 품질 보증, CI/CD와 배포, 장애 대응 런북, 인프라 운영 등 몇 가지 익숙한 범주로 나뉘었습니다. 좋은 스킬은 대개 한 범주에 들어가지만 이해하기 어려운 스킬은 여러 범주에 걸칩니다.

저자는 스킬을 쓸 때 뻔한 내용은 빼고 기본 동작과 다른 방식으로 Claude를 이끌어야 하는 부분에 집중하라고 권합니다. 실제 실패 사례를 바탕으로 쌓은 “Gotchas”가 가장 가치 있는 부분입니다. `description` 필드는 사람을 위한 요약이 아니라 스킬을 *언제* 활성화할지 설명하는 부분입니다. 스킬은 사용자 설정을 `config.json`에 저장하고 설정이 없을 때 `AskUserQuestion`을 사용할 수 있습니다. 위치가 바뀌지 않는 데이터 디렉터리에 로그나 JSON으로 “기억”을 저장할 수도 있습니다. 스크립트를 미리 제공하면 Claude는 같은 코드를 다시 쓰는 대신 스크립트를 조합하는 데 작업 횟수를 쓸 수 있습니다. 마지막으로 스킬은 이름으로 서로를 참조할 수 있고, 팀은 `PreToolUse` 훅으로 사용량을 측정해 많이 쓰이는 스킬과 거의 활성화되지 않는 스킬을 파악합니다.

## [The Future Of Software Engineering with Anthropic](https://www.akashbajwa.co/p/the-future-of-software-engineering)

Akash Bajwa는 Anthropic의 Ash Prabaker와 Stripe, NVIDIA, Microsoft, Google DeepMind, xAI, Apple, Scale AI, OpenAI의 기술 리더가 AI로 달라지는 소프트웨어 개발에 관해 나눈 좌담을 정리합니다. Claude Code는 2024년 말 간단한 명령줄 인터페이스로 출발했습니다. 당시가 아닌 6~12개월 후의 모델 역량을 염두에 두고 설계됐고, 강제 도입이 아닌 실용적인 가치 덕분에 널리 쓰이게 됐습니다. 논의를 관통하는 생각은 재귀적인 개선 주기입니다. 더 좋은 코딩 도구가 더 나은 모델을 만드는 데 도움을 주고, 그 모델이 다시 도구를 개선합니다. 일부 회사는 이미 사람의 개입을 거의 받지 않고 버그를 분류하고 평가 모음과 대조한 뒤 수정용 풀 리퀘스트를 여는 시스템을 갖췄습니다.

작업 방식에서는 테스트를 먼저 작성하는 것이 기본이 됐습니다. 사람의 코드 리뷰는 보호 장치보다 병목에 가까워지고 있으며, 코드 주석은 다음 에이전트 세션에서 필요하므로 남겨 둡니다. 사람이 작성한 맥락 문서는 여전히 유용하지만, 오래됐거나 에이전트가 스스로 생성한 문서는 해로울 수 있습니다. 일부 회사는 채용할 때 순수한 코딩 능력보다 기술의 최전선에서 계속 실험할 의지가 있는 사람을 우선합니다. 아직 남은 문제로는 사람이 감독하면서 여러 시간 걸리는 작업을 에이전트에 맡기는 방법, 대규모 컨텍스트 관리, AI로 모든 것이 가능해지면서 더 어려워진 우선순위 결정이 있습니다.

## [Rob Pike's 5 Rules of Programming](https://www.cs.unc.edu/~stotts/COMP590-059-f24/robsrules.html)

Go의 공동 개발자이자 Bell Labs에서 일했던 Rob Pike는 간결한 프로그래밍 규칙 다섯 가지를 정리했습니다. UNC의 COMP590 강의에서 이 규칙을 자료로 사용합니다. 첫 두 규칙은 최적화에 관한 것입니다. 병목은 대개 뜻밖의 곳에 있으므로 프로그램이 어디에 시간을 쓰는지 미리 짐작할 수 없습니다. 효과를 입증하기 전에 성능 개선 기법을 서둘러 추가하지 말고, 먼저 측정한 뒤 한 부분이 실제로 나머지보다 압도적으로 많은 시간을 차지할 때만 손보세요. 두 규칙은 Tony Hoare의 유명한 말 “성급한 최적화는 모든 악의 근원이다”를 달리 표현한 것입니다.

규칙 3과 4는 복잡한 알고리즘은 상수 항이 커서 n이 작을 때 느린데, 실제로 n은 대개 작다고 경고합니다. 복잡한 알고리즘은 버그가 생기기 쉽고 구현도 어려우므로 단순한 알고리즘과 자료 구조를 쓰세요. Ken Thompson은 이를 “확신이 없으면 완전 탐색을 써라”라고 요약합니다. 다섯 번째 규칙이 핵심입니다. 데이터가 모든 것을 결정합니다. 알맞은 자료 구조를 골라 합리적으로 구성하면 알고리즘은 거의 저절로 드러납니다. 프로그래밍의 중심에는 알고리즘이 아니라 자료 구조가 있습니다.

## [Introduction to PostgreSQL Indexes](https://dlt.github.io/blog/posts/introduction-to-postgresql-indexes/)

Dalto Curvelano는 인덱스가 무엇인지는 직관적으로 알지만 내부 동작이 궁금한 개발자를 위해 PostgreSQL 인덱스의 작동 방식을 설명합니다. 데이터가 힙의 8KB 페이지에 저장되는 방식과 인덱스가 읽는 데이터양을 줄이는 이유부터 시작합니다. 예제에서는 행 100만 개의 테이블을 순차 스캔하는 데 약 265ms가 걸렸지만, 인덱스를 만들자 0.077ms로 줄었습니다. 경험적으로 쿼리가 전체 행의 약 15~20% 미만을 반환할 때만 인덱스가 유용하고, 이를 넘으면 쿼리 플래너는 보통 순차 스캔을 고릅니다. 인덱스에는 비용도 듭니다. 디스크와 메모리를 차지하고 INSERT/UPDATE/DELETE를 느리게 하며 쿼리 플래너의 작업을 늘리므로 무분별하게 추가해서는 안 됩니다.

글의 대부분은 인덱스 종류를 다룹니다. B-Tree는 기본값이자 가장 유연한 선택입니다. PostgreSQL 18부터는 skip scan 기능으로 쿼리가 첫 번째 열을 필터링하지 않아도 다중 열 인덱스를 사용할 수 있습니다. 해시 인덱스는 동등 비교만 지원하지만 UUID나 URL처럼 긴 데이터에는 B-Tree보다 작습니다. BRIN은 매우 작아 추가 전용 테이블과 시계열 데이터에 적합합니다. GIN은 전문 검색, 배열, JSONB에 쓰이고, GiST/SP-GiST는 기하 데이터와 범위 값에 쓰입니다. 저자는 일부 행만 인덱싱하는 부분 인덱스, 데이터와 가시성 맵이 조건을 만족할 때 힙 접근을 피할 수 있는 `INCLUDE` 기반 커버링 인덱스, 함수 결과를 인덱싱하는 표현식 인덱스도 소개합니다.

## [Using Rust and Postgres for everything: patterns learned over the years](https://kerkour.com/rust-postgres-everything)

Sylvain Kerkour는 거의 모든 백엔드를 Rust와 PostgreSQL로 구축하며 정리한 설계 패턴을 공유합니다. 단순하고 안정적인 도구를 골라 비용을 낮추고 운영 유연성을 높이는 것이 그의 철학입니다. 첫 사례는 Go로 작성된 데이터 처리 서비스를 고성능 메모리 할당기를 갖춘 Rust로 다시 작성한 일입니다. 배치당 처리 시간은 약 30분에서 5분 미만으로 줄었고, 필요한 RAM은 4GB에서 512MB로 감소했으며, nil 포인터 오류도 사라졌습니다.

코드에서는 단순하고 성능이 좋으며 컴파일 시 SQL을 검사하는 매크로를 제공하는 `sqlx`를 ORM 대신 사용합니다. 데이터베이스의 과부하를 막기 위해 `UNNEST`로 쓰기를 최대 10,000행씩 묶습니다. 익숙한 인프라 구성 요소 중 여럿도 PostgreSQL 자체로 대체합니다. 예를 들어 CRON 스케줄러의 리더를 뽑을 때 `pg_try_advisory_lock()`을 사용하면 ZooKeeper나 Redis가 필요 없습니다. 임시 데이터에는 Redis 대신 `UNLOGGED` 테이블을 씁니다. WAL에 기록하지 않아 더 빠르지만 시스템 장애 시 데이터는 보존되지 않습니다. UUID v7을 키로 써서 인덱스 단편화를 줄이고 작업을 가져올 때 `FOR UPDATE SKIP LOCKED`를 사용하면 PostgreSQL을 신뢰할 만한 작업 큐로 활용할 수 있습니다.

## [air traffic control: the IBM 9020](https://computer.rip/2026-01-17-air-traffic-control-9020.html)

J. B. Crawford는 미국 연방항공청(FAA)이 항공 교통 관제를 자동화하는 데 사용한 다중 컴퓨터 시스템 IBM 9020의 역사를 들려줍니다. 완전한 시스템이 처음 설치된 해는 1967년입니다. 그전에는 군 방공용으로 개발된 SAGE를 민간에 사용하는 방안도 검토됐습니다. 하지만 SAGE는 배정된 고도가 중복되는지 확인하지 않았고, 항공기 사이의 안전 간격이 무너지는 상황도 감지하지 못했습니다. 당시 공중 충돌은 정치적으로 민감한 문제였습니다.

IBM 9020은 본질적으로 Storage Element가 관리하는 공유 메모리를 통해 S/360 컴퓨터 6~7대를 연결한 시스템입니다. 실시간 제어 프로그램이 작업을 배분하고 주변 장치 수백 개를 조율했습니다. 특히 주목할 점은 내결함성입니다. 문제가 생기면 OEAP 프로그램이 자동으로 진단하고 일시적인 오류는 무시하거나, 구성 레지스터를 다시 써 고장 난 하드웨어를 시스템에서 제거하면서도 항공 교통 관제를 계속했습니다. 이 시스템은 1980년대 중반까지 운영됐고, 일부 표시 시스템은 1990년대까지 쓰였습니다. 소프트웨어와 이중화 체계를 신중하게 설계하면 상용 하드웨어도 생명이 걸린 업무를 감당할 수 있음을 보여 줍니다.

## [SFQ: Simple, Stateless, Stochastic Fairness](https://brooker.co.za/blog/2026/02/25/sfq.html)

Marc Brooker는 Paul McKenney의 1990년 논문에 나온 Stochastic Fairness Queuing(SFQ)을 소개합니다. 분산 시스템에 쓰이는 작은 알고리즘 중 그가 가장 좋아하는 것 가운데 하나입니다. 전통적인 공정 큐잉은 고객마다 별도의 큐를 유지합니다. 큐 수가 O(고객 수)이고 라운드 로빈으로 돌보는 데 드는 작업도 그에 비례하므로 규모가 커지면 감당하기 어렵습니다. SFQ는 O(1)개의 고정된 큐만 쓰고 해시 함수로 고객을 큐에 배정합니다. 두 고객이 같은 큐에 배정되고 한쪽이 “시끄러운 이웃(noisy neighbor)”이면 다른 쪽은 계속 불이익을 받습니다. SFQ는 해시 함수를 주기적으로 바꿔 이번에 충돌한 고객 쌍이 다음 기간에는 거의 충돌하지 않도록 합니다.

Brooker는 SFQ에 셔플 샤딩과 best-of-two를 결합한 변형도 제안합니다. 고객마다 큐의 부분집합을 배정하고(큐 두 개면 충분할 수도 있습니다), 요청은 그중 가장 짧은 큐에 넣으며, 부분집합을 주기적으로 다시 섞습니다. 큐 수와 삽입·제거 비용이 모두 O(1)입니다. 트래픽을 과도하게 발생시키는 고객이 소수라면 그 고객을 다른 고객으로부터 효과적으로 격리할 수 있습니다. 이 기법은 한 서버에서 여러 고객을 처리할 때나 여러 서버 사이에서 부하를 분산할 때 모두 사용할 수 있습니다.

## [How many branches can your CPU predict?](https://lemire.me/blog/2026/03/18/how-many-branches-can-your-cpu-predict/)

Daniel Lemire는 최신 CPU의 분기 예측기가 분기를 얼마나 많이 “기억”할 수 있는지 측정합니다. 테스트는 루프에서 난수를 생성해 홀수일 때만 버퍼에 기록합니다. 이론상 CPU는 절반을 틀리게 예측합니다. 하지만 같은 난수열을 반복해 실행하면 CPU가 점차 분기 패턴을 외웁니다. 난수열을 늘려 가면 정확도가 무작위 추측 수준으로 떨어지는 한계를 찾을 수 있습니다. AMD Zen 5는 약 30,000개 분기를 완벽히 예측했고, Apple M4는 약 10,000개, Intel Emerald Rapids는 Zen 5의 6분의 1에 불과한 약 5,000개였습니다.

실무 교훈은 성능 측정에 있습니다. 테스트 데이터가 작아서 분기 예측기의 기억 용량 안에 들어가면 CPU가 패턴을 외워 실제 데이터에서 실행할 때보다 훨씬 좋은 수치가 나옵니다. 따라서 측정 결과가 실제 운영 환경을 제대로 반영하게 하려면 작은 데이터 세트를 반복해서 쓰는 대신 충분히 크고 다양한 데이터 세트를 사용해야 합니다.

### Bonus

**이미지:**
![Different Types of Tests](https://substackcdn.com/image/fetch/$s_!tS1T!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F958d36d9-6b19-4949-b6a6-6aa614ede834_2508x2960.jpeg)
![How Single Sign-On (SSO) Works](https://substackcdn.com/image/fetch/$s_!c4WE!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd86cd367-494f-4031-9793-f27e6142e54b_2508x3000.png)
![How LLMs Use AI Agents with Deep Research](https://substackcdn.com/image/fetch/$s_!em-f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7e7e23e9-2a5a-4b06-a3fa-ccb6c5493f1d_2508x3000.png)
![How hackers steal passwords](https://substackcdn.com/image/fetch/$s_!kRPi!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3d3b2bb9-fc09-48d9-89b7-52bc37098af9_2360x2960.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
