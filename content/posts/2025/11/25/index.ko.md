---
title: "Newsletter #61"
date: 2025-11-25
tags: ["AI-Assisted", "Open Table Formats", "Spec-Driven Development", "Agentic Engineering", "JIT", "Compilers", "PostgreSQL"]
categories: ["Newsletter"]
---

*그렇게 오래 잠수한 것도 아닌데, 이제야 다시 올라왔네요. 뉴스레터 #61을 즐겨 주세요.*

## [Beyond Indexes: How Open Table Formats Optimize Query Performance](https://jack-vanlightly.com/blog/2025/10/8/beyond-indexes-how-open-table-formats-optimize-query-performance/)

SQL Server의 성능 최적화를 하다가 지금은 데이터 시스템을 전문으로 다루는 Jack Vanlightly는 Apache Iceberg나 Delta Lake 같은 개방형 테이블 형식(OTF)도 관계형 데이터베이스처럼 보조 인덱스를 추가해야 한다는 의견에 반박합니다. OLTP용 RDBMS에서는 B-트리 클러스터형 인덱스와 보조 인덱스로 한 행이나 소수의 행을 빠르게 찾는 대신 쓰기 비용이 커집니다. 분석 쿼리는 상황이 다릅니다. S3 같은 객체 스토리지에 저장된 불변의 열 지향 데이터 수백만 행을 훑기 때문에 보조 인덱스의 포인터를 따라가도 얻는 이점이 거의 없습니다.

OTF는 관련 없는 파일을 읽기 전에 통째로 제외하는 데이터 스키핑으로 속도를 높입니다. 물리적 배치(파티셔닝, 정렬, 파일 병합), 매니페스트와 데이터 파일의 최솟값·최댓값 통계, 지원되는 경우 파일 또는 행 그룹 단위의 블룸 필터, 구체화 뷰 같은 보조 수단을 활용합니다. 저자는 ‘배치가 가장 중요하다’고 요약합니다. 파티션을 필터 조건에 맞추고 비슷한 값을 가까이 두는 데이터 구성이 성능을 결정한다는 뜻입니다. 보조 인덱스에 가장 가까운 것은 구체화 뷰입니다. 앞으로는 OTF 명세 자체에 복잡한 인덱스를 넣기보다, 표준 테이블 명세 위에서 각 쿼리 엔진이 자체 최적화를 구현하는 방향을 예상합니다.

## [What's The Deal With GitHub Spec Kit](https://den.dev/blog/github-spec-kit/)

Den Delimarsky는 LLM이 코딩에 유용하지만 같은 요구 사항에도 프롬프트에 따라 다른 코드가 나올 만큼 결과의 편차가 크다고 봅니다. 그가 제안하는 해법은 명세 주도 개발(Spec-Driven Development, SDD)입니다. 명세에는 어떤 기능을 왜 만드는지 분명히 적고, 기술적 세부 사항은 의도적으로 제외합니다. GitHub Spec Kit은 이를 슬래시 명령으로 구현한 실험적 오픈소스 도구입니다. /constitution으로 핵심 원칙을 정하고, /specify로 명세를 쓰고, /clarify로 모호한 점을 명확히 합니다. /plan으로 기술 계획을 세우고, /tasks로 작업을 나눈 다음, 구현 전에 /analyze로 일관성을 검사합니다.

저자는 LLM을 의욕이 앞서는 주니어 엔지니어에 비유합니다. 명확한 요구 사항과 지도가 필요합니다. 그렇게 하면 명세는 실행 가능한 문서가 되고, 코드는 다시 생성해 요구 사항에 비춰 검증할 수 있어 교체가 쉬워집니다. 명세를 특정 기술과 분리하면 여러 구현 방식을 비교하기도 쉽습니다. 저자는 마우나케아산의 카메라 사진을 모으는 도구를 두 시간이 채 안 돼 만든 사례를 들면서도, 명세가 만능은 아니며 사람이 계속 감독하고 다듬어야 한다고 강조합니다. 모델의 역량이 커질수록 개발자의 의도를 정확히 전달하는 일이 병목이 되며, 좋은 명세가 이를 해결할 수 있다고 봅니다.


## [Just Talk To It - the no-bs Way of Agentic Engineering](https://steipete.me/posts/just-talk-to-it)

