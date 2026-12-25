---
title: "Newsletter #153"
date: 2026-12-21
tags: ["AI-Assisted", "AI Agents", "Security", "Rust", "Cloud", "Software Engineering", "Developer Tools"]
categories: ["Newsletter"]
---

*Newsletter #153을 즐겨 주세요.*

## [Google Search To Become Personal Knowledge Agent](https://www.seroundtable.com/google-search-personal-knowledge-agent-42644.html)

Google 검색 부문 책임자인 Liz Reid가 10월에 공유한 내부 문서에 따르면, Google은 2027년부터 Google Search를 능동적인 개인 지식 에이전트로 전환할 계획입니다. 단순한 정보 검색에 머무르지 않고 각 사용자의 관심사, 맥락, 즐겨 찾는 크리에이터, 구독 서비스를 깊이 이해하는 것이 새로운 비전의 목표입니다. 신뢰할 수 있는 지식 기반 위에서 시스템은 검색 보조 역할을 넘어 사용자를 대신해 직접 행동함으로써 일상의 다양한 필요에서 시간과 노력을 절감하고자 합니다.

내부 문서는 사용할수록 Google Search가 더욱 똑똑해진다는 점을 강조하며, 이 비전을 실현할 핵심 제품으로 Google 모바일 앱을 꼽고 특히 전 세계 젊은 층을 겨냥하고 있습니다. Google은 Business Insider에 공식 논평을 거부했지만, 이러한 방향은 AI Mode의 개인 지능 기능, Google Discover의 개인화 경험, Gemini 등 여러 이니셔티브와 유사한 점이 많습니다. 다만 기존 검색보다 광고 수익이 낮은 AI Mode의 수익화 문제로 인해 전환은 신중하게 진행되고 있으며, 본격적인 전환점은 2027년이 될 가능성이 높습니다.

## [Safari's built-in MCP server for AI coding agents](https://flaviocopes.com/safari-mcp/)

macOS 27의 Safari 27과 Safari Technology Preview 247부터 Apple은 `/usr/bin/safaridriver` 안에 Model Context Protocol (MCP) 서버를 기본 내장하여 별도의 Node 패키지 설치나 Chromium 다운로드 없이 사용할 수 있게 했습니다. Safari 개발자 설정에서 원격 자동화를 활성화하면 `safaridriver --mcp` 명령으로 Claude Code, OpenAI Codex, Grok Build 같은 코딩 에이전트를 바로 연결할 수 있습니다. 이 서버는 17개의 가벼운 도구를 제공하며, 개인 방문 기록, 쿠키, 자동 완성 데이터와 완전히 격리된 Safari 창을 열고 간결한 `textTree` 페이지 추출과 한 번의 호출로 여러 상호작용을 묶어 실행하는 기능을 지원합니다.

Safari MCP의 큰 장점은 macOS 네이티브 Touch ID 패스키를 지원해 AI 에이전트에 비밀번호를 노출하지 않고도 사용자가 직접 보안 대시보드에 인증할 수 있다는 점입니다. 하지만 Safari 27.2 실사용 테스트에서는 `list_network_requests`가 빈 결과를 반환하고, `evaluate_javascript`의 `$uid()` 매크로가 오류를 일으키며, `accounts.google.com`에서 먼저 로그인하지 않으면 Google Touch ID 로그인 연결이 끊어지는 문제가 확인되었습니다. macOS 전용에 가시 창으로 동작하고 실행 간 세션이 유지되지 않으므로 Safari 고유의 UI 버그 확인에는 유용하지만, 지속적인 자동화 테스트와 심층 성능 분석에는 여전히 Playwright나 Chrome DevTools MCP가 더 적합합니다.

## [Introducing Laravel Rust](https://laravel.com/blog/introducing-laravel-for-rust)

Laravel이 Laravel Rust의 첫 베타 버전을 공개하며 PHP에서의 단순 이식이 아닌 Laravel의 풀스택 철학을 Rust에 온전히 담아냈습니다. 이 프레임워크는 Axum과 Tokio 기반의 완전 비동기 구조로 구축되어 Laravel Cloud 내부 벤치마크에서 Laravel PHP보다 18배 빠른 성능을 내면서 CPU와 메모리 사용량을 크게 줄였습니다. Rust의 엄격한 타입 시스템 덕분에 라우팅, 입력 검증, 권한 검사, 데이터베이스 컬럼명, 비밀번호 보안이 배포 전 컴파일러 단계에서 검증되며, 모든 신규 프로젝트에는 AI 에이전트가 관용적인 코드를 작성하고 테스트하도록 돕는 스킬도 기본 포함됩니다.

