---
title: "Newsletter #164"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Performance", "Database", "Linux", "Go", "Algorithms"]
categories: ["Newsletter"]
---

*Newsletter #164를 즐겨 주세요.*

## [Context engineering for agents: 33 tool calls down to 9](https://www.elastic.co/search-labs/blog/context-engineering-for-agents)

기업 데이터를 조회하는 AI 에이전트는 스키마, 필드 의미, 엔티티 간 관계를 스스로 파악하는 데 토큰의 대부분을 소모하며, 이후 모든 질문마다 같은 과정을 반복합니다. Elastic은 Elasticsearch 위에 구축한 컨텍스트 엔진 계층을 소개합니다. 비즈니스 지식을 Knowledge Indicators(KI)라는 구조화된 단위로 사전 계산해 하이브리드 검색, ES|QL, 벡터 검색을 지원하는 AI index에 저장합니다. Elastic Workflows는 저비용 소형 모델로 데이터 소스 프로필, 엔티티, 이상 징후, 쿼리 유의 사항을 추출하며, OpenTelemetry를 통해 운영 트레이스를 피드백해 컨텍스트 저장소를 지속적으로 개선합니다.

네 개의 Elasticsearch 인덱스와 Google Drive의 모의 계약서 약 50건을 대상으로 주요 고객사의 장애를 분석한 실험에서, 동일한 모델과 시스템 프롬프트를 MCP로 AI index에 연결하자 뚜렷한 개선이 나타났습니다. 도구 호출 횟수는 33회에서 9회로 줄었고, 입력 토큰은 2,279,253개에서 653,511개로 71% 감소했으며, 지연 시간은 213초에서 64초로 단축되었고 기준선이 놓친 모회사 관계까지 찾아냈습니다. 저자는 이 방식을 정적 컨텍스트 파일, 에이전틱 RAG, 긴 컨텍스트 윈도우와 비교하며 컨텍스트의 수집, 구축, 검색, 개선 모든 단계가 본질적으로 검색 문제임을 강조합니다.

## [Introducing Strands Decider 2B: a small, open source, decision model](https://strandsagents.com/blog/introducing-strands-decider/)

Strands Decider 2B는 빠른 실험과 로컬 CPU 또는 GPU에서의 직접 실행에 최적화된 20억 파라미터 규모의 오픈소스 결정 모델입니다. 자유로운 텍스트를 생성하는 LLM과 달리, 결정 모델 계열은 단일 병렬 패스에서 주어진 선택지 중 하나를 고르거나 단순한 수치 점수를 매기는 데 집중합니다. 코드 작성이나 대화를 포기하는 대신 매우 낮은 지연 시간을 달성하고, 항상 유효한 선택지를 반환하며, 각 결정의 확실성을 가늠할 수 있도록 잘 보정된 신뢰도 점수를 제공합니다.

아키텍처 측면에서는 Qwen3.5-2B 본체를 랭크 16 LoRA 어댑터로 미세 조정하고 언어 생성 헤드를 제거한 뒤, 100만 파라미터 남짓의 pointer head로 교체해 각 선택지의 은닉 상태와 답변 위치를 비교해 점수를 계산합니다. JevBench 공개 세트에서 v19는 2B급 33개 모델 중 3위(2B를 약간 넘는 모델을 제외하면 30개 중 1위)를 기록했으며 쉬운 작업을 100% 맞혔고, 중앙값 지연 시간은 Nvidia RTX 3090에서 약 115ms, M3 MacBook에서 약 153ms였습니다. Hugging Face의 전체 가중치와 코드, 데이터, 학습 스크립트가 모두 공개되어 있어 전체 LLM 호출 비용 없이 모델 라우팅, 도구 선택, 가드레일, Strands Harness의 도구 호출 전 검증 등에 활용할 수 있습니다.

## [The Dirty Pages Surprise: When a Read-Only Query Writes Terabytes](https://swingbit.github.io/dirty_pages/)

