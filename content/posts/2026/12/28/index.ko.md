---
title: "Newsletter #167"
date: 2026-12-28
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Java", "Rust", "Distributed Systems"]
categories: ["Newsletter"]
---

*Newsletter #167을 즐겨 주세요.*

## [hindsightai/hindsight: Hindsight: Agent Memory That Learns](https://github.com/vectorize-io/hindsight)

Hindsight(Vectorize가 개발했으며 현재는 Hindsight AI로 사명 변경, MIT 라이선스)는 AI 에이전트가 단순히 대화 이력을 기억하는 데 그치지 않고 시간이 지남에 따라 학습할 수 있도록 돕는 오픈소스 메모리 시스템입니다. 기존 RAG와 지식 그래프의 한계를 극복하고 LongMemEval 벤치마크에서 선두를 기록했으며, 그 결과는 버지니아 공과대학교 Sanghani 센터와 워싱턴 포스트에 의해 독립적으로 재현되었습니다. Hindsight는 인간의 기억을 모방한 네 개 계층으로 데이터를 구성합니다. 즉, 세계 사실, 에이전트의 경험, 근거 인용과 함께 통합되어 새 데이터가 들어오면 덮어쓰지 않고 점진적으로 정교화되는 관찰, 그리고 데이터베이스에 미리 답변을 저장해 LLM 호출 없이 바로 읽을 수 있는 멘탈 모델과 자동 갱신 Markdown 문서인 Pages입니다.

시스템은 bank라 불리는 격리된 저장소 안에서 세 가지 핵심 연산을 중심으로 동작합니다. `retain`은 LLM으로 엔티티, 관계, 시점 정보를 추출하고, `recall`은 네 가지 검색 전략(벡터 의미 검색, BM25, 엔티티/시간/인과 그래프, 시간 필터링)을 병렬 실행한 뒤 Reciprocal Rank Fusion으로 병합하고 크로스 인코더로 재정렬하며, `reflect`는 회의성, 문자 그대로의 해석 성향, 공감성 같은 성향 특성에 따라 심층 분석을 수행합니다. LLM 호출 비용을 줄이기 위해 소형 특화 모델 세 종(`hs-decide-1-flash` 0.8B, `hs-rerank-1` 114M, `hs-embed-1` 112M)도 제공합니다. 25개 이상의 LLM 제공자와 60개 이상의 연동(내장 MCP 서버 포함)을 지원하며, PostgreSQL + pgvector 또는 Oracle AI Database 23ai에서 구동되고 기본 다국어 보존과 45개 시크릿 및 민감 데이터 패턴을 검사하는 Memory Defense를 갖추고 있습니다.

## [dream-num/univer: Build your own AI office with Univer Office SDK. Bring editing, calculation, collaboration, and file processing into your product for people and AI agents. Built on an extensible open-source core.](https://github.com/dream-num/univer)

Univer Office SDK는 사람과 AI 에이전트 모두를 위해 애플리케이션 안에 오피스 편집, 계산, 협업, 파일 처리 기능을 내장할 수 있게 해 주는 툴킷입니다. 생태계는 스프레드시트, 문서, 프레젠테이션, 관계형 테이블, 캔버스, PDF를 포괄하며 세 부분으로 나뉩니다. 핵심 기반인 Web SDK, 실시간 협업(연산 변환 OT 기반)·버전 이력·OOXML(XLSX, DOCX, PPTX) 입출력을 제공하는 Server SDK, 그리고 시각적 검사와 Worktree 초안 검토를 통해 에이전트를 연결하는 AI SDK입니다. 이 오픈소스 저장소는 Apache-2.0 라이선스로 Web SDK 코어를 공개하며, Sheets 편집 및 계산(수식, 필터링, 정렬, 데이터 검증, 조건부 서식, 댓글), Docs 편집기, Node.js 환경의 Headless 모드를 지원합니다.

아키텍처 측면에서 Univer는 비즈니스 로직 플러그인과 UI 플러그인을 명확히 분리합니다. 예를 들어 `sheets-filter`는 필터 규칙을 관리하고 `sheets-filter-ui`는 인터페이스와 단축키를 담당하며, `DependentOn` 선언과 인스턴스별 의존성 주입으로 연결됩니다. 명령 체계는 업무 흐름을 조율하는 Command, 스냅샷 데이터를 변경하는 Mutation, 임시 상태를 다루는 Operation으로 나뉘어 여러 기능이 함께 편집 작업을 조율하고 `IUndoRedoService`를 통해 통합 실행 취소/다시 실행을 기록할 수 있습니다. 애플리케이션과 AI 에이전트는 Facade API(`FWorkbook`, `FWorksheet`, `FRange`), 타입이 지정된 이벤트(`univerAPI.Event`), JSON 스냅샷(`workbook.save()`)을 통해 상호작용하므로 기존 저장소와 권한 인프라에 쉽게 통합할 수 있습니다.

