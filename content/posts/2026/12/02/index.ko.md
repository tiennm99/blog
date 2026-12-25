---
title: "Newsletter #141"
date: 2026-12-02
tags: ["AI-Assisted", "Go", "Distributed Systems", "AI Agents", "Security", "CI/CD", "LLM"]
categories: ["Newsletter"]
---

*Newsletter #141을 즐겨 주세요.*

## [Platform-independent SIMD in Go](https://go.dev/blog/simd-experiment)

Go 1.26과 1.27에는 SIMD(Single Instruction Multiple Data)를 위한 실험적 API가 추가되었습니다. SIMD는 하나의 명령어로 여러 데이터 요소를 동시에 처리하는 CPU 기능으로, 암호화, 데이터 처리, AI 연산을 크게 가속합니다. 이전에는 Go에서 SIMD를 활용하려면 어셈블리를 직접 작성해야 했기 때문에 많은 소프트웨어가 CPU 성능을 충분히 쓰지 못했습니다. amd64, arm64, wasm용 아키텍처 의존 패키지 `archsimd`에 이어 Go 1.27은 완전히 이식 가능한 `simd` 패키지(`GOEXPERIMENT=simd`로 활성화)를 도입했습니다. C++의 Highway에서 영감을 받아 한 번 작성하면 지원 하드웨어에서는 어셈블리에 근접한 성능을 내고, 미지원 플랫폼에서는 자동으로 에뮬레이션하도록 설계되었습니다.

크로스 플랫폼 SIMD의 가장 큰 과제는 아키텍처 간 깊은 차이입니다. 벡터 길이는 고정형(128~512비트)부터 실행 시점 가변형(arm64의 SVE, riscv64의 RVV)까지 다양하며, 마스크 방식과 지원 명령어도 제각각입니다. `simd` 패키지는 타입 시스템에서 고정 크기를 제거하고 `simd.Float32s`, `simd.Uint8s` 같은 복수형 타입을 사용해 이러한 차이를 감추며, 공통 연산 교집합과 효율적인 에뮬레이션을 제공합니다. `ReduceSum` 같은 일부 연산은 다음 릴리스에 추가될 예정입니다. CPU 고유 명령어가 꼭 필요할 때는 `ToArch()`와 `<Type>FromArch`로 `archsimd`와 상호 변환할 수 있으며, 컴파일러가 코드를 특수화해 타입 변환 비용을 제거합니다.

## [Worker Backpressure (Part 1)](https://www.canva.dev/blog/engineering/worker-backpressure-part-1-how-we-taught-our-queue-workers-to-slow-down/)

Canva에서는 이미지 처리, 이메일 발송, 디자인 내보내기 같은 무거운 작업이 비동기 큐로 전달되고 백그라운드 워커가 이를 계속 가져다 처리합니다. 이런 "탐욕적" 설계는 시스템이 정상일 때 지연 시간을 최소화하지만, 의존 서비스나 데이터베이스에 장애가 나면 재앙이 됩니다. 워커가 여전히 최대 속도로 메시지를 끌어와 이미 약해진 의존 대상에 부하를 더하고 자원을 낭비하며, 수천 건의 실패 메시지를 데드 레터 큐(DLQ)로 쏟아내 온콜 엔지니어가 수동으로 대응해야 하기 때문입니다. 고정 속도 제한, 서킷 브레이커, 메시지별 재시도 백오프 같은 기존 방식은 실시간 상태에 맞춘 유연한 조절이 부족했습니다.

Canva는 공통 큐 라이브러리에 **Worker Backpressure**를 내장해 이 문제를 해결했습니다. 이는 세 부분으로 이루어진 로컬 피드백 루프입니다. 각 메시지 처리 후 성공/실패 신호를 기록하고, 컨트롤러가 허용 오류율(기본 5%) 대비 `0.0`~`1.0` 사이의 백오프 계수를 유지하며, 폴링 전에 동시 처리 가능한 메시지 수를 제한하는 허가 메커니즘으로 동작합니다. 모든 계산은 외부 조정 서비스 없이 로컬에서 수행됩니다. 4시간 동안 이어진 클라우드 장애와 32.5시간의 할당량 과부하라는 두 차례의 실제 장애에서 워커는 자동으로 감속했다가 복구 후 다시 가속했고, DLQ 증가를 각각 1건과 22건(추정 약 16,000건 대신)으로 막아 온콜 호출 없이 넘어갔습니다.