MonetDB에서 16억 행(고유 값 1억 1,200만 개) 테이블에 단순한 읽기 전용 쿼리 `select count(distinct i) from t`를 실행했는데 CPU 사용률은 약 10%이고 여유 RAM도 수십 GB가 남았는데도 1시간 13분이나 걸렸습니다. 저자는 디스크 랜덤 읽기라는 기존 가정 대신 `iostat`과 `/proc/<pid>/io`로 측정한 결과 NVMe 드라이브가 초당 약 1.9GB의 쓰기로 100% 포화되었고 총 쓰기량이 수 테라바이트에 달한다는 사실을 발견했습니다. 원인은 MonetDB가 해시 테이블 같은 대형 임시 구조를 `mmap` 메모리 매핑 파일에 두는 반면, Linux 커널의 기본 더티 페이지 쓰기 정책이 30초 만료 주기와 RAM 비율 약 10%~20% 임계값으로 동작해 다시 읽히지도 않을 임시 데이터를 디스크로 계속 내려쓰고 있었기 때문입니다.

임시 디렉터리를 `tmpfs`로 옮기거나 `dbextra=in-memory`를 켜면 실행 시간이 1시간 이상에서 1분 37초와 1분 29초로 줄고 CPU도 100% 활용되지만, 두 방법 모두 작업 세트가 RAM을 넘으면 OOM으로 강제 종료될 위험이 있습니다. 더 근본적인 해결책은 임시 영역을 디스크에 두되 `vm.dirty_bytes`, `vm.dirty_background_bytes` 같은 `sysctl` 파라미터를 조정하고 더티 페이지 만료 시간을 늘리는 것입니다. MonetDB는 WAL에 대한 `fsync`로 자체 영속성을 보장하므로 임시 파일은 쿼리 동안 페이지 캐시에 머물다 종료 시 쓰기 없이 삭제되어 OOM 위험을 피하면서도 1분 40초의 성능을 냈습니다.

## [timescale/pg_vectorsearch: High-performance vector search for PostgreSQL](https://github.com/timescale/pg_vectorsearch)

`pg_vectorsearch`는 PostgreSQL 18 이상을 위해 C로 작성된 오픈소스 확장으로, 벡터 데이터에 대한 고성능 근사 최근접 이웃 검색을 제공합니다. 핵심은 1억 개 이상의 벡터를 지원하는 PRISM(Partitioned Routing Index for Similarity Matching) 인덱스 접근 방식입니다. 메모리를 많이 쓰는 HNSW 그래프와 달리 PRISM은 PostgreSQL 버퍼 캐시에 유지되는 계층적 중심점 트리, 수학적 오차 한계를 갖춘 RaBitQ 이진 양자화 기반 2단계 필터링, AVX2·AVX512·NEON 등 SIMD 명령어로 최적화한 거리 계산을 결합합니다. 덕분에 동일한 재현율에서 pgvector의 IVFFlat과 HNSW보다 구축과 조회 모두 빠르며, 1억 벡터 데이터셋에서 RAM을 4분의 1만 쓰고도 HNSW를 앞섭니다.

사용 방식은 두 가지입니다. 내장 `vec32` 또는 `vec16` 타입으로 새 컬럼을 만들거나, `pgvector`와 나란히 설치해 기존 `vector` 및 `halfvec` 컬럼에 테이블 복사나 쿼리 수정 없이 바로 PRISM 인덱스를 생성할 수 있습니다. L2, 내적, 코사인 거리와 최대 8192차원을 지원하며 동적 업데이트와 커진 리스트를 제자리에서 분할하는 `prism_rebalance` 프로시저도 제공합니다. 다만 현재 알파 단계이므로 운영 환경에는 권장되지 않으며, 사전 릴리스 간 업그레이드 시 인덱스를 삭제하고 다시 생성해야 할 수 있습니다.

## [Chasing that 32 ms tail latency in ClickHouse](https://clickhouse.com/blog/chasing-32ms-tail-latency-clickhouse)