기능 면에서도 Laravel Rust는 N+1 쿼리를 방지하는 데이터 모델, 바이너리에 직접 컴파일되는 마이그레이션, SQL 인젝션을 막아주는 `db::query!` 매크로 등 PHP 버전에 근접한 구성을 갖췄습니다. 또한 대기 중 리소스를 소모하지 않고 며칠에 걸친 작업을 처리하는 내구성 워크플로, 통합 큐, 이메일 발송, Rust 기반 Reverb 서버를 통한 WebSockets 실시간 이벤트 브로드캐스팅, React·Vue·Svelte용 Inertia.js 지원도 제공합니다. 여기에 자동 OpenTelemetry 트레이싱, 소셜 로그인, 피처 플래그, 인메모리 격리 테스트까지 더해 자체 서버나 Laravel Cloud로 손쉽게 배포할 수 있습니다.

## [The Zero-Trust Economy](https://niyikiza.com/posts/zero-trust-economy/)

이 글은 AI 에이전트가 지식 노동 비용을 거의 0에 가깝게 낮추면서 에이전트 경제를 가로막는 가장 큰 병목이 모델 성능이 아니라 외부 에이전트와 권한을 공유하는 문제로 옮겨갔다고 주장합니다. 오늘날 기업은 수개월 걸리는 공급업체 평가를 통해 신뢰를 일괄 구매한 뒤 광범위한 권한을 부여하기 때문에, 에이전트가 몇 분 만에 처리할 수 있는 작은 작업은 위험 부담이 커서 시도조차 되지 못합니다. 해법은 원본 리소스를 복제하는 대신 작업 자체를 공유하고, 개별 작업 범위에 정확히 맞춰 접근 권한을 좁히는 것입니다.

TLS, SAML, OAuth 2.0이 맹목적인 신뢰를 검증 가능한 증명으로 대체하며 SaaS 시대를 열었듯, 에이전트 경제는 "이 에이전트가 이 작업을 위해 지금 무엇을 할 수 있는가"라는 네 번째 질문에 답해야 합니다. 프롬프트 인젝션에 대한 완전한 해결책이 아직 없으므로 에이전트에 부여하는 모든 권한은 작업 도중 탈취될 수 있다는 전제로 설계해야 합니다. 효과적인 권한 위임 메커니즘에는 도구와 유효 기간의 엄격한 제한, 하위 에이전트 위임 시 권한 축소만 허용하는 구조, 소유자의 로컬 검증, 서명된 감사 로그라는 네 가지 특성이 필요합니다. 강력한 샌드박스와 결합하면 작업 단위 권한 부여를 통해 여러 주체가 기계 속도로 안전하게 협업할 수 있습니다.

## [AWS presents a new way to rein in rogue agents](https://www.theregister.com/ai-and-ml/2026/12/01/aws-presents-a-new-way-to-rein-in-rogue-agents/5313531)

re:Invent에서 Amazon은 기업이 AI 에이전트를 도입할 때 겪는 최대 고민인 고객 데이터 유출이나 잘못된 거래 없이 자율성을 유지하는 문제를 해결하기 위해 AWS Greenlight를 공개 프리뷰로 선보였습니다. 이 서비스는 정책 기반 제어와 수리 논리에 기반한 자동 추론 기술을 결합했으며, AWS는 이미 S3 Block Public Access와 IAM Access Analyzer에서 이 기술을 활용해 왔습니다. 조직이 자연어로 안전 규칙을 작성하면 시스템이 수학적 확실성을 갖춘 결정론적 제약으로 변환하고, AWS Context 지식 그래프와 에이전트의 이전 행동에서 추가 규칙도 스스로 추론합니다.

엄격한 집행을 위해 AWS Greenlight는 시간 논리를 사용하는 오픈소스 정책 언어 Dogwood를 통합해 기밀 데이터베이스를 읽은 뒤 인터넷 접근을 차단하는 식의 이벤트 순서 규칙을 정의할 수 있으며, Lean 언어를 병행해 안전성을 수학적으로 증명합니다. 전체 규칙 세트는 오픈소스 샌드박스 Strands Box 내부에서 에이전트 실행 하네스 바깥의 제어 게이트웨이에 배포되어 에이전트가 임의로 수정할 수 없습니다. 모든 도구 호출은 실행 전에 정책과 행동 이력에 대조해 검증되며, 시스템은 실제 운영 데이터를 바탕으로 규칙 개선안도 제안합니다. 현재 개발자는 Kiro, Claude Code, Codex에서 Greenlight를 사용할 수 있습니다.

## [The latest Microsoft outage won’t be the last – incident response must catch up](https://www.itpro.com/cyber-resilience/incident-response/the-latest-microsoft-outage-wont-be-the-last-incident-response-must-catch-up)

