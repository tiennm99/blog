---
title: "Newsletter #158"
date: 2026-12-19
tags: ["AI-Assisted", "AI Agents", "LLM", "Go", "PostgreSQL", "Software Architecture", "Performance"]
categories: ["Newsletter"]
---

*Newsletter #158을 즐겨 주세요.*

## [Brownfield Agentic Engineering](https://addyo.substack.com/p/brownfield-agentic-engineering)

Addy Osmani는 암묵지, 레거시 서비스, 팀 간 제약이 저장소 밖에 존재하는 오래된 브라운필드 시스템에서 AI 에이전트를 안전하게 운영하는 방법을 공유합니다. 에이전트가 무작정 코드를 수정하도록 두는 대신, 사람이 코드베이스를 세 구역으로 나누길 권장합니다. 테스트가 탄탄하고 격리되어 에이전트가 촘촘한 루프로 작업할 수 있는 그린 존, 품질이 혼재되어 수정 전 현재 동작을 고정하는 특성 테스트를 먼저 작성해야 하는 옐로 존, 그리고 인증·결제·권한 같은 민감한 영역으로 매 단계 사람이 함께해야 하는 레드 존입니다.

팀은 비즈니스 뉘앙스, 역사적 맥락, 아키텍처 트레이드오프처럼 코드가 스스로 말하지 못하는 내용만 문서화해야 합니다. 옐로와 레드 존에서는 읽기 전용 조사 단계를 분리해 지속 가능한 이해 문서를 남긴 뒤 새 컨텍스트에서 계획을 세우고, 리뷰도 인수 기준에 따라 백지상태에서 시작합니다. 반복되는 리뷰 피드백은 하네스 안의 자동 검사 규칙, 훅, 테스트로 전환합니다. 현대화 작업을 할 때는 특성 테스트나 Netflix처럼 실제 트래픽 비교로 기존 동작을 고정한 뒤, 구 경로 삭제까지 포함해 단위별로 온전히 이전해야 합니다. Bun(11일 만에 535,000줄을 Zig에서 Rust로 이전), Asana, Shopify 사례를 들며 견고한 검증 체계를 갖춘 뒤에야 병렬화를 도입하고, 진척도는 생성된 코드 줄 수가 아니라 실제 결함과 제거된 레거시 의존성으로 측정해야 한다고 강조합니다.

## [Run 40% more post-training experiments on the same GPUs with llm-d time-slicing](https://llm-d.ai/blog/increase-researcher-velocity-rl-llm-d-time-slicing)

Aishu Kamal과 Sunil Arora는 동일한 GPU 풀에서 여러 풀 파라미터 LLM 사후 학습 작업을 동시에 실행하는 `llm-d`의 협력형 타임 슬라이싱에 대한 실증 결과를 제시합니다. 동결된 베이스 모델을 공유할 수 있는 LoRA와 달리 SFT나 강화학습(RL) 같은 풀 파라미터 학습은 각 작업이 전체 가중치와 옵티마이저 상태를 점유해야 합니다. 이 때문에 연구팀은 대기열에서 기다리거나 전용 GPU를 할당해야 했고, RL이 생성과 학습을 번갈아 수행하는 동안 30%–74%의 유휴 시간이 낭비되었습니다.

저자들은 `llm-d` 스택을 Kubernetes 기반 셀프 호스팅 파인튜닝 서비스인 OpenRL에 통합해 `generate_samples`, `forward_backward`, `optim_step` 같은 Tinker 스타일 프리미티브를 제공합니다. Kubernetes Dynamic Resource Allocation으로 하드웨어를 오버섭스크라이브하고 각 작업 단위를 `acquire()`와 `yield()`로 감싸면, TimeSlice Orchestrator가 GPU 독점 권한을 번갈아 부여하고 Snapshot Agent가 VRAM과 호스트 메모리 사이에서 상태를 저장·복원합니다. 공유된 NVIDIA H100 GPU 2대에서 이기종 작업 3개(Qwen3-1.7B의 Text-to-SQL RL, Qwen2.5-7B의 Math RL, Gemma 4 E2B의 Dialogue SFT)를 동시 실행한 결과, 순차 실행 시 54분 걸리던 작업이 39분 만에 완료되었습니다(같은 시간 대비 실험량 40% 증가, GPU 시간은 1.80에서 1.30으로 28% 절감). 전용 GPU 6대와 비교하면 물리 GPU를 67%, GPU 시간을 38%(2.10에서 1.30으로) 줄이면서 학습 GPU 가동률을 15.6%에서 34.2%로 두 배 이상 높였고 수렴 품질도 유지했습니다.