Native TCP 프로토콜로 ClickHouse를 사용하는 한 고객 환경에서 연결이 2초 이상 유휴 상태가 되면 다음 단순 `SELECT` 쿼리가 1회 네트워크 왕복(RTT)인 32ms가 아니라 항상 약 64ms 걸리는 현상이 나타났습니다. 엔지니어들은 애플리케이션 프로토콜과 Linux 커널 TCP 스택의 상호작용에서 원인을 찾아냈습니다. Native 프로토콜에서는 클라이언트가 `EndOfStream` 패킷을 받아야 쿼리가 끝나지만, 그전에 서버가 `Logs`, `Progress`, `ProfileEvents` 같은 작은 메타데이터 패킷을 따로따로 보냅니다. ClickHouse가 Nagle 알고리즘을 끄기 위해 `TCP_NODELAY`를 활성화했기 때문에 작은 쓰기마다 별도의 TCP 세그먼트가 됩니다. 연결이 RTO를 넘어 유휴 상태가 되면 Linux는 혼잡 윈도우를 `initcwnd`(고객 환경에서는 8 MSS)로 초기화하므로 작은 패킷 열이 한도를 넘어 ACK를 기다리게 되고, 정확히 32ms의 추가 왕복이 발생했습니다.

문제를 재현하기 위해 저자들은 Linux의 `netns`와 `tc`로 32ms 지연과 `initcwnd` 8을 모사하고, 첫 결과 행과 `EndOfStream` 사이의 꼬리 지연 시간을 따로 측정하는 Go 프로그램을 실행했습니다. `tcp_slow_start_after_idle=0`이나 `TCP_CORK` 같은 커널 설정에 의존하는 대신, ClickHouse는 애플리케이션 계층을 패치해 시간에 민감하지 않은 메타데이터 패킷을 한 번의 버퍼 쓰기로 묶되 `Progress`는 즉시 전송하도록 바꿨습니다. `tshark`로 측정한 결과 TCP `PSH` 패킷 수가 50개에서 25개로 절반 줄었고 32ms 꼬리 지연 시간도 완전히 사라졌습니다.

## [Redis now has compressed bitmaps (Roaring)](https://lemire.me/blog/2026/10/15/redis-now-has-compressed-bitmaps-roaring/)

Redis는 오래전부터 `SETBIT` 명령으로 정수 집합을 비트맵 형태로 저장해 왔으며, 일반 문자열 안에 비트를 직접 보관합니다. 이 방식은 단순하지만 데이터가 희소할 때 메모리 낭비가 큽니다. 오프셋 40억 위치에 비트 하나만 설정해도 512MB가 할당되며 이후 모든 `BITCOUNT`나 `BITOP`이 그 전체 영역을 스캔해야 합니다. Daniel Lemire의 글은 Antonio Viggiano가 Roaring 압축 비트맵 형식을 Redis 본체에 직접 통합했으며, Redis 8.12부터 `CONFIG SET bitmap-default-roaring yes`로 켜는 선택 기능으로 출시될 예정임을 소개합니다. 타입은 `bitmap`, 인코딩은 `bitmap-roaring`으로 표시됩니다.

평면 비트 문자열과 달리 Roaring은 데이터 분포에 맞춰 저장 구조를 자동으로 조정합니다. 희소한 구간은 짧은 정수 리스트, 조밀한 구간은 일반 비트셋, 연속된 구간은 런으로 저장하며 압축을 풀지 않고도 개수 세기, 교집합, 합집합을 수행합니다. Intel Xeon Gold 6548N 단일 코어에서 0.1% 무작위, 50% 무작위, 연속 구간, 해시된 32비트 ID 워크로드를 측정한 결과, Roaring은 여러 사례에서 비압축 비트맵보다 훨씬 빨랐으며 특히 문자열 비트맵이 연산마다 512MB를 훑어야 하는 해시 ID 시나리오에서 두드러졌습니다. 데이터 분포에 따른 트레이드오프는 남아 있지만 Redis 사용자들은 곧 설정 하나만으로 이 이점을 활용할 수 있게 됩니다.

