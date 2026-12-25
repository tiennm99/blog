---
title: "Newsletter #161"
date: 2026-12-22
tags: ["AI-Assisted", "Go", "PostgreSQL", "JavaScript", "Git", "Security", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #161을 즐겨 주세요.*

## [Zig 0.17.0 Release Notes](https://ziglang.org/download/0.17.0/release-notes.html)

Zig 0.17.0은 5개월간의 개발 결과물로, 206명의 기여자가 참여한 925건의 커밋과 329건의 버그 수정을 담았습니다. 가장 큰 특징은 빌드 시스템의 전면 재설계입니다. 구성 프로세스와 실행 프로세스를 두 개의 별도 실행 파일로 분리해 실행 파일은 Zig 설치 후 한 번만 컴파일하면 되므로 `zig build` 속도가 빨라졌습니다. 캐시 시스템도 바이너리 형식으로 전환되어 파일 크기를 약 25% 줄이고 캐시 적중 속도를 5%에서 10% 높였으며, 구성 캐시 오염 개념과 IDE 및 ZLS를 위한 `--listen=-` 플래그 기반의 새 Build Server Protocol을 도입했습니다.

컴파일러와 링커 계층에서는 새 ELF 링커가 크게 개선되어 `x86_64-linux`를 대상으로 하는 대부분 프로젝트에서 `-fincremental --watch`로 증분 컴파일을 안정적으로 사용할 수 있게 되었습니다. WebAssembly 백엔드는 LLVM 대비 동작 테스트 100% 통과를 달성했고, 내장 툴체인은 LLVM 22.1.8, glibc 2.44, Linux 7.2 헤더 및 macOS 27.0 헤더로 업그레이드되었습니다. 언어 측면에서도 형식 문법이 파서와 완전히 일치하도록 정비되었고, `@bitCast`가 바이트 순서에 독립적인 의미로 변경되었으며, `@cImport`가 제거되고 C 변환 도구가 외부 패키지로 분리되어 1.0 안정화에 한 걸음 더 다가섰습니다.

## [Gitea 28.0.0 is released](https://blog.gitea.com/release-of-28.0.0/)

Gitea가 28.0.0 버전을 정식 출시하며 기존 `1.` 접두사를 제거해 1.28.0 대신 28.0.0으로 버전을 매겼습니다. 이번 릴리스는 다수의 CVE 취약점을 수정한 중요한 보안 업데이트로, 대소문자를 구분하지 않는 SSH 공개 키 조회로 인한 계정 사칭, 컨테이너 레지스트리의 저장형 XSS, 외부 포크 워크플로의 승인 우회, DNS를 악용한 여러 SSRF 취약점을 해결했습니다. 내부 네트워크로의 무단 연결을 차단하기 위해 모든 Git 네트워크 작업은 더 엄격한 이그레스 정책을 적용하는 내부 프록시를 거치도록 변경되었습니다. 또한 Git 2.25.0 이상을 요구하며, 기본 자체 회원가입이 비활성화되고 Actions 실행 기록은 400일 후 자동 삭제됩니다.

새 기능으로 관리자는 필터링과 JSONL 내보내기를 지원하는 감사 로그, 권한 문제를 재현할 수 있는 사용자 가장 기능, 자동화 전용 봇 계정, 공용 Redis 구성을 사용할 수 있습니다. 실시간 알림은 단방향 이벤트에서 `/-/ws`의 WebSocket으로 전환되었습니다. 개발 워크플로에는 저장소 범위의 HTTPS 배포 토큰, diff 화면의 파일 검색 및 확장자 필터, `CODEOWNERS` 승인을 필수화하는 브랜치 보호 규칙, Actions 빌드 대기열 화면, 브라우저 내 빌드 아티팩트 미리보기 기능이 추가되었습니다.

## [Friendship ended with Deno, now Node is my best friend.](https://dbushell.com/2026/10/03/deno-to-node/)

저자 David Bushell은 수년간 Deno를 사용하다 Node.js로 돌아온 경험을 공유합니다. 클라이언트용 SvelteKit 프로젝트를 진행하며 최신 Node.js가 크게 발전했음을 체감했습니다. 최신 ECMAScript 문법을 폭넓게 지원하고 오래된 API들이 현대화되었으며 더 이상 `require()`를 볼 필요가 없었습니다. 더 안전한 환경을 구성하기 위해 버전 관리에는 NVM 대신 Fast Node Manager를 택했고, 설치 후 자동 스크립트를 차단하는 PNPM을 NPM 대신 도입했습니다. 또한 `pnpm-workspace.yaml`에 최소 하루의 릴리스 지연 시간과 다운그레이드 방지 정책을 설정해 신규 패키지의 악성코드 위험을 낮췄습니다.

Node.js 26.10.0은 복잡한 설정 없이 TypeScript를 직접 실행할 수 있지만, NPM에 원시 TypeScript 패키지를 게시하는 것을 막으려는 방침 때문에 `node_modules` 내부의 타입 제거는 거부하므로 Tsdown 같은 번들러를 사용해야 했습니다. 개인 정적 사이트 생성기를 Deno에서 Node.js로 이전할 때는 예상보다 수정 범위가 작았습니다. 파일 인터페이스를 `node:fs`로, `@std/path`를 `node:path`로 바꾸고 `node:http`에 Hono 어댑터를 적용하자 빌드 속도가 15% 빨라졌습니다. 끝으로 저자는 Deno를 떠난 이유로 운영사의 방향성 저하와 함께 ZSH 통합 오류, 과도한 JSR 요청 제한, 동시 HTTP 요청 처리 버그 같은 실무적 불편을 꼽았습니다.

## [Ørsted builds compliance into automation, speeds firewall changes](https://www.networkworld.com/article/4229048/orsted-builds-compliance-into-automation-speeds-firewall-changes.html)

덴마크 에너지 기업 Ørsted는 배포 속도 향상보다 일관성 확보와 엄격한 감사 규정 준수를 최우선 목표로 방화벽 관리 자동화 시스템을 구축했습니다. 약 5년 전 보안 컨설턴트 João Soares가 과제를 맡았을 때 네트워크 데이터는 API가 없는 여러 시스템과 Excel 스프레드시트에 흩어져 있어 엔지니어들이 수동으로 복사해야 했습니다. ServiceNow를 거치는 기존 방화벽 요청 절차는 여러 팀과 변경 자문 위원회를 오가며 데이터 오류로 반려되기 일쑤였고, 완료까지 며칠에서 몇 주가 걸렸습니다.

Ørsted는 세밀한 권한 제어와 사용자 정의 검증기 구축이 가능한 오픈소스 플랫폼 Nautobot을 중앙 데이터 기반으로 선택했습니다. 엔지니어링 팀은 Nautobot 안에 네트워크 영역과 보안 정책을 모델링하고, 보안 부서와 협업해 저위험 트래픽 흐름을 분류했습니다. 전체 요청의 약 60%에서 70%를 차지하는 저위험 요청은 동료 검토만으로 약 10분 내에 자동 배포되며, 복잡한 요청은 여전히 변경 자문 위원회를 거칩니다. 모든 방화벽 규칙에는 요청자까지 추적 가능한 로그가 남아 엔지니어들이 반복 유지보수에서 벗어날 수 있었습니다. Ørsted가 얻은 핵심 교훈은 성공적인 자동화에는 탄탄한 데이터 기반, 팀 간 합의, 그리고 자동화 플랫폼을 하나의 제품처럼 운영하는 태도가 필요하다는 점입니다.

## [Releasing AI-generated software](https://blog.ploeh.dk/2026/10/12/releasing-ai-generated-software/)

AI 에이전트가 작성한 코드를 전혀 읽지 않는 대신 엄격한 테스트와 제약으로 감싼다는 Robert C. Martin의 논란 섞인 게시글을 계기로, Mark Seemann이 소프트웨어 공학과 법적 책임에 미치는 영향을 분석합니다. 먼저 저자는 사람이 코드를 읽고 검토한다고 해서 결함 없는 소프트웨어가 보장된 적은 없으며, 테스트 주도 개발조차 개발자가 미처 생각하지 못한 경우를 놓치곤 한다고 짚습니다. 반증 가능한 가설에 대한 빠른 피드백이라는 과학적 관점에서 보면, 전적으로 LLM이 주도하는 소프트웨어 개발 프로세스는 완벽할 필요 없이 사람 중심 프로세스보다 결함률만 낮으면 됩니다.

하지만 결함이 적다는 것이 곧 0을 뜻하지는 않습니다. 화면 정렬 오류나 언어 표기 실수 같은 사소한 버그는 수정과 사과로 넘길 수 있지만, 수억 달러 손실이나 인명 피해를 초래하는 중대 사고는 반드시 법적 책임을 동반합니다. 저자는 개별 엔지니어가 처벌받은 디젤게이트 사건을 언급하고, 2026년 6월 덴마크 교통 당국이 사고 시 형사 책임을 운전자에게 남긴 조건으로 Tesla 자율주행을 승인한 사례와 비교합니다. 자동화 시스템이 뛰어날수록 사람은 쉽게 방심합니다. 법은 언제나 기술보다 뒤처지고 법원은 AI를 수감할 수 없으므로, AI가 생성한 소프트웨어의 출시를 승인한 사람이 여전히 법적 책임을 지게 됩니다.

## [When you just need to build a tiny desktop app: TinyJS](https://www.theregister.com/devops/2026/10/12/when-you-just-need-to-build-a-tiny-desktop-app-tinyjs/5302502)

점점 무거워지고 메모리를 많이 차지하는 데스크톱 앱 흐름 속에서 소프트웨어 엔지니어 Tarwin Stroh-Spijer가 TinyJS를 만들었습니다. macOS, Linux, Windows에서 약 6MB 이하의 초경량 데스크톱 앱을 만들 수 있는 JavaScript 런타임입니다. 기본 앱도 150MB에 달하는 Electron처럼 앱마다 Chromium 브라우저 엔진 전체를 묶는 대신, macOS의 WebKit, Windows의 WebView2, Linux의 WebKitGTK 등 운영체제에 내장된 웹뷰를 그대로 활용합니다. 플랫폼 간 미세한 화면 차이를 감수하는 대신 가벼운 용량, 빠른 실행 속도, 낮은 전력 소비를 얻었습니다.

TinyJS의 핵심은 초소형 런타임 txiki.js로, 스타터 패키지가 약 5.6MB이고 런처가 약 1MB입니다. 데이터 교환에는 내부 HTTP 서버를 내장하지 않고 운영체제의 프로세스 간 통신을 직접 사용해 보안 위험을 줄였습니다. 마찬가지로 약 10MB 수준의 작은 앱을 만들 수 있지만 Rust 학습과 개별 플러그인 구성이 필요한 Tauri와 달리, TinyJS는 컴파일이나 Node.js 설치 없이 JavaScript, HTML, CSS만으로 개발할 수 있으며 React, Vue, Svelte도 지원합니다. 저자는 3.8MB 세계 시계(실행 메모리 약 15.5MB), 3.7MB 클립보드 기록 도구, 4.1MB SQLite 브라우저, 7.4MB Winamp 클론 등 25개의 무료 샘플 앱 모음도 함께 공개했습니다.

## [A 402 is a bill: what an x402 gate owes a client when things fail](https://dev.to/polycratia/a-402-is-a-bill-what-an-x402-gate-owes-a-client-when-things-fail-58m)

x402 프로토콜용 HTTP 402 결제 게이트(`paygate402`)를 Go로 구현한 저자는 가장 어려운 부분이 정상 흐름이 아니라 금전적으로 명확한 장애 처리라고 지적합니다. 유료 요청에서 402 상태 코드는 클라이언트에게 결제를 요구하는 청구서 역할을 합니다. 결제 검증 서비스와 연결이 끊겼을 때 서버가 잘못해서 402를 반환하면, 자동화된 클라이언트는 서버 장애를 미결제로 오해해 두 번째 결제에 서명하게 됩니다. 따라서 결제 중개 서비스에 닿지 못하는 네트워크 오류는 서버 장애를 알리는 502로 반환하고, 402는 결제가 실제로 검토되어 거절된 경우에만 사용해야 합니다.

비즈니스 핸들러 측의 핵심 원칙은 성공적으로 전달되지 않은 작업에 비용을 청구하지 않는 것입니다. 저자는 정산 전에 핸들러의 전체 응답을 메모리에 버퍼링합니다. 핸들러가 404, 500, 503 등 2xx 이외 상태를 반환하면 과금 없이 즉시 오류를 돌려보내고, 반대로 정산이 성공한 뒤에만 응답을 전송합니다. 대용량 파일의 스트리밍을 포기하는 대신 유료 API에는 매우 적합한 선택입니다. 정산 시간 초과로 인한 이중 청구를 막기 위해 재전송 방지 키는 검증 직후 기록되며 장애 시 클라이언트는 새 결제를 생성해야 합니다. 마찬가지로 무료 할당량도 처리 실패 시 환불됩니다.

## [Inside TypeScript 7: How the Compiler Finds Types You Never Wrote](https://dev.to/puffball1567/typescript-7-type-inference-how-the-compiler-finds-types-you-never-wrote-p3f)

이 글은 Go로 작성된 TypeScript 7 컴파일러 소스 코드를 따라가며 타입 주석이 없는 함수의 반환 타입을 타입 체커가 어떻게 추론하는지 설명합니다. `{ name: "Alice", age: 20 }`을 반환하는 간단한 `getUser()` 함수를 예로 들어, 구문 구조를 나타내는 AST, 스코프 내에서 이름과 선언을 연결하는 Symbol, 타입을 표현하는 Type, 매개변수와 `resolvedReturnType` 필드를 담는 Signature의 네 개념을 구분합니다. 이 분리 덕분에 컴파일러는 반환 타입을 계산하기 전에 호출 대상 함수를 먼저 식별할 수 있으며, Signature는 `core.Arena`를 통해 효율적으로 할당됩니다.

반환 타입이 필요해지면 `getReturnTypeOfSignature`는 지연 계산과 메모이제이션을 결합해 동작합니다. 먼저 캐시를 확인하고 비어 있으면 명시적 주석을 찾거나 함수 본문을 순회해 모든 `return` 표현식을 모읍니다. 변경 가능한 속성을 가진 객체에서는 리터럴 확장이 적용되어 `"Alice"`는 `string`, `20`은 `number`가 되며, `as const`를 붙여야 리터럴 타입과 읽기 전용 속성이 유지됩니다. 서로 다른 반환 문이 여러 개 있으면 유니온 타입으로 합쳐집니다. 글은 또한 재할당 시 제어 흐름 분석을 통해 변수의 선언 타입과 특정 참조 지점의 타입을 구분하며, 파일 편집 후 변경 감지는 내부 캐시가 아니라 증분 빌더의 역할임을 강조합니다.

## [When copy-paste goes wrong: Bugs in structurally isomorphic Go code](https://pvs-studio.com/en/blog/posts/go/1419/)

코드를 복사해 붙여 넣은 뒤 변수명 수정을 빠뜨리는 실수는 코드 블록이 거의 똑같아 보이기 때문에 수동 리뷰에서 놓치기 쉽습니다. 이 글은 PVS-Studio 8.00의 신규 Go 정적 분석기에 포함된 진단 규칙 V8033을 소개하며, 무거운 AI 모델 없이 이런 버그를 찾아내는 방법을 설명합니다. 도구는 단순화된 AST 기반 휴리스틱 알고리즘을 사용해 함수 내에서 빈 줄로 구분된 문장이나 문장 묶음을 분리하고, 변수명과 세부 의미를 제거해 구조적 뼈대만 남긴 뒤 구조가 같은 코드 조각들을 묶어 쌍으로 비교합니다.

구조가 같은 인접 조각을 비교할 때 분석기는 공통 변수와 각 조각의 고유 변수를 나눕니다. 공통 변수가 뒤쪽 조각에서 더 적게 나타나면서도 앞쪽 조각과 동일한 상대 위치에 남아 있다면, 뒤쪽 조각에서 적절한 대체 후보 변수를 찾고 오탐을 줄이기 위한 여러 필터 검증을 수행합니다. PVS-Studio에 따르면 이 오탐 제거 작업이 규칙 개발 노력의 95%를 차지합니다. 실전 효과를 보여 주기 위해 Yao Agents, CDS, BFE, ByteDance의 Hertz, Nuclei, LakeFS, HashiCorp Vault 등 유명 Go 오픈소스 프로젝트에서 최근 발견된 7건의 실제 버그를 제시하며, `option.Height` 대신 `option.Width`에 대입한 사례, 반복자 `itr` 대신 `it`를 닫은 사례, 상태 점검 보고서에 잘못된 임계값 변수를 출력한 사례 등을 다룹니다.

## [How to Achieve Pruning When Querying by Non-Partitioned Columns in PostgreSQL](https://hakibenita.com/postgresql-partition-pruning)

일반적으로 PostgreSQL의 파티션 프루닝은 파티션 키로 필터링할 때만 동작하므로 파티션 키 선택은 까다로운 타협을 요구합니다. 예를 들어 `timestamp`로 연도별 파티셔닝된 `event` 테이블에서 `session_id`로 조회하면 로컬 인덱스가 있더라도 데이터베이스가 모든 파티션을 스캔해야 합니다. 버전 19 기준으로도 PostgreSQL이 글로벌 인덱스를 지원하지 않기 때문입니다. 하지만 저자 Haki Benita는 추가 전용 테이블, 시간에 따라 순차 증가하는 `session_id`, 짧은 세션 수명 같은 데이터 패턴이 있다면 `session_id`가 `timestamp`와 강하게 상관관계를 이루어 파티션마다 구분되는 값 범위가 형성된다고 설명합니다.

쿼리 옵티마이저는 오차가 있을 수 있는 통계 정보만 맹신할 수 없으므로, PostgreSQL에 확실한 보장을 전달하는 방법은 각 파티션에 `CHECK` 제약을 추가하고 파티션 테이블에 기본 활성화된 `constraint_exclusion`을 활용하는 것입니다. 2025년과 2026년 파티션에 유효한 `session_id` 범위를 선언하면 `timestamp` 조건이 없는 쿼리에서도 불필요한 파티션을 즉시 건너뜁니다. 2025년 말 세션이 2026년 초에 이벤트를 남기는 것처럼 이상치로 인해 단일 범위가 깨지는 현실적인 문제에는 BRIN 인덱스의 `multi-minmax`에서 영감을 받아 `CHECK` 제약을 `OR`로 연결한 여러 작은 범위로 나누고, 연속 구간을 찾는 SQL로 제약 생성문을 자동화하는 방법을 제시합니다.

### Bonus

**동영상:**
[How Go Maps Work Internally: Swiss Tables](https://www.youtube.com/watch?v=TdtNViWk45I)
> Go 1.24부터 map이 도입한 Swiss Tables 알고리즘의 내부 구조를 디렉터리, 테이블, 그룹 배치와 SIMD 명령을 결합한 제어 바이트, 삼각 탐색 기법으로 알기 쉽게 설명합니다. 기존 오버플로 버킷 설계와의 성능 비교와 Go 1.27의 `mapsplitgroup` 개선 사항도 함께 다룹니다.

[Escape Analysis in Go: Stack or Heap?](https://www.youtube.com/watch?v=BanG_wLnSfE)
> Go 컴파일러가 변수를 고루틴 스택에 할당할지 힙에 할당할지 결정하는 이스케이프 분석 원리와 `-gcflags=-m` 플래그로 확인하는 방법을 설명하는 영상입니다. 안전 규칙과 인터페이스, `fmt.Println`, 크기를 미리 알 수 없는 슬라이스 같은 대표적인 제약, 그리고 Go 1.27의 개선점을 짚어 줍니다.

[Panel with the Go Team | GopherCon EU 2026](https://www.youtube.com/watch?v=IUpMUXmF1ug)
> 베를린에서 열린 GopherCon Europe 2026 현장 Q&A 패널로, Bill Kennedy의 진행 아래 Google Go 팀의 Jonathan Amsterdam과 Go 보안 팀 리드 Roland Shoemaker가 참여했습니다. 두 패널은 표준 라이브러리, 개발 도구, 보안, Go의 향후 방향에 대한 커뮤니티 질문에 답합니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