## [Training a 4B model to produce 81% faster query plans than Postgres](https://rohanbansal.com/qorl)

Rohan Bansal은 소형 4B 오픈 웨이트 모델(`empero-ai/Qwen3.8-4B-Distill`)을 학습시켜 `pg_hint_plan` 힌트를 생성함으로써, PostgreSQL의 반복적인 분석 쿼리를 기본 계획보다 빠르게 실행한 실험을 소개합니다. 조인 순서 선택은 NP-난해 문제이며, PostgreSQL은 컬럼 통계와 균등 분포 가정에 의존하기 때문에 데이터 편향이 심하면 행 수를 크게 오추정합니다. 저자는 테이블·컬럼 통계·기본 계획을 조회하고 SQL 힌트로 컴파일되는 `PlanAction`을 제안하는 6개 도구로 `qo-agent` 하네스를 구축해 CEB(13,646개 쿼리)로 학습하고, 조인 그래프 중복이 없음을 검증한 뒤 JOB(IMDb 113개 쿼리)에서 평가했습니다.

병렬 실행되는 PostgreSQL 컨테이너 4대의 측정 노이즈를 줄이기 위해 `shared_buffers`를 128 MB에서 2 GB로 늘려 데이터를 캐시에 상주시켰더니, 동등 계획 오판율이 4배 감소(5.0%–5.4%에서 1.2%–1.8%로)하고 JOB 총 실행 시간도 95초에서 60초로 줄었습니다. 기본 4B 모델은 113개 중 99개 쿼리에서 유효한 계획을 내지 못했기에, GPT-6 Astra 궤적 400개로부터 2,120만 파라미터 LoRA로 오프폴리시 증류를 수행해 하네스 사용법을 익히고 1.16x 속도 향상을 얻었습니다. 이어 기본 계획과 동등한 결과에 잘못 보상하지 않는 앵커드 GRPO 변형을 도입하고, Lambda의 2x H100과 집의 PostgreSQL 컨테이너 4대를 Tailscale로 연결해 워커 임대 방식으로 20개 롤아웃을 동시 실행했습니다. 약 1,200달러를 들인 1,200스텝 업데이트 후 3회 롤아웃 중 최선책을 선택하자 1.81x 속도 향상과 총 지연 시간 44.7% 단축(68승 0패)을 달성했습니다.

## [Lisp to Go transpiler in 500 lines of code](https://blog.bilus.dev/posts/lisp-to-go-transpiler/)

Phoenix LiveView를 Go로 포팅하는 과정에서 bilus.dev 저자는 `jennifer`와 `dave/dst` 같은 여러 Go 코드 생성 도구를 시험한 끝에 `qudy`라는 독자 라이브러리를 분리했습니다. `qudy`는 백틱으로 시작하는 주석(`//\``) 안에 Go 코드 템플릿을 직접 작성할 수 있게 하며, 변수 삽입 `~name`, 표현식 `~{expression}`, 줄바꿈을 생략하는 끝 백슬래시를 지원하면서도 주변 반복문과 조건문은 읽기 쉬운 일반 Go 코드로 유지합니다. 저자는 이 라이브러리를 시험하고자 500줄 미만의 코드로 Clojure풍 Lisp 방언을 Go로 변환하는 트랜스파일러를 만들어 Go의 타입 검사기와 라이브러리 생태계를 그대로 활용했습니다.

코드 생성은 두 단계로 작동합니다. 먼저 `qudy`가 컴파일러 템플릿을 처리해 Go 프로그램을 생성하고, 그 프로그램이 Lisp을 파싱해 대상 Go 코드를 출력합니다. 파싱 단계에서는 표준 패키지 `text/scanner`로 토큰을 분리한 뒤 의미 부여 없이 단일 요소(`atom`)와 중첩 컬렉션(`kids`)으로 이루어진 `form` 트리를 재귀적으로 구성합니다. 코드 생성 단계에서는 각 리스트의 첫 요소를 확인해 산술 연산이면 명시적 `int64` 캐스팅이 포함된 괄호 표현식을 출력하고, `defn`이면 Clojure 스타일 타입 힌트(`^int64`)를 읽어 완전한 Go 함수를 생성하며 마지막 표현식에 자동으로 `return`을 붙입니다. `examples/lispg`의 전체 버전은 지역 바인딩, 조건문, 클로저, 동종 리스트를 지원해 재귀형 `map`, `reduce`, `filter` 구현, 디렉터리 트리 출력, `net/http` 기반 소형 HTTP 서버 실행까지 해냅니다.