## [Go CPU and Memory Requests and Limits in Kubernetes](https://learnkube.com/go-kubernetes-requests-limits)

Kubernetes에서 Go 서비스의 CPU와 메모리 제한을 설정하는 일은 자주 오해를 부릅니다. Go 1.27 런타임이 두 리소스를 전혀 다르게 다루기 때문입니다. CPU의 경우 컨테이너 인식 기본값이 `limits.cpu`를 올림한 값(최소 2)으로 `GOMAXPROCS`를 자동 계산하고 인플레이스 리소스 변경 시 주기적으로 갱신하지만, `requests.cpu`는 완전히 무시합니다. 이 동작을 끄거나 `go.mod`에 `go 1.24`를 선언해 빌드하면 2코어 컨테이너의 Go 프로세스가 호스트 코어 수에 맞춰 24개 스레드를 열어 CPU 할당량을 일찍 소진하고 매 주기 스로틀링됩니다. 실험에서 처리량은 초당 16억 2천만 회에서 11억 회 연산으로 떨어졌고 타이머 p99 지연은 약 26ms에서 89ms로 뛰었습니다.

메모리의 경우 Go는 `limits.memory`에 맞춰 `GOMEMLIMIT`를 자동 설정하지 않으며, 이 소프트 리밋은 힙, 고루틴 스택, 메타데이터 등 런타임이 관리하는 메모리만 계산합니다. 실행 파일, cgo 할당, 직접 `mmap`, 파일 캐시처럼 Go 집계 밖의 메모리도 컨테이너 한도에 포함되므로 힙 지표가 안전해 보여도 Linux가 `SIGKILL`(종료 코드 137)로 프로세스를 종료할 수 있습니다. 수만 개의 대기 고루틴도 힙 프로파일에 잡히지 않는 수백 MiB의 스택을 차지할 수 있습니다. 저자는 실제 부하 측정에 기반한 8단계 절차를 제시하며, `GOMEMLIMIT`를 `limits.memory`보다 5%~10% 낮게(또는 외부 메모리 여유를 더 두고) 설정하고, `GOGC`를 끄기보다 GC 빈도를 관찰하며, 실행 중인 파드 안에서 항상 `GOMAXPROCS`를 확인하라고 권고합니다.

## [Good Interfaces Make Good Neighbors](https://boz.com/articles/good-interfaces-make-good-neighbors)

소프트웨어 엔지니어링에서 좋은 인터페이스는 독립적인 시스템들이 서로의 내부 세부 사항을 전부 알지 못해도 원활하게 협업하도록 돕습니다. Andrew Bosworth는 팀 간 협업 역시 같은 원리로 작동한다고 말합니다. 팀 사이의 마찰은 흔히 인간관계 문제로 여겨지지만, 실제로는 업무 인터페이스가 불명확해 사람들이 서로의 의도를 추측하고 결정을 역추적하는 데 큰 에너지를 쏟는 경우가 대부분입니다.

저자는 팀 간 모든 접점에 필요한 세 가지 핵심 요소를 짚습니다. 첫째, 결정이 내려지고 갈등이 해결되도록 책임지는 단일 담당자를 두는 명확한 오너십입니다. 둘째, 현재 기준선 아래에 있는 항목까지 포함해 순서대로 확인할 수 있는 우선순위 목록으로, 모두가 트레이드오프를 이해하게 해 줍니다. 셋째, 요청 접수처, 검토자, 평가 기준, 답변 기한, 결정 기록 위치를 투명하게 밝힌 신규 업무 평가 프로세스입니다. 이 세 가지가 모두 갖춰졌는데도 양측의 해석이 엇갈릴 때만 상위 에스컬레이션을 진행해야 일상적인 의견 차이가 조직의 기능 장애로 번지는 일을 막을 수 있습니다.

## [How to serve trillions of tokens for trillion-parameter coding agents](https://modal.com/blog/trillion-tokens-trillion-parameters)