## [How Notion handles concurrent editing with CRDTs](https://www.notion.com/blog/how-notion-handles-concurrent-editing-with-crdts)

2025년 이전 Notion 페이지는 독립된 블록으로 나뉘어 있었지만, 여러 사람이 같은 블록을 동시에 편집할 때는 "마지막 쓰기 우선(Last Write Wins)" 방식을 써서 이전 변경이 덮어쓰이는 문제가 있었습니다. 오프라인 모드 출시로 그 위험은 더욱 커졌습니다. 이에 Notion은 CRDT(Conflict-free Replicated Data Type) 기반으로 텍스트 편집 모델을 전면 재설계해 Replicated Growable Array(RGA) 트리 변형을 도입했습니다. 연속된 문자 묶음마다 세션 ID와 Lamport 시계를 합친 고유 ID를 부여하고, 삭제는 동시 편집의 기준점을 유지하기 위해 "툼스톤"으로 남기며, 굵게나 링크 같은 서식은 Peritext 알고리즘을 적용해 시작/끝 앵커로 이어서 입력할 때 서식이 확장되는지 구분합니다.

가장 까다로운 과제는 한 사용자가 문단 중간에서 Enter를 눌러 블록을 분할하는 순간 다른 사용자가 기존 블록 끝에 텍스트를 덧붙이는 상황이었습니다. 팀은 텍스트 슬라이스, 텍스트 슬라이스 트리, 텍스트 인스턴스 개념을 도입해 분할되어 새 블록으로 이동한 문자열도 추적할 수 있게 했습니다. 하지만 블록이 수십 번 분할되면 서버가 관련 블록을 전부 불러와야 하는 문제가 생깁니다. 이를 막기 위해 각 슬라이스에 이진 접두사 검색 라벨(`L`/`R`, 5배 더 압축된 인코딩)을 부여해 매핑 테이블에 저장함으로써 대상 블록만 정확히 조회하도록 했습니다. 이 시스템은 2025년 7월 프로덕션에 배포되어 분당 수백만 건의 CRDT 연산을 처리하며 오프라인 모드와 AI 협업의 기반이 되고 있습니다.

## [SAML: A fractal of bad design](https://blog.trailofbits.com/2026/09/21/saml-a-fractal-of-bad-design/)

Trail of Bits의 Matt Schwager는 지난 25년간 싱글 사인온(SSO) 산업을 열었던 인증 프로토콜 SAML을 은퇴시키고 OpenID Connect(OIDC)로 옮겨 가야 하는 이유를 분석합니다. SAML은 위원회가 네 가지 XML 프로토콜을 미리 한데 묶어 설계한 탓에, 실제 구현 대부분이 명세의 약 10%만 쓰면서도 나머지 90%가 안고 있는 보안 위험을 그대로 떠안고 있습니다. XML 자체에 XXE나 엔티티 확장 같은 고전적 취약점이 많은 데다, 많은 라이브러리가 복잡한 `libxmlsec`을 감싸 쓰면서 XML 서명 래핑(XSW) 공격이 10년 넘게 끊이지 않고 있습니다.

글은 SAML의 다섯 가지 근본 결함을 짚습니다. JSON보다 훨씬 복잡한 XML에 대한 의존, 최근 다수의 SSO 인증 우회 취약점을 낳은 XML 정규화(Canonicalization)의 파서 차이 문제, JWT처럼 분리하지 않고 서명 대상 데이터 안에 넣는 내포 서명(enveloped signature), 필요한 것만 만든다는 원칙에 어긋나는 과도한 설계, 그리고 HTTPS, 모바일, SPA, 제로 트러스트 아키텍처에 적응하지 못한 경직성입니다. 반면 OIDC는 PKCE나 DPoP 같은 작은 표준을 통해 점진적으로 진화했고, 신원 제공자와 서비스 간 직접 백채널 통신을 활용합니다. 저자는 신규 서비스라면 OIDC만 지원하고, 기존 시스템은 단계적 전환 계획을 세우라고 권고합니다.