## [Four ways to pay an order in Go](https://viviersoft.com/blog/ddd-go-2-four-ways-to-pay-an-order/)

Go 도메인 주도 설계(DDD) 연재의 후속편에서 Valentin Vivier는 주문 결제 기능을 네 단계로 리팩터링하며 비즈니스 로직을 데이터베이스에서 점진적으로 분리합니다. 버전 0은 익숙한 방식으로, PostgreSQL 트랜잭션을 열고 `SELECT ... FOR UPDATE`로 행을 잠근 뒤 4개의 `if` 조건(취소됨, 이미 결제됨, 금액 불일치)을 검사하고 `UPDATE`를 실행합니다. 이해하기 쉽지만 업무 규칙이 DB 연결에 묶여 테스트마다 PostgreSQL이나 `*sql.DB` 모킹이 필요하고 주문 생명주기도 핸들러 곳곳에 흩어집니다. 버전 1은 고전적 DDD에 따라 `Order` 애그리거트에 `Pay`, `raise`, `apply`, `changes`를 모아 DB 없는 테스트를 가능하게 하지만, 필드 직접 수정으로 `raise`를 우회할 위험, 결정과 상태 변경의 결합, 도메인 내부의 `time.Now()` 호출, 인프라 상태 `changes`의 혼재라는 네 가지 약점이 남습니다.

버전 2에서는 객체를 DB나 시계에 전혀 닿지 않는 순수 함수 두 개로 나눕니다. `decide(OrderState, OrderCommand) ([]OrderEvent, error)`가 상태와 외부에서 `Now`를 전달받은 명령을 받아 새 이벤트나 오류를 반환하고, `evolve(OrderState, OrderEvent) OrderState`가 값 전달 의미론으로 상태를 갱신합니다. 버전 3은 이를 제네릭 `Decider[C, S, E]`와 공통 `Handle` 함수로 일반화해 Jérémie Chassaing의 Decider 패턴을 구현합니다. 이 방식은 모킹 없는 `given/when/then` 테이블 테스트, 닫힌 합 타입(`//sumtype:decl`)을 통한 분기 완전성 검사, 버전 충돌 시 안전한 재시도를 지원하며 이벤트 소싱과 CRUD 모두에 쓸 수 있습니다(단 단순 데이터에는 남용하지 말아야 합니다).

## [happytoolin/unolog: unolog emits one structured, canonical event per request for Go services. Formerly happycontext.](https://github.com/happytoolin/unolog)

`unolog`(구 `happycontext`)는 맥락이 부족한 로그를 여러 줄 흩뿌리는 대신 HTTP 요청이나 백그라운드 작업당 구조화된 정규 이벤트 하나만 출력하는 Go 서비스용 로깅 라이브러리입니다. Go 1.25 이상(`gin`, `echo`, `fiberv3`는 Go 1.26)을 요구하며, 시작 시 설정을 불변 `*unolog.Runtime`으로 컴파일하고 `net/http`, `gin`, `echo`, `fiber` v2/v3 및 `worker`와 기본 통합됩니다. 요청 처리 중에는 `unolog.Add`나 메모리 할당 없는 타입 지정 `unolog.AddFields`로 컨텍스트를 부착하며, 데이터는 쓰기 전 로그(WAL) 버퍼에 모였다가 요청 종료 시 단일 레코드로 출력됩니다.