## [How I manage my agents](https://arslan.io/2026/09/11/how-i-manage-my-agents/)

Fatih Arslan은 모든 작업 계획을 별도 Git 저장소의 Markdown 파일로 관리함으로써 공유 편의성과 변경 이력을 동시에 확보하는 AI 에이전트 운영 워크플로를 소개합니다. 디렉터리 구조는 `drafts/`, `next/`, `open/`, `done/`, `discarded/`와 목차 역할을 하는 `README.md`로 이루어지며 일련의 스킬로 운영됩니다. `/plan-init`으로 초기화하고, `/plan-add`로 아이디어나 알림을 주변 맥락과 함께 `drafts/`에 빠르게 기록하며, `/plan-write`는 추론 성능이 높은 모델로 원인을 조사하고 변경 사항과 검증 명령을 확정한 뒤 `next/`로 옮깁니다. 이어 `/plan-dispatch`가 계획을 `open/`으로 옮겨 Cloud Agent가 실행하고 Pull Request를 열게 하며, `/plan-sync`는 병합된 PR을 대조해 `done/`이나 `discarded/`로 정리하고 `/plan-status`로 진행 상황을 파악합니다.

Cursor 합류 후 저자는 Projects 기능의 장기 실행 조율 에이전트(coordinator)로 워크플로를 한 단계 끌어올렸습니다. coordinator는 코드를 직접 작성하지 않고 클라우드, 로컬 머신, Linux EC2 서버에서 실행되는 에이전트들을 지휘합니다. 전용 `Project Context`(`notes.md`, `docs/`, `internal/`)와 전역 `User Context`(`preferences.md`, `skills/`)를 활용하며, PR, Slack 채널, 6시간 주기 일정을 구독해 CI 완료나 리뷰 코멘트에 자동 대응합니다. `notes.md`의 모든 변경은 Git에 커밋되므로 약 460개 메시지 이후 오류 루프에 빠지는 등 문제가 생겨도 한 턴 만에 새 coordinator로 교체할 수 있습니다. 각 coordinator는 Hub를 통해 `docs/coordinator/inbox/`의 받은편지함 파일로 간접 소통하며, `/plan-retro`는 완료된 계획과 로그를 읽어 스킬 개선안을 제안함으로써 지속적 개선 피드백 루프를 완성합니다.

## [Your error budgets don’t know AI exists](https://leaddev.com/ai/your-error-budgets-dont-know-ai-exists)

LeadDev에 실린 Paul LaPosta의 글은 조직이 소프트웨어 개발에 AI를 깊이 도입할 때 나타나는 조용한 위험을 짚습니다. 엔지니어들이 자신이 운영하는 시스템을 더 이상 이해하지 못하더라도 기존의 신뢰성 대시보드는 여전히 초록불을 유지할 수 있다는 점입니다. 전형적인 시나리오에서는 중요한 변경이 장애를 일으켰지만 빠르게 롤백되어 서비스 수준 목표(SLO 99.9%, 에러 버짓 0.1% 즉 월 약 43분)를 침해하지 않습니다. 그러나 사후 회고 자리에서 팀은 승인 절차와 테스트 통과 기록만 제시할 뿐, 그 변경이 왜 장애를 유발했는지 설명하지 못합니다.

저자에 따르면 에러 버짓은 서비스 중단 비용을 측정할 뿐 팀의 이해도를 측정하지 않습니다. AI 이전에는 코드를 직접 작성하고 리뷰에서 토론하며 디버깅하는 과정이 시스템에 대한 멘탈 모델을 형성하게 만들었습니다. AI는 코드, 테스트, 문서를 생성하는 비용은 크게 낮췄지만 이를 이해하는 비용은 낮추지 못해 배포 속도는 빨라지는 반면 변경당 이해도는 얇아집니다. 경고 신호는 장애 이전에 반복적으로 다시 열리는 병합 요청, 긴 논쟁으로 번지는 롤백, 경영진으로 올라가는 기술 의사결정 형태로 드러납니다. 기계적인 이해도 점수를 만들기보다 핵심 엔지니어가 빠진 자리에서 운영 팀과 대화해 프롬프트 이력을 뒤지지 않고 최근 변경을 설명할 수 있는지 확인하고, 프로덕션에서 에러 버짓이 소진되기 전에 이해도가 부족할 때 배포를 미룰 권한을 부여해야 한다고 강조합니다.