Kimi K2.6 같은 1조 파라미터 모델 기반의 최신 코딩 에이전트는 까다로운 추론 과제를 안깁니다. 개별 사용자에게 매우 빠른 토큰 생성 속도를 제공하면서도 수조 토큰 규모에서 합리적인 비용을 유지해야 하기 때문입니다. Modal은 이 워크로드의 핵심 특성이 입력 대 출력 비율 약 200:1(입력 약 10만 토큰 대 출력 500토큰)과 큰 접두사 중복을 지닌 다회전 세션에 있으며, 이로 인해 KV 캐시가 결정적 병목이 된다고 분석합니다. SGLang으로 NVFP4를 구동하는 Nvidia B200 클러스터에서 팀은 레플리카당 성능을 사용자별 2.8배, 레플리카 전체 기준 5.6배로 끌어올렸습니다.

단일 레플리카 수준에서 Modal은 4-GPU 텐서 병렬화(TP4)와 코딩 트레이스로 미세 조정한 DFlash 투기적 디코딩을 결합해 상호작용성을 최우선으로 높였고, 스텝당 수락 길이를 5.00에서 5.84토큰으로 늘려 20%의 추가 가속을 얻었습니다. TP4의 HBM 용량 한계를 넘기 위해 중간 버퍼 할당을 최적화하고, 평가로 품질을 검증한 뒤 KV 캐시를 BF16에서 FP8로, 공유 전문가를 NVFP4로 양자화했으며 HiCache로 호스트 RAM까지 L2 캐시를 확장했습니다. 다중 레플리카로 확장할 때는 상태 없는 세션 해싱이 포아송 형태의 부하 분산 편차와 단일 세션의 동시 다중 요청으로 인한 국소 과부하를 일으켰습니다. Modal은 부하와 KV 캐시를 인식하는 라우터를 새로 작성해 밀집 동시 세션을 분할하고 새 세션을 신규 레플리카로 우선 배치함으로써 하루 수천억 토큰 규모에서도 TTFT를 안정화했습니다.

## [Faster than earcut: triangulating 3.7M map polygons in 489 ms](https://globus.software/blog/2026/10/16/cutting-map-polygons/)

GPU는 삼각형만 그릴 수 있으므로 지도의 모든 다각형은 렌더링 전에 삼각형으로 분할해야 합니다. 저자는 바르샤바 지역 실제 다각형 374만 개에 2.93초가 걸리던 제약 Delaunay 삼각분할을 귀 자르기(ear clipping) 기법으로 교체하고 오픈소스 라이브러리 `earstrip`(단일 헤더 C++ 라이브러리 및 npm의 ISC 라이선스 WebAssembly 패키지)을 공개했습니다. 이미 2.6배 빠른 1,119ms의 기본 귀 자르기 구현에서 시작해 각 최적화를 개별 측정했습니다. 오목 꼭짓점만 검사해 882ms, 볼록 다각형 단축 경로와 지그재그 삼각형 스트립 출력으로 762ms, 큰 다각형의 오목 꼭짓점 버킷 분할로 697ms, 분기 없는 점 계수로 519ms, 비트마스크로 적중 꼭짓점을 표시해 최종 489ms에 도달하며 Delaunay보다 6배 빨라졌습니다.

좌표 격자로 반올림되고 때로 수천 개의 구멍을 포함하는 실제 지도 데이터에 대응하기 위해 `earstrip`은 유효한 귀가 남지 않거나 구멍이 128개 이상인 다각형에서는 제약 Delaunay 폴백을 유지해 구멍이 11,675개인 다각형을 606ms 대신 17ms 만에 처리합니다. 동일한 374만 개 다각형에서 네이티브 C++ `earstrip`은 `earcut.hpp`보다 14% 빠릅니다(489ms 대 557ms). 브라우저에서는 WebAssembly npm 패키지가 다각형별 호환 호출에서 `earcut.js`보다 1.4~1.6배 빠르며, WebGL 2 또는 WebGPU용 삼각형 스트립 버퍼를 직접 생성하는 호출에서는 V8과 JavaScriptCore에서 1.7~2.1배의 속도를 냅니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)으로 작성* --