`slog`, `zap`, `zerolog` 어댑터와 함께 외부 의존성이 없는 JSON 싱크 두 가지(동기식 `JSONSink`, 백그라운드 goroutine에서 기록하는 비동기식 `AsyncJSONSink`)를 제공합니다. 유연한 샘플링(`ChainSampler`)은 오류와 패닉을 항상 보존하며, 필드 수 상한(`MaxFields` 256), 문자열 길이 제한(`MaxValueBytes` 32 KiB), 패닉 격리 덕분에 로깅이 애플리케이션을 중단시키지 않습니다. 실제 결제 라우트 벤치마크(성공 95%, 오류 5%, Apple M4·Go 1.27 환경에서 15개 라우터·로거 조합)에서 `unolog`는 직접 로깅 대비 요청 처리가 32% 빠르고, 요청당 OS 쓰기 횟수를 5.95회에서 1.00회로 줄였으며, 로그 바이트를 50% 절감했습니다(힙 메모리 39%, 할당 32% 증가). 샘플링으로 제외된 빈 생명주기는 204 ns와 2회 할당만 소모합니다.

## [Why Do LLMs Lie?](https://blog.bytebytego.com/p/why-do-llms-lie)

ByteByteGo는 실제로는 14일 이내 환불·처리 기간 미보장 정책임에도 AI 어시스턴트가 30일 환불과 영업일 5일 내 처리를 자신 있게 약속하는 사례를 통해 LLM이 거짓 정보(환각)를 만들어내는 이유를 설명합니다. 이는 의도적 거짓말이 아니라 다음 토큰 확률 예측의 결과로, 유창한 문장과 단호한 어조가 사실을 증명하지는 못합니다. 오류는 서로 겹치는 세 범주로 나뉩니다. 현실과 배치되는 사실 환각, 제공된 문서와 모순되는 충실성 환각, 그리고 없는 조항·확인 번호·인용을 지어내는 날조입니다. 또한 학습 평가 방식이 불확실성 인정을 보상하지 않아 추측을 부추기며, 보정되지 않은 자체 확신도 수치 역시 믿기 어렵습니다.

LLM 애플리케이션의 신뢰성을 높이려면 다층 방어가 필요합니다. 먼저 RAG로 최신이고 범위가 명확하며 관련 조건이 끊기지 않은 정책 문서를 제공하고, 도구 호출(API)로 실제 고객 데이터를 조회해 시스템이 성공을 보고한 뒤에만 완료를 확인합니다. 또한 알고 있는 정보와 부족한 정보를 구분해 알릴 수 있도록 “검토 필요” 같은 증거 부족 상태를 정식으로 설계해야 합니다. 마지막으로 사고 연쇄(chain-of-thought)나 낮은 `temperature`를 정확성 보증으로 삼지 말고, 각 주장과 인용을 독립적으로 검증하는 단계를 추가하며 명확한 규칙은 일반 코드에 맡겨야 합니다.

## [Commit Description as a Thinking Tool](https://yedhu.me/posts/commit-description-as-a-thinking-tool/)

Yedhu Krishnan은 AI 에이전트와 함께 코딩하는 시대에 사고 도구로서 커밋 설명을 직접 쓰는 습관을 공유합니다. 과거 저자는 큰 변경마다 5~10분을 들여 설명을 쓰고 다시 읽으며 맥락을 한곳에 모으고, “무엇을” 했는지뿐 아니라 가장 중요한 “왜”를 설명했습니다. 때때로 1인칭(“… 때문에 이렇게 했다”, “… 할 때까지 임시로 이렇게 둔다”)으로 적으면 동료와 미래의 자신이 이유를 이해하기 쉬울 뿐 아니라, 요약을 위해 코드를 다시 읽는 과정 자체가 설계 결정을 재검토하고 더 나은 해법을 찾게 해 주었습니다.

AI 에이전트를 쓰면서 코드와 커밋 설명 모두 AI가 생성하는 일이 늘었지만, 저자는 AI가 쓴 설명이 위험하다고 봅니다. 실제 맥락은 채팅 도구, 프로젝트 관리 도구, 오프라인 논의에 흩어져 있어 진짜 이유를 모르는 AI가 그럴듯하지만 완전히 틀린 설명을 지어내기 때문입니다. 충분한 맥락을 제공해 AI가 매끄럽게 작성하더라도 코드가 실제로 의도와 맞는지 검증할 수 있는 것은 사람뿐입니다. 그래서 저자는 커밋 메시지와 설명을 직접 작성합니다. “왜”를 스스로 설명하지 못한다면 이해하지 못한 코드를 배포하는 셈이며, 직접 적는 과정에서 AI가 추론할 수 없는 임시 해결책의 종료 조건도 분명히 남길 수 있습니다.