## [Agentic coding is straining CI. Here’s how we scaled test impact analysis at Anthropic](https://claude.com/resources/articles/agentic-coding-is-straining-ci-heres-how-we-scaled-test-impact-analysis-at-anthropic)

Anthropic 엔지니어들이 이전보다 8배 많은 코드를 배포하고(80%는 Claude가 작성) 테스트 수도 10배 늘어나면서, 전체 CI 작업량은 6개월 만에 25배로 급증했습니다. 코드 작성과 PR 리뷰가 병목에서 벗어나자 곧바로 CI 인프라가 압박을 받았고, 특히 각 PR에 실행할 테스트만 선별하는 테스트 영향 분석(test impact analysis) 서비스가 한계에 부딪혔습니다. 이 서비스는 CI 결과를 기록하는 리스너와 그 이력을 읽는 셀렉터로 나뉘는데, 초기에는 메모리에 상태를 보관하는 단일 프로세스로 동작해 리스너가 20분만 지연되어도 수만 건의 결과가 반영되지 않아 회귀 오류나 불안정한 테스트가 광범위한 병목을 일으켰습니다.

운영 팀은 세 차례 임시 처방을 시도했습니다. CPU 코어 두 배 증설(70일 유지), 패키지별 상태 샤딩(29일 유지), 메모리 한계 도달 시 매일 재시작(하루도 못 버팀)이었습니다. 결국 3주에 걸쳐 전면 재설계에 나서 프로세스 밖의 인메모리 데이터 저장소를 이벤트 저널로 두었습니다. 리스너 워커는 무상태가 되어 수평 확장이 쉬워졌고, 소규모 컨슈머가 주기적으로 저널을 집계해 셀렉터가 빠르게 조회할 수 있게 했습니다. AI를 도입하는 팀이 얻을 교훈은 두 분기 안에 부하가 10~25배 늘어난다고 보고 일찍 설계하며, 상태를 가진 단일 프로세스를 피하고, 사람과 에이전트가 모두 빠르게 최적화할 수 있도록 계측을 철저히 갖추는 것입니다.

## [The Code Nobody Reads](https://addyo.substack.com/p/the-code-nobody-reads)

Addy Osmani는 2년 전 자신이 했던 조언("AI가 생성한 코드를 한 줄씩 꼼꼼히 읽어라")을 돌아보며, 코드 생산량이 몇 배로 늘어난 지금은 더 이상 현실적이지 않다고 말합니다. 그러나 한 줄씩 읽기를 멈춘다고 리뷰를 포기하는 것은 아닙니다. 모든 변경에는 여전히 배포를 결정하고 책임질 사람이 필요합니다. 위험은 코드 읽기를 없애고도 이를 대체할 검증 체계를 세우지 않는 조직에 있으며, 이해할 시간도 없이 변경을 승인했다가 장애 시 책임을 떠안는 "도덕적 완충 지대"로 엔지니어를 내몰게 됩니다.

저자에 따르면 새로운 방식으로 전환되는 속도는 읽지 않은 코드를 검증하는 비용과 프로덕션으로 새어 나간 장애를 되돌리는 비용에 달려 있습니다. AI 출력은 비결정적이므로 사람이 작성한 명세, 코드 생성 모델과 분리된 테스트 스위트, 점진적 배포, 빠른 롤백 같은 독립 검증으로 신뢰를 쌓아야 합니다. 효과적인 모델은 AI 에이전트가 1차 리뷰로 버그를 잡고, 사람은 파급력이 큰 민감 영역에 집중하면서 변경 내용과 안전한 이유를 설명할 수 있을 때만 승인하는 원칙을 지키는 것입니다. 관리자는 책임에 맞는 권한을 부여하고, 코드 줄 수가 아니라 배포 품질을 측정하며, 주니어 엔지니어 멘토링을 의도적으로 챙기고, 사람이 판단할 수 있는 크기로 변경을 유지해야 합니다.

## [S3 Is the Future, S3 Is the Past](https://btrblocks.com/blog/s3_is_the_future_and_the_past/)