11월 중순 발생한 대규모 Microsoft 365 장애는 네트워크 용량 업그레이드 중 발생한 오류에서 비롯되어 은행, 학교, 의료 시스템에 큰 타격을 입혔으며 세계 경제에 약 70억 달러의 손실을 끼친 것으로 추정됩니다. 전문가들은 복잡한 클라우드 인프라와 더불어 기업이 이메일, 채팅, 파일, 보안 도구를 단일 공급업체에 모두 맡기는 집중 위험 때문에 이러한 장애가 더욱 잦아지고 규모도 커지고 있다고 경고합니다. 생산성 손실에 그치지 않고 장애 동안 조직이 신원 모니터링과 보안 대응 역량을 잃게 되면 공격자가 이를 악용할 틈이 생깁니다.

이번 사건이 드러낸 가장 큰 약점은 대부분의 대응 계획이 팀이 능동적으로 조사하고 침입자를 격리할 수 있는 사이버 공격에 초점을 맞춘 반면, 공급업체 장애에서는 기업이 수동적으로 기다릴 수밖에 없다는 점입니다. 많은 조직이 대응 계획과 비상 연락처를 SharePoint, Outlook, Teams에 저장해 두어 열어보지도 못한 채 팩스로 연락해야 했습니다. 전문가들은 핵심 의존성을 점검하고 독립된 대역 외 통신 채널을 마련하며, 대응 계획의 오프라인 사본, 예비 관리자 계정, 대체 이메일 솔루션을 준비한 뒤 시간 압박 속에서 정기적인 실전 훈련을 실시해 운영 공백을 메우라고 조언합니다.

## [Dell boosts AI Data Platform with Nvidia GPU acceleration](https://www.itpro.com/data-analytics/data-platforms/dell-boosts-ai-data-platform-with-nvidia-gpu-acceleration)

Nvidia GTC DC에서 Dell은 오픈소스 툴킷인 Nvidia cuDF를 통해 처리 워크로드를 CPU에서 Nvidia GPU 가속으로 전환하는 Dell AI Data Platform의 주요 업그레이드를 발표했습니다. Dell에 따르면 GPU에서 Apache Spark를 실행하면 AI용 정형 데이터 준비 속도가 4배 빨라지고 Apache Arrow는 5배 이상 빨라집니다. GPU가 필요 없는 작업에 리소스를 낭비하지 않고 비용을 최적화하기 위해 각 Spark 작업의 특성을 자동 분석해 GPU 또는 CPU 노드로 라우팅하는 Nvidia cuDF Router도 추가되어 수동 튜닝이나 유휴 GPU 확보가 필요 없습니다.

이와 함께 Dell Data Analytics Engine의 오픈소스 분산 SQL 쿼리 엔진 Trino 역시 cuDF 가속이 적용되어 분석가, 데이터 파이프라인, AI 에이전트가 데이터를 이동하거나 기존 Dell 인프라를 교체하지 않고도 대규모 데이터셋을 더 빠르게 조회할 수 있습니다. 자율 에이전트 시대의 거버넌스와 보안을 위해 Dell은 Nvidia OpenShell 참조 아키텍처와 Dell PowerScale 및 ObjectScale 스토리지를 결합해 두 계층의 제어를 분리했습니다. OpenShell은 자격 증명 없는 샌드박스 안에서 에이전트 실행 정책을 강제하고, PowerScale과 ObjectScale은 모든 파일 및 객체 접근 요청을 독립적으로 검증·인가·감사합니다.

## [Xbox announces raft of dev features including faster approvals, AI-ready workflows and easier distribution to playtesters and reviewers](https://www.gamesindustry.biz/xbox-announces-raft-of-dev-features-including-faster-approvals-ai-ready-workflows-and-easier-distribution-to-playtesters-and-reviewers)

Microsoft가 지나치게 복잡하다는 지적을 받아온 개발 및 퍼블리싱 절차를 간소화하기 위해 Xbox 게임 개발자용 대규모 업데이트를 발표했습니다. 기술 측면에서 Xbox는 더 적은 GPU 자원으로 선명한 화질을 제공하는 AMD FSR 4.1.2와 FSR 4.1.2 Lite 업스케일링 지원을 확대하고, 셰이더 컴파일을 4~5배 빠르게 하고 런타임 성능을 최대 16% 높여주는 `xdxc.exe`를 추가했습니다. 또한 개발자는 Advanced Shader Delivery를 통해 사전 컴파일된 셰이더를 PC 플레이어에게 직접 배포할 수 있으며, 매치메이킹·진행 상황 저장·라이브 서비스 관리 같은 크로스 플랫폼 기능을 제공하는 PlayFab Foundation Mode를 추가 비용 없이 사용할 수 있습니다.