## [The Performance Cost of RwLock in Our Read-Heavy Workload](https://pranitha.dev/posts/rwlock-vs-lockfree/)

이 글은 읽기 비중이 매우 높은 Rust 서비스에서 읽기-쓰기 락(`RwLock`)과 락프리(lock-free) 자료구조 중 하나를 선택했던 실제 사례를 분석합니다. 데이터 모델은 해시맵 `Store`와 지속적으로 갱신되는 `Metrics` 필드를 지닌 `Data` 참조 16,384개를 담은 `Block`으로 구성됩니다. Apple Silicon 기반 MacBook Air 벤치마크에서 50개의 동시 Tokio 태스크가 `Block` 전체를 계속 순회하는 동안 단일 쓰기 스레드가 초당 500회 데이터를 갱신했습니다. 각 `Metrics`를 `parking_lot::RwLock`으로 감쌌을 때는 초당 15.93k 읽기에 그쳤고, p50 지연은 441.42 µs, p99 지연은 1.81 ms였습니다.

이를 `crossbeam_epoch::Atomic` 원자적 포인터와 에포크 기반 지연 메모리 회수(`defer_destroy`)로 전환하자 읽기 처리량이 초당 229.07k로 급증했고, p50 지연은 22.44 µs, p99는 241.97 µs로 줄었습니다. 주목할 점은 쓰기 스레드를 완전히 꺼도 `RwLock` 성능이 초당 16.01k 읽기로 거의 달라지지 않았다는 것입니다. 병목은 읽기-쓰기 경합이 아니라 `parking_lot`이 한 번 순회할 때마다 활성 리더 수를 증감하기 위해 16,384번의 원자적 비교-교환과 원자적 뺄셈(초당 약 5억 2,400만 회 원자 연산)을 수행하는 데 있었습니다. 반면 Crossbeam은 `Block` 전체에 `pin()`을 한 번만 호출하고 각 항목에서는 원자적 포인터 로드만 수행합니다. 저자는 항목당 오버헤드가 남는 `ArcSwap`이나 약 4 GB 운영 데이터를 복제해야 하는 `left-right`를 택하지 않은 이유도 설명하며, 초당 1~2회만 삽입이 일어나는 `Block` 자체는 `Vec` 전체를 단순한 `RwLock`으로 감싸도 초당 204.40k 읽기를 달성했다고 덧붙입니다.

## [More, Better, Faster: How we automate Metabase releases](https://www.metabase.com/blog/how-we-automate-metabase-releases)

Ryan Laurie는 2022년의 번거로운 수동 릴리스 체크리스트를 매일 완전 자동으로 동작하는 지속적 배포 체계로 바꾼 Metabase 팀의 여정을 들려줍니다. 초창기에는 릴리스 담당자가 긴 체크리스트를 따라 로컬 머신에서 바이너리를 빌드하고 수동 클릭 테스트를 거친 뒤 스크립트로 컨테이너를 만들어 Docker Hub와 웹사이트에 업로드해야 했습니다. 손이 많이 가고 오류도 잦아—개발자가 Wi-Fi 공유기에서 너무 멀어져 업로드에 실패한 적도 있을 정도—당시 Metabase는 마이너 버전을 격주로, 메이저 버전을 3~4개월마다 릴리스했습니다.

팀은 먼저 흩어져 있던 Bash와 Clojure 스크립트를 테스트 가능한 TypeScript 함수로 재작성해 GitHub Actions로 옮기고 Build, Test, Publish 세 워크플로로 나누었습니다. 테스트 없는 빌드는 필요 없다는 깨달음 끝에 앞선 두 단계를 합쳤고, 전체 자동화 테스트를 이미 통과한 최신 바이너리에 그대로 버전 태그를 붙여 재사용함으로써 약 30분짜리 중복 빌드를 없앴습니다. 덕분에 릴리스 시간이 줄고 신뢰도가 높아져 여러 메이저 브랜치를 매주 배포할 수 있게 되었습니다. 2024년 8월부터는 평일 매일 패치 릴리스로 전환했고, 마침내 최근 두 메이저 버전을 대상으로 매일 오후 실행되는 cron 자동 배포(및 주간 마이너 릴리스 cron)를 완성했습니다. Metabase Cloud나 셀프 호스팅 고객을 위한 긴급 릴리스에는 클릭 세 번으로 끝나는 Windows 95 스타일의 내부 UI도 마련했습니다.