## [Code you didn't write](https://jaredpalmer.com/blog/code-you-didnt-write)

Devin을 만든 Cognition의 엔지니어링 부사장 Jared Palmer는 개발자가 직접 코드를 타이핑하지 않는 시대의 엔지니어링 ‘안목’을 다룹니다. 손으로 코드를 쓸 때는 이름 짓기, 긴 함수 나누기, 중복 분기 합치기 같은 판단이 타이핑 속도에 맞춰 자연스럽게 이루어졌습니다. 그 느림이 의도치 않게 나쁜 결정의 피해를 제한했지만, AI 코딩 도구는 그 느림을 없애고 읽는 속도보다 빠르게 수백 줄의 그럴듯한 코드를 만들어 냅니다.

많은 사람이 이제 안목은 리뷰 단계의 필터가 된다고 보지만, 이 관점은 가장 중요한 지점을 놓칩니다. 남이 쓴 코드를 평가하는 일은 직접 쓰는 것보다 어렵고—특히 겉보기에 ‘괜찮아 보이는’ 코드일수록 더 그렇습니다—리뷰 시점에는 무엇을 만들지, 구조를 어떻게 나눌지, 무엇을 뺄지 같은 핵심 결정이 이미 끝난 뒤입니다. 같은 데이터를 세 곳에서 가져오는 것이 진짜 문제인데 캐시 계층을 요청하면, AI는 불필요한 호출 두 개를 지우는 대신 잘못된 해법을 위한 훌륭한 캐시를 작성합니다. AI 모델은 문법이나 네이밍 같은 국소적 안목은 쉽게 배우지만, 본질적 복잡성과 우발적 복잡성 구분이나 내년에 바뀔 부분 같은 문제 고유의 안목은 익히기 어렵습니다. 따라서 AI를 가장 잘 활용하는 길은 프롬프트를 다듬기보다 문제 자체를 깊이 고민하는 시간을 늘리는 것입니다.

## [Ultra Ethernet 1.1 extends the specification to scale-up networks and adds programmable congestion control](https://www.networkworld.com/article/4235340/ultra-ethernet-1-1-extends-the-specification-to-scale-up-networks-and-adds-programmable-congestion-control.html)

AI와 고성능 컴퓨팅(HPC) 인프라를 위해 2023년 출범한 Ultra Ethernet Consortium(UEC)이 2025년 6월 1.0 버전에 이어 10월 12일 UEC 1.1 명세를 발표했습니다. 이번 버전의 핵심은 단일 서버 노드 내 가속기들을 잇는 스케일업 네트워크로의 확장입니다. 고속 소형 패킷 트래픽에서는 일반 IPv4/UDP 이더넷 프레임의 66바이트 오버헤드가 큰 부담이 됩니다. UEC 1.1은 무손실 패브릭(PFC 또는 CBFC)에서 요청에 응답 확인을 함께 싣는 Unified Local 프로파일, 20바이트 IPv4 헤더를 12바이트 MAC 프레임 내 주소 지정으로 대체하는 Unified Forwarding Header(UFH), 프레임 간격을 평균 84바이트에서 고정 80바이트로 줄이는 유휴 축소를 추가했으며 Open Compute Project와 협력해 ESUN 명세에도 반영합니다.

혼잡 제어에서는 1비트 ECN과 NIC 고정 알고리즘의 한계를 넘는 두 가지 메커니즘을 도입했습니다. Congestion Signaling(CSIG)은 4바이트 또는 8바이트 태그에 스위치가 최대 대기 지연이나 최소 가용 대역폭을 기록해 송신 측으로 되돌려 보내며, Programmable Congestion Management(PCM)는 NSCC와 RCCC 외에 프로그래밍 가능한 알고리즘을 적재할 수 있게 합니다. 또한 In-Network Collectives(INC)는 allreduce 같은 집계 연산을 스위치로 옮겨 대역폭을 절반으로 줄입니다(1 GB 결과를 위해 노드당 2 GB 대신 1 GB 전송). 명세에는 RDMA verbs 매핑, 관리 평면(Redfish, YANG), 자체 적합성 선언 절차도 포함되어 기존 하드웨어도 소프트웨어 및 펌웨어 업데이트로 빠르게 지원할 수 있습니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