Amazon S3와 유사한 오브젝트 스토리지는 Iceberg/Parquet 데이터 레이크, WarpStream 큐, Turbopuffer 벡터 스토리지에 이르기까지 현대 클라우드 데이터 아키텍처의 기본 토대가 되었습니다. 사실상 무한한 용량, 높은 내구성, 저렴한 비용 덕분에 컴퓨팅 계층을 거의 무상태로 유지할 수 있기 때문입니다. 하지만 글은 아이러니를 지적합니다. S3 중심 아키텍처가 업계 표준으로 굳어지는 바로 이 시점에, 20년 전 S3를 탄생시킨 하드웨어 전제가 낡아 버렸다는 것입니다. 본질적으로 S3는 HTTP API 뒤에 놓인 수백만 대의 기계식 하드디스크이며, 수십 밀리초의 지연 시간과 낮은 단일 스트림 대역폭을 안고 있습니다.

하드디스크의 물리적 한계 때문에 S3 위 모든 시스템은 무거운 "아키텍처 세금"을 치릅니다. 지연을 감추는 캐시 계층, 요청 비용을 줄이기 위한 소규모 쓰기 배칭, 임의 조회를 위한 DynamoDB나 FoundationDB 같은 별도 메타데이터 저장소, 제자리 수정이 안 되어 객체 전체를 다시 쓰는 구조가 필수입니다. 반면 SSD와 하드디스크의 가격 차이는 약 3배까지 좁혀졌고, SSD는 약 100마이크로초 지연과 수백만 IOPS를 제공하며 데이터센터 네트워크도 100Gbit를 넘었습니다. Amazon의 S3 Express One Zone은 단일 가용 영역에 묶여 있고 수 밀리초 지연과 높은 가격 때문에 표준 S3를 대체하지 못합니다. 저자는 이제 장벽이 기술이 아니라 클라우드 사업자의 상업적 관성이라며, 엔지니어링 커뮤니티가 직접 SSD 기반 분리형 스토리지 인프라를 구축해야 한다고 주장합니다.

## [Data is the application](https://ma.ttias.be/data-is-the-application/)

Mattias Geniar는 AI 에이전트와 코딩하며 얻은 중요한 깨달음을 공유합니다. 오늘날 애플리케이션의 거의 모든 부분에는 아주 저렴한 "실행 취소 버튼"이 있습니다. 어색한 레이아웃, 잘못된 번역, 불편한 흐름, 방향이 어긋난 기능도 몇 분 만에 고쳐 다시 배포할 수 있으며, 심지어 휴대폰으로도 가능합니다. Jeff Bezos의 분류대로라면 에이전트 코딩은 대부분의 개발 결정을 쉽게 되돌릴 수 있는 "양방향 문"으로 바꾸어 놓았습니다. 하지만 가장 큰 위험은 바로 그 속도에서 비롯됩니다. 양방향 문의 속도로 "일방통행 문"을 지나쳐 버리는 습관입니다.

데이터 계층이 바로 그 일방통행 문입니다. 테이블 구조 변경, 데이터 마이그레이션, 무엇을 어떤 형식으로 저장할지에 대한 결정은 새 배포 한 번으로 되돌릴 수 없습니다. 소프트 삭제, 마이그레이션의 `down()` 메서드, 어젯밤 백업은 코드나 과거 스냅샷을 복원할 뿐 이미 사라진 사용자 데이터를 되살리지 못합니다. Event Sourcing조차 일방통행 문을 이벤트 로그로 옮길 뿐이며 개인정보 삭제 요구를 더 복잡하게 만듭니다. UI, 서버, 인프라를 통째로 잃어도 AI로 빠르게 다시 만들 수 있지만, 사용자 데이터를 잃으면 앱은 빈 껍데기만 남습니다. 그래서 저자는 UI에서는 최고 속도로 반복하되 데이터를 다룰 때는 반드시 책상에 앉아 천천히 고민합니다.

## [Stop burning tokens on code review](https://swizec.com/blog/stop-burning-tokens-on-code-review)