## [Faster Post-Quantum Cryptography with JDK Intrinsics](https://inside.java/2026/09/30/faster-post-quantum-cryptography-with-jdk-intrinsics/)

Mark Powers는 JDK가 HotSpot JVM의 인트린식(intrinsic) 메커니즘을 통해 양자 내성 암호 알고리즘—ML-KEM(FIPS 203, JEP 496), ML-DSA(FIPS 204, JEP 497), 해시 기반 서명 HSS/LMS(RFC 8554)—을 가속하는 방식을 설명합니다. 모든 알고리즘은 이식성과 안정적인 폴백을 위해 Java 구현을 유지하지만, 비용이 크고 자주 호출되는 `@IntrinsicCandidate` 주석 메서드에 대해서는 HotSpot이 CPU별 최적화 기계어로 대체해 벡터 명령어, SHA-256 및 SHA-3 하드웨어 가속, 효율적인 모듈러 연산을 활용합니다.

ML-KEM의 키 생성, 캡슐화, 역캡슐화 핫패스는 256개 계수를 가진 다항식에 대한 매우 규칙적인 연산에 집중되어 있습니다. 다수의 독립적인 버터플라이 연산으로 이루어진 정/역 수론 변환(NTT), NTT 영역의 다항식 곱셈과 덧셈, Barrett 축소, 비트 패킹/언패킹 같은 균일한 반복 구조 덕분에 현대 CPU가 병렬 명령어를 효과적으로 활용할 수 있습니다. ML-DSA 역시 격자 기반 암호로 유사한 다항식 연산을 공유하지만 법이 다르고(ML-KEM은 3329, ML-DSA는 8380417) 계수 표현 방식도 다르며 `implDilithiumDecomposePoly` 같은 고유 연산이 있어 별도 인트린식이 필요합니다. HSS/LMS는 서명 검증 시간 대부분을 SHA-256이 차지하므로 SHA-256 인트린식이 직접적인 효과를 냅니다. JDK 28 벤치마크(Linux ARM64 Ampere Altra 및 Linux x64 Ice Lake-SP 서버)에서는 순수 Java 대비 처리량이 크게 뛰었으며, 218% 속도 향상은 3.18배 빨라졌음을 뜻합니다.

## [A fully programmable secure web gateway](https://blog.cloudflare.com/programmable-gateway-dlp/)

Cloudflare는 엣지 컴퓨팅 플랫폼 Cloudflare Workers를 Cloudflare Gateway와 데이터 유출 방지(DLP)에 통합해, 보안 팀이 허용이나 차단 같은 고정 동작에 묶이지 않고 정책 평가 경로에서 직접 사용자 정의 코드를 실행할 수 있게 되었다고 발표했습니다. Gateway와 Workers가 전 세계 330곳 이상의 데이터센터에서 동일한 서버 위에 함께 구동되므로 Worker 호출은 추가 네트워크 홉 없는 로컬 호출로 처리되며, NGINX 같은 프록시 클러스터를 직접 운영할지 벤더 제약을 감수할지 고민하던 기존 트레이드오프를 해소합니다.

이번 통합은 모든 Zero Trust 요금제에 두 가지 확장 지점을 제공합니다. 첫째, *Forward* 액션(공개 베타)은 규칙에 일치하는 HTTP 트래픽을 인라인 미들웨어 역할을 하는 Worker로 전달해 요청·응답 헤더와 본문을 수정하거나 Slack·PagerDuty 실시간 알림 전송, R2 파일 저장 등을 비동기로 수행할 수 있습니다. 둘째, *Custom Functions*(연내 출시 예정)는 HTTP 및 레이어 4 네트워크 규칙 평가 중 Worker를 호출해 타입이 지정된 값(문자열, 숫자, 불리언)을 반환받아 조건 셀렉터로 활용하며—예컨대 JWT에서 사용자 역할을 추출하거나 내부 위험 점수를 계산—오류 시 사용할 기본 폴백 값을 필수 지정합니다. 이를 통해 접근 사유 확인 페이지(KV에 세션, D1 또는 Hyperdrive 경유 내부 DB에 감사 로그 저장)나 동적 HTTP 헤더 주입을 손쉽게 구현할 수 있습니다. 이와 함께 DLP에서도 Worker 기반 사용자 정의 검증이 출시되어 GitHub 토큰 같은 패턴이 탐지되면 API로 유효 키 여부를 확인한 뒤 차단함으로써 민감 데이터 유출 없이 오탐을 줄입니다.