퍼블리싱과 테스트 측면에서는 초기 콘셉트 승인 단계가 폐지되어 최대 14영업일을 단축할 수 있으며, 법적·안전·출시 인증 심사는 유지됩니다. ID@XBOX 참여 개발자는 이제 일반 판매용 Xbox 콘솔을 개발 키트로 전환하고 약 1분 만에 원격 기기를 설정할 수 있으며, AI 에이전트 친화적인 새 CLI로 Partner Center 설정 작업을 자동화할 수 있습니다. 아울러 Playtest 기능을 통해 미출시 빌드를 최대 10,000명에게 배포하고 12월 4일부터 일회용 리뷰 코드를 제공할 수 있으며, 크로스 플랫폼 중복 도전 과제 폐지와 신규 개발자 대상 단계별 Gamerscore 정책도 함께 도입됩니다.

## [I had my coding agents write formal proofs, and they actually found bugs](https://ryanmccue.ca/writing/coding-agents-formal-proofs/)

멀티 모델 코드 리뷰와 AI 에이전트의 앱 실행 테스트를 도입한 데 이어, 글쓴이는 코딩 에이전트에게 TLA+와 Lean 4로 정형 증명을 작성하게 하는 단계로 나아갔습니다. 원시 실행 트레이스를 읽기 쉬운 상태 다이어그램으로 변환하는 스킬을 결합해 격리된 클라우드 샌드박스에서 7개의 검증을 병렬 실행한 결과, 단위 테스트가 놓친 여러 실제 버그를 잡아냈습니다. 대표적으로 계정 병합 후 오래된 파일을 다시 업로드할 때 데이터가 중복 집계되는 버그, 백엔드 서비스 타임아웃 시 발생하는 동시 쓰기 경쟁, CLI 리프레시 토큰 동기화 경쟁, 그리고 데이터스토어 복제본 수와 쓰기 쿼럼에 관한 숨겨진 가정이 드러났습니다.

정형 증명이 첫날부터 분명한 가치를 보여주었지만, 글쓴이는 장기적인 세 가지 큰 과제를 지적합니다. 첫째, 일부 모델 검증이 몇 시간씩 걸리고 1억 6천만 상태를 넘어설 만큼 연산 비용이 커서 엄격한 범위 제한과 클라우드 인프라가 필요합니다. 둘째, 정형 모델은 실제 실행 코드가 아닌 별도 명세를 검증하므로 코드 주석처럼 쉽게 낡으며, 오래되었는데도 통과하는 증명은 수학적 확실성처럼 보여 오히려 더 위험합니다. 마지막으로 빈 검증 위험과 수천 줄의 파일이 저장소를 어지럽히는 문제 때문에 글쓴이는 동기화 커밋과 함께 `tests/formal/`로 옮기고 복잡한 상태 머신, 동시성, 인증, 금융 계산에 우선 적용할 것을 권합니다.

## [Your agent team is not an org chart](https://thebeach.dev/posts/agent-human-team-topology-roles/)

많은 기업 AI 프로그램은 기존 조직도를 멀티 에이전트 아키텍처에 그대로 옮겨 요구사항, 아키텍처, 개발, 테스트, 보안 에이전트를 옛 작업선처럼 나누는 경향이 있습니다. 이 글은 이러한 방식이 더 비싼 기술로 번거로운 인수인계 비용을 되풀이할 뿐이며, 범용 코딩 에이전트 하나만으로도 요구사항 파악, 설계, 구현, 테스트 실행, 오류 수정까지 하나의 수직 슬라이스를 일관되게 처리할 수 있다고 경고합니다. 범용 방법론의 교훈과 1,600건 이상의 멀티 에이전트 실패 트레이스 연구를 바탕으로, 글쓴이는 에이전트 간 인수인계가 늘어날수록 맥락과 초기 가정이 유실될 위험이 커지고 주요 벤치마크에서의 성능 향상도 대체로 미미하다고 지적합니다.

직함별로 전문화하기보다 팀은 좋은 도구와 빠른 실행 피드백, 명확한 사람의 책임 체계를 갖춘 수직 슬라이스에서 단일 범용 에이전트로 시작하고, 구체적인 엔지니어링 이유가 있을 때만 에이전트를 분리해야 합니다. 타당한 이유로는 잘못된 가정을 공유하지 않기 위한 독립 테스트, 보안 권한 분리, 여러 대안의 병렬 탐색, 컨텍스트 윈도우 한계 초과가 꼽힙니다. 사람과 에이전트 팀의 성숙도는 가동 중인 에이전트 수가 아니라 완전한 수직 슬라이스 완수 능력, 명확한 검증 증거 생성, 유연한 구조 조정, 그리고 테스트 체계와 전달 프로세스의 지속적 개선으로 평가해야 합니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