분기당 2,900건에 가까운 PR을 처리하던 Swizec Teller의 팀은 곧 리뷰 과부하에 빠졌고 AI 도구에서 해답을 찾으려 했습니다. 주당 약 1,000달러에 Cursor의 BugBot을 켰지만, 사소한 엣지 케이스만 주로 지적하고 팀 고유의 아키텍처 규칙은 이해하지 못해 오히려 리뷰어가 봇의 댓글까지 검토해야 했습니다. 이어 팀이 직접 Claude 코드 리뷰 스킬을 만들어 GitHub Actions에서 자동 실행하자 상황은 더 나빠졌습니다. 장황한 노이즈가 쏟아졌고 하루 만에 1,000달러를 태워 긴급 중단해야 했습니다.

뜻밖의 해답은 오래된 기술인 **custom linter**였습니다. `DESIGN.md` 같은 기존 규칙 문서를 AI에게 넘겨 바로 린트 규칙으로 변환하자 팀 습관에 꼭 맞는 검사들이 빠르게 갖춰졌습니다. 하드코딩된 색상 금지, 구조화 로그 강제, 오류 무시 방지, 서비스 계층과 프레젠테이션 계층 간 의존 방향 검사, 명확한 테스트 이름 규칙, 나아가 Vale로 주석과 문서에서 AI 특유의 장황한 표현을 걸러내는 규칙까지 만들었습니다. 10~30분이 걸리고 피드백이 들쭉날쭉한 AI 봇과 달리, custom linter는 수십 초 만에 전체 검사를 마치고 에디터에서 즉시 경고하며 pre-commit 단계에서 위반 코드를 차단해 사람과 에이전트 모두 GitHub에 푸시하기 전에 고칠 수 있습니다.

## [Why your local LLM feels dumber than it is](https://forum.level1techs.com/t/why-your-local-llm-feels-dumber-than-it-is/253917)

오픈 웨이트 LLM을 로컬에 내려받아 실행했을 때 같은 가중치를 쓰는데도 연구소가 호스팅한 버전보다 유독 "멍청하게" 느껴진 경험이 많습니다. 저자는 공개 벤치마크에는 전혀 없는 실제 업무 워크플로 기반 약 100,000토큰의 긴 컨텍스트와 다수의 도구 호출(tool calling)을 사용해 Qwen3.6-27B를 엄밀히 측정하며, 다음 토큰 확률이 어긋나 모델이 잘못된 분기로 빠지는 토큰 뒤집힘(top-1 token flip)의 원인을 추적했습니다.

실험 결과 BF16 가중치, GPU, vLLM 소프트웨어가 동일해도 어텐션 백엔드만 Triton, FlashAttention 2, FlashInfer 사이에서 바꾸었을 뿐인데 결정론적인 수치 차이가 생겨 모델이 Cisco 라우터의 엉뚱한 인터페이스를 지정하고 연쇄적으로 잘못된 도구를 호출했습니다. 긴 컨텍스트에서는 KV 캐시 양자화의 피해가 더 커서 INT4는 실패 후 끝내 복구하지 못했습니다. 다섯 가지 가중치 양자화를 비교하면 INT8(W8A16)이 공식 FP8을 뛰어넘는 가장 높은 충실도를 유지한 반면, NVFP4와 AWQ INT4는 도구 호출 문법을 망가뜨렸고 특히 NVFP4는 88,000토큰 지점에서 토큰 뒤집힘 비율이 약 50%에 달했습니다. 텐서 병렬 설정(TP1, TP2, TP4)조차 NCCL 경로 차이로 출력을 갈라놓았습니다. 로컬 LLM 품질은 하드웨어, 커널, 양자화 전체 스택에 깊이 의존하므로 표면 지표만 믿지 말고 실제 긴 컨텍스트 작업으로 검증해야 합니다.

### Bonus

**이미지:**
![Top 9 Places to Use Jev](https://substackcdn.com/image/fetch/$s_!HL1C!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9845db07-115f-4cd6-aaaa-76b90bc9ec7d_1280x1546.jpeg)
![LLM, RAG, AI Agent & Agentic AI](https://substackcdn.com/image/fetch/$s_!u_CK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fab087dc9-2995-4014-a440-7106dab4fa8b_2484x3002.png)
![MCP vs Function calling](https://substackcdn.com/image/fetch/$s_!v7j_!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F56cc1c6a-9dfe-46c0-8cc3-7b5fd291b591_2484x3002.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