## [Apple’s 'Minions' tech turns idle Macs into an AI data center](https://www.computerworld.com/article/4235901/apples-minions-tech-turns-idle-macs-into-an-ai-data-center.html)

Computerworld의 이 기사는 Apple 머신러닝 팀이 새 논문으로 공개한 내부 분산 기술 ‘Minions’를 소개합니다. 기업 내 유휴 상태인 Apple Silicon Mac의 GPU를 묶어 대규모 AI 추론을 처리하는 ‘가상 GPU 클라우드’로 만드는 기술입니다. 중앙 GPU 클러스터가 포화 상태일 때 특히 유용하며, 추가 하드웨어 비용 없이 기존 장비의 연산 능력을 끌어내는 동시에 민감한 기업 데이터를 사내 네트워크 안에 안전하게 유지할 수 있습니다.

Minions 아키텍처는 세 구성 요소로 이루어집니다. 작업을 쪼개 큐에 넣는 Minion Server, 유휴 Mac에 태스크를 배분하는 Executor, 그리고 실행 상태를 감시하다가 전원이 꺼지거나 절전 모드에 들어간 노드를 감지하면 하위 작업을 자동으로 큐에 되돌려 완료를 보장하는 Watchdog입니다. 현재는 Hugging Face 오픈소스 모델을 이용한 임베딩 생성과 참여 기기에서 로컬로 구동하는 Ollama 기반 LLM 추론(외부 API 호출 없음)의 두 가지 GPU 추론 작업을 지원하며, 향후 분산 모델 학습으로 확장할 계획입니다. Apple 내부에서 Minions는 10시간을 넘던 추론 대기 시간을 수분 수준으로 단축했습니다. 단기 프로젝트를 위해 Slack으로 유연하게 기기를 동원할 수 있고, 기밀성을 위해 전용 PostgreSQL 데이터베이스와 격리된 Executor 풀로 분리 배포하는 기능도 지원하지만, 아직 외부 공개 계획은 발표되지 않았습니다.

## [TinyLittleOffice, where the link is the document](https://www.theregister.com/software/2026/10/15/tinylittleoffice-where-the-link-is-the-document/5303328)

The Register 기사는 기본 워드프로세서, 프레젠테이션 도구, 스프레드시트, 캘린더, 드로잉 도구로 구성된 미니멀 오피스 제품군 TinyLittleOffice를 소개합니다. 문서 데이터를 서버에 저장하거나 첨부 파일로 보내는 대신 URL 링크 자체에 직접 인코딩해 담는 독특한 방식이 특징입니다. Aboard.com 공동 창업자인 Paul Ford와 Rich Ziade가 6년 전 만들었던 브라우저 스프레드시트 아이디어 TinySheet를 되살려 확장한 프로젝트로, 다양한 형식으로 내보내거나 유효기간이 있는 내장 URL 단축기를 쓸 수 있으며, 링크가 장기적으로 깨질 우려를 덜기 위해 서버 소스 코드를 GitHub에 공개했습니다.

Paul Ford는 채팅창에 붙여 넣으면 URL이 길어지고, 이미지나 동영상을 업로드할 수 없으며, Google Docs 같은 실시간 협업도 지원하지 않는다는 분명한 트레이드오프를 인정합니다. 하지만 바로 그것이 가볍고 일시적인 ‘일회용 소프트웨어’의 의도이며, 메신저로 빠르게 공유하거나 QR 코드 스티커로 붙여 쓸 문서를 손쉽게 만들면서 사용자를 추적하고 콘텐츠를 LLM에 수집하는 비대한 현대 플랫폼에 맞서는 시도라고 설명합니다. Ford는 도메인을 최소 5년간 유지하겠다고 약속했으며 필요할 경우 커뮤니티 자원봉사자에게 프로젝트를 넘길 뜻도 밝혔습니다.

---

-- *2026년 12월 30일에 Antigravity (Gemini 4 Neon)로 작성* --