Peter Steinberger는 프로젝트의 코드 거의 전부를 AI가 쓰는 상황에서 자신의 에이전트 기반 엔지니어링 방식을 소개합니다. 핵심은 ‘그냥 말을 걸어 보라’는 것입니다. 복잡한 프레임워크를 좇기보다 충분히 강한 모델과 직접 작업하면서 자주 써 보고 감을 익히며, 과정은 단순하게 유지합니다. 기존 맥락을 더 효율적으로 쓰고, 속도가 더 빠르며, 메시지를 대기열에 넣을 수 있고, 행동에 앞서 여러 파일을 읽는다는 이유로 Claude Code보다 GPT-5-Codex를 선호합니다. 지시는 대부분 한두 문장이고, 고칠 곳을 정확히 보여 주는 스크린샷을 붙입니다. 중요한 개념은 ‘영향 범위(blast radius)’입니다. 변경이 몇 개의 파일에 걸칠지 가늠해 작업을 나눈 뒤 터미널 창에서 여러 에이전트를 병렬로 실행하고, 작은 단위로 커밋합니다.

맥락을 아끼기 위해 MCP보다 CLI를 선호하고, 기능을 만든 직후 같은 세션에서 테스트를 작성하며, 시간의 약 20%는 에이전트의 리팩터링에 씁니다. 반면 RAG, 하위 에이전트, ‘계획 모드’나 복잡한 에이전트 지시문에는 별다른 가치를 느끼지 못했습니다. 도구에는 Codex CLI, 음성 입력용 Wispr Flow, 백그라운드 작업용 tmux, 코드 검사에 쓰는 ast-grep, 약 800줄짜리 Agents.md가 있습니다. 좋은 소프트웨어를 만드는 일은 여전히 어렵고, 필요한 역량은 숙련된 엔지니어를 관리하는 일과 비슷하며, 아키텍처와 사용자 경험에 대한 기대는 오히려 높아졌다는 결론입니다.

## [JIT: so you want to be faster than an interpreter on modern CPUs](https://www.pinaraf.info/2025/10/jit-so-you-want-to-be-faster-than-an-interpreter-on-modern-cpus/)

PostgreSQL용 JIT 컴파일러를 개발하는 Pinaraf는 최신 CPU에서 JIT가 자동으로 인터프리터보다 빨라지지 않는 이유를 설명합니다. 오늘날 CPU는 슈퍼스칼라 구조에 비순차 실행과 분기 예측을 사용하므로 여러 명령을 병렬로 처리하며 지연을 효과적으로 숨길 수 있습니다. 전통적인 인터프리터는 switch 문으로 연산 코드를 분기해 예측하기 어려운 분기를 만듭니다. PostgreSQL은 이를 computed goto로 대체하고 연산 코드별 처리 위치로 바로 이동해 CPU의 분기 예측 정확도를 크게 높였습니다. 따라서 잘 만든 인터프리터는 컴파일된 코드와 놀랄 만큼 비슷한 성능을 낼 수 있습니다.

저자는 1,000만 행짜리 테이블의 `SELECT a FROM table WHERE a = 42`를 분석합니다. 쿼리는 SCAN_FETCHSOME, SCAN_VAR, FUNCEXPR_STRICT_2(null을 확인한 뒤 int4eq 호출), QUAL, DONE_RETURN 같은 연산 코드의 연속으로 변환됩니다. 상수에 대한 불필요한 null 검사를 빼면 7.9%, null 검사를 모두 빼면 9.5%, int4eq를 인라인하면 10.3% 빨라집니다. 실험용 JIT에서는 23% 빨라졌으며, 명령 수는 11%, 사이클 수는 20%, 분기 수는 13% 줄었습니다. 이런 최적화는 인터프리터와 JIT 양쪽에 적용할 수 있어 JIT의 전통적인 우위가 줄어듭니다. 확실히 앞서려면 더 깊은 최적화가 필요하며, 저자는 후속 글에서 설명할 예정입니다.

*이 글은 CCR에서 `x-ai/grok-4.1-fast:free` 모델을 써 봤습니다. 아직 별로인 것 같네요. 다듬지 않은 영어가 여러 군데 남았습니다. 더 개선해 보겠습니다.*

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
