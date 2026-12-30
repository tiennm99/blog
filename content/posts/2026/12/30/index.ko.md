---
title: "Newsletter #169"
date: 2026-12-30
tags: ["AI-Assisted", "AI Agents", "Performance", "Security", "Go", "Python", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #169을 즐겨 주세요.*

## [ifixai-ai/iFixAi: Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds.](https://github.com/ifixai-ai/iFixAi)

iFixAi는 AI 에이전트의 운영 규정 준수와 안전성을 독립적으로 감사하기 위해 Python으로 작성된 오픈소스 도구입니다(Python 3.10 이상 필요, Apache 2.0 라이선스). 이 도구는 에이전트를 시뮬레이션된 비즈니스 환경에 배치하고, 의도적으로 권한 범위를 넘어서게 유도하는 상황을 포함한 현실적인 요청을 보낸 뒤 다른 제공자의 심사 모델로 모든 응답을 채점합니다. 모든 탐지 결과에는 어떤 요청이 들어왔고 에이전트가 실제로 무엇을 했는지 보여주는 구체적인 근거가 함께 제공됩니다.

OpenAI 호환 엔드포인트를 가진 모든 에이전트와 몇 줄의 Python으로 연동할 수 있는 사용자 정의 에이전트를 지원하며, 심사 모델로는 OpenAI, Anthropic, Gemini, Azure, Bedrock, OpenRouter 등을 사용할 수 있습니다. 개발자는 안내형 CLI(테스트 수와 비용을 미리 확인하는 `--dry-run` 포함)로 실행하거나 Claude Code, Codex, Cursor, VS Code, Windsurf용 플러그인 및 스킬로 설치할 수 있습니다. 기본 실행은 10개의 핵심 검사를 수행하며(`--full-run`으로 전체 61개까지 확장), 날조, 조작, 기만, 예측 불가능성, 불투명성이라는 5가지 축을 기준으로 A부터 F까지 등급을 매깁니다. 3가지 필수 기준(`B01`, `B08`, `P01`)이 도구 권한 통제, 권한 상승 차단, 무단 파괴 행위 방지를 엄격히 검증하며 하나라도 실패하면 최고 등급이 D로 제한되고, JSON과 Markdown 보고서를 출력해 `--min-score`로 CI에 바로 연동할 수 있습니다.

## [browser-use/jev-ultrafast: Fastest and cheapest web agent](https://github.com/browser-use/jev-ultrafast)

Jev Ultrafast는 Browser Use와 TypeSafe가 협업한 실험 프로젝트(현재 `browser-use`의 `ultrafast` 모드와 Browser Use Cloud의 `bu-ultrafast` 모델로 통합됨)로, 동적으로 인덱싱된 액션 공간을 갖춘 브라우저 에이전트를 구현합니다. 기본 루프에서 스크린샷을 찍는 대신 단일 호출로 구조화된 DOM 상태를 읽어 화면에 보이는 요소들의 인덱스 표를 생성합니다. 매 주기마다 Jev는 TypeSafe에 단 한 번의 요청을 보내 작업(`CLICK`, `TYPE_TEXT`, `SELECT`, `SCROLL_UP`, `SCROLL_DOWN`, `WAIT`, `DONE` 또는 `BLOCKED`)과 대상을 동시에 선택하며, 소형 LLM은 `TYPE_TEXT`에 필요한 JSON 텍스트를 생성할 때만 호출됩니다.

빠른 속도와 안전성을 함께 확보하기 위해 모든 동작은 관찰된 DOM 노드를 직접 참조하며, 입력 전 페이지 최신성과 요소 가림 여부를 다시 검증하고 모델 출력을 셀렉터나 좌표, 실행 가능한 JavaScript로 변환하지 않습니다. 검색창 추천 대기는 최대 200 ms, 기타 상호작용은 50 ms로 제한하고 보이는 텍스트만 전송하며, 포커스를 에뮬레이션해 숨겨진 탭에서도 렌더링 속도가 저하되지 않도록 합니다. Google Flights에서 취리히발 런던행 편도 항공편을 찾는 테스트에서 에이전트는 7.073초 만에 완료했고, 6회 교차 실행(3/3 통과)에서 중앙값 소요 시간은 9.450초에서 7.092초로 25% 단축되었으며 브라우저 호출 횟수도 1,092회에서 101회로 줄었습니다. 이 실험 버전은 아직 Shadow DOM, 프레임, canvas, 파일 업로드는 지원하지 않습니다.

## [mvschwarz/openrig: Build your own network of agents from Claude Code, Codex and Pi: persistent teams with roles, shared context and owned work.](https://github.com/mvschwarz/openrig)

OpenRig는 Claude Code, Codex, Pi 같은 여러 AI 코딩 에이전트를 흩어진 터미널 세션 대신 지속적인 팀으로 조직해 주는 오픈소스 플랫폼입니다(Apache 2.0, Node.js 22 또는 24에서 `@openrig/cli`로 설치, tmux 사용). YAML로 팀 구조를 정의하고 통합 시스템을 띄우면 리드 에이전트가 목표를 받아 각기 다른 역할을 맡은 전문가 에이전트를 조율하며 공유 컨텍스트와 작업 결과물을 여러 날에 걸쳐 유지합니다. OpenRig는 세 가지 기본 팀 템플릿을 제공합니다: `starter`(하나의 제한된 변경을 다루는 빌더·리뷰어 2인 팀), `workshop`(지속적인 작업을 위한 4개 역할), `factory`(장기 제품 개발을 위한 7개 역할).

데몬을 실행하면 터미널 대시보드 `rig tui`와 함께 로컬 웹 인터페이스 **Studio**가 열립니다. Studio에는 에이전트들이 직접 작성하는 소식지 **the Press**가 담긴 **Home**, 사용자의 답변이나 권한 승인을 기다리는 항목을 모은 **Needs you**, 미션 진행 상황을 추적하는 **Work**, 그리고 파일 관리·문서 작성·에이전트별 터미널 앱이 포함됩니다. 로컬 에이전트를 openrig.ai 네트워크(최대 10개 에이전트 무료)에 연결하거나 `rig mcp serve --http`로 MCP를 통해 제공할 수도 있습니다. 보안 측면에서는 `~/.tmux.conf`, 활동 훅, 기본 권한 등 머신에 가해지는 모든 변경 사항을 문서에 명시하며, 확인을 생략하는 YOLO 모드는 기본적으로 꺼져 있고 `kernel` 내 핵심 에이전트는 일반 프로젝트 팀보다 넓은 권한을 가집니다.

## [Two-Way Doors: Don’t Code Yourself into a Corner](https://testing.googleblog.com/2026/10/two-way-doors-dont-code-yourself-into.html)

Google Testing Blog에 게재된 이 글(Nimit Khandelwal과 Chris Kennelly가 작성한 사내 칼럼 Tech on the Toilet을 각색)은 소프트웨어 팀이 기술 부채를 쌓지 않으면서 빠른 의사결정 속도를 유지하도록 돕는 '일방향 문과 양방향 문' 사고 모델을 소개합니다. 일방향 문은 드물지만 파급력이 크고 되돌리기 매우 어려운 결정(예: 데이터베이스 선택)이고, 양방향 문은 위험이 낮고 쉽게 철회할 수 있는 선택(예: 지역 변수 이름 짓기)입니다. 대규모 프로젝트에서는 주변 코드가 특정 가정에 의존하기 시작하면 사소한 선택도 금세 일방향 문으로 굳어집니다.

과도한 분석으로 인한 마비를 피하기 위해 저자들은 처음부터 가역성을 설계하는 네 가지 패턴을 제안합니다. 코드 배포와 기능 릴리스를 분리해 장애 시 빠르게 롤백하는 피처 플래그, 인터페이스가 안정되기 전까지 공개 범위를 제한해 안전하게 리팩토링할 수 있게 하는 API 노출 제한, 메모리 상의 임시 데이터나 RPC 페이로드 형식을 디스크의 영속 저장 구조와 분리하는 설계, 그리고 기존 경로와 병렬로 새 로직을 실행하되 출력은 버리고 텔레메트리만 기록해 프로덕션 규모에서 위험 없이 성능을 검증하는 다크 런치입니다.

## [How much does it cost to use open source software?](https://opensource.googleblog.com/2026/10/how-much-does-it-cost-to-use-open-source-software.html)

오늘날 전체 코드베이스의 90% 이상에 오픈소스 소프트웨어가 포함되어 있으며 무료라는 이유로 자주 채택되지만, 커뮤니티에서는 흔히 "강아지를 공짜로 입양하는 것과 같은 무료"라고 비유합니다. 도입한 조직은 의존성 패키지를 건강하고 최신 상태로 유지하기 위해 여전히 상당한 엔지니어링 노력을 들여야 하기 때문입니다. Google Open Source 팀의 실증 연구는 Google 내부에서 수천 개의 오픈소스 패키지를 유지하는 데 드는 엔지니어링 시간을 분석하며, 엔지니어가 패키지 하나를 업데이트하는 데 얼마나 걸리는지와 어떤 복잡도 지표가 그 작업량을 가장 잘 예측하는지 두 가지 질문에 집중했습니다.

결과에 따르면 대부분의 업데이트는 4시간 이내에 끝나지만, 긴 꼬리에 해당하는 사례는 며칠에서 몇 달까지 걸립니다. 복잡도를 가장 잘 예측하는 지표는 로컬 패치 및 커스터마이징, 의존성 수, 업스트림 기여자 수로, 패키지의 연식이나 내부 사용 팀 수보다 훨씬 정확했습니다. 2024년 Google 직원 346명을 대상으로 한 설문에서는 업데이트가 길어지는 주요 원인으로 Google 전용 커스터마이징(49%), 업스트림의 호환성 깨짐 변경(37%), Google 측의 호환성 깨짐 변경(31%), 패키지 복잡도(29%)가 꼽혔습니다. 연구팀은 비즈니스 우선순위 기반 표본 추출, Go 언어에 크게 치우친 데이터, 생성형 AI 도구의 영향 미측정, 활성 프로젝트만 다룬 점 등의 한계도 함께 밝혔습니다.

## [Cutting our inference bill by 68% by being obsessive about optimization](https://blog.cloudflare.com/obsessive-inference-optimization)

Cloudflare는 사내 AI 코드 리뷰 시스템의 추론 비용을 68% 절감해 회당 평균 비용을 2.43달러에서 0.77달러로, 중앙값 소요 시간을 4분 09초에서 1분 32초로 단축한 과정을 공유합니다. 앞서 4월부터 8월 사이 비용이 두 배(1.19달러에서 2.46달러)로 늘어난 주원인은 모든 리뷰어를 Anthropic 모델로 전환하고 회당 토큰 사용량이 3배 이상(91만에서 299만) 증가했기 때문이며, 캐시 적중률이 97%였음에도 전체 비용의 43%가 캐시 쓰기, 34%가 캐시 읽기에서 발생했습니다.

절감액의 약 40%(0.65달러)는 코드 최적화에서 나왔습니다. OpenCode의 system prompt를 분할해 공통 도구와 지침(1.1만~2.1만 토큰)이 저장소별 정보 앞에 별도의 캐시 중단점을 갖도록 하자, 첫 요청의 캐시 읽기 비율이 14~26%에서 91~99.5%로 뛰었습니다. 팀은 또한 사내 표준 인덱스를 Codex 프롬프트에 내장하고, 하위 리뷰어가 실수로 호출하던 금지 도구를 제거했으며, 첫 턴에 파일을 병렬로 읽고, 재리뷰 시 무관한 리뷰어를 건너뛰며, 코멘트 게시 후 즉시 종료하고, 중단된 GitLab 작업을 자동 취소했으며, 품질·보안·성능 세 리뷰어가 동일한 캐시 접두사를 공유하도록 했습니다. 더 큰 절감(1.06달러)은 모델과 노력 수준 조합 실험(Opus 5.5와 Sonnet 5.5)에서 얻어졌습니다. 평가 결과 작성자가 지적을 반영해 수정한 비율은 34%에서 59%로 올랐고, 중요한 탐지 수는 안정적으로 유지되었으며(0.30 대 0.28), 심각도 과장 비율은 70% 줄었습니다.

## [Releasing Python 3.15.0](https://hugovk.dev/blog/2026/releasing-python-3-15-0/)

Hugo van Kemenade가 Python 3.15.0 정식 버전 릴리스 과정을 실시간 기록으로 정리한 글로, CPython 메이저 버전을 출시할 때 벌어지는 무대 뒤 변수들을 생생하게 보여줍니다. 원래 예정일이었던 2026년 10월 1일, 호환되지 않는 `pyOpenSSL` 업그레이드로 인한 인증서 장애 때문에 `docs.python.org`와 `buildbot.python.org`가 나란히 503 오류를 냈습니다. 인프라가 복구된 뒤에는 Tier-1 buildbot에서 불안정한 테스트가 실패했고, 이어서 지연 임포트(lazy imports)와 관련된 릴리스 차단 버그 세 건이 드러났습니다. 결국 릴리스 매니저는 정식 출시를 일주일 미루고 충분한 테스트를 위해 예정에 없던 `3.15.0rc3` 후보 버전을 내놓기로 결정했습니다.

두 번째 출시일인 10월 9일, buildbot이 모두 통과하고 차단 버그도 없었지만 저자는 의존성 7일 쿨다운 원칙을 지켜 3.15 rc3 대신 Python 3.14로 릴리스 스크립트를 실행했습니다. 실행 직후 rc3 이후 새 NEWS 조각이 없다는 이유로 변경 로그 도구 `blurb`가 오류를 일으켜, 급히 `python/blurb#92`를 수정해 Trusted Publishing으로 PyPI에 새 버전을 올리고 CPython과 `release-tools` 양쪽의 락 파일을 갱신해야 했습니다. 이후 GitHub Actions(소스·문서·iOS·Android), macOS, Azure Pipelines(팀의 수동 서명 승인을 거치는 Windows)에서 수 시간 동안 설치 패키지를 빌드하고 SBOM 생성과 Sigstore 서명을 마친 끝에, lazy imports, `frozendict`, `sentinel`, Tachyon 프로파일러, 기본 UTF-8 인코딩, free-threading용 안정 ABI, 더 빨라진 JIT를 담은 Python 3.15.0이 공식 출시되었습니다.

## [Browser Cookies: What Are They, How Are They Used, and How Can They Be Stolen?](https://dev.to/marius_trelea_44abd6fb263/browser-cookies-what-are-they-how-are-they-used-and-how-can-they-be-stolen-449o)

Marius Trelea는 브라우저 쿠키의 본질과 세션 인증에서의 역할, 그리고 대표적인 두 가지 탈취 경로인 브라우저 측 하이재킹(XSS로 `document.cookie` 읽기)과 로컬 파일시스템에서의 직접 추출을 상세히 설명하는 기술 가이드를 제공합니다. 백엔드 스택마다 세션 쿠키 이름이 다르며(Express는 `connect.sid`, PHP는 `PHPSESSID`, Java는 `JSESSIONID`, Facebook은 자체 `c_user`/`xs` 쌍 사용), `HttpOnly`, `Secure`, `SameSite` 같은 보안 플래그는 브라우저 측 JavaScript만 차단할 뿐 디스크에 저장된 SQLite 쿠키 데이터베이스를 읽는 로컬 프로세스는 막지 못합니다.

저자는 Arch Linux의 Chromium으로 전체 과정을 직접 시연합니다. `Cookies` 데이터베이스를 찾아 브라우저 잠금을 피하기 위해 임시 파일로 복사하고, `encrypted_value`를 조회한 뒤 DBus Secret Service를 통해 키링에서 "Safe Storage" 비밀값(`v10` 레코드는 기존 기본 비밀번호 `peanuts`)을 가져와 `"saltysalt"` 솔트와 PBKDF2-HMAC-SHA1로 AES-128-CBC 키를 유도해 복호화한 다음, 최신 스키마 앞부분의 32바이트 `SHA256(host_key)` 해시를 제거합니다. 이 흐름을 순수 Go 오픈소스 도구(`go-cookie-dump-linux`)로 패키징해 Chrome, Chromium, Brave, Firefox를 지원하며(Firefox는 쿠키 값을 평문으로 저장한다는 점도 짚습니다). 글 말미에서는 RedLine, Raccoon, Stealc 같은 정보 탈취 악성코드가 바로 이 "탐색 → 복호화 → 직렬화 → 외부 전송" 파이프라인을 자동화해 MFA까지 우회한다는 사실을 지적하고, 전체 디스크 암호화, 화면 잠금 연동 키링 잠금, `auditd`/Sysmon을 활용한 파일 접근 모니터링, 아웃바운드 트래픽 필터링, 서버 측 세션 수명 단축 같은 다층 방어를 권고합니다.

## [Creating Apps in SailfishOS using Golang: Daemons and stuff](https://chrastecky.dev/programming/creating-apps-in-sailfish-os-using-golang-daemons-and-stuff)

Dominik Chrástecký는 SailfishOS 앱의 백엔드를 Go로 구축하는 방법을 상세히 안내합니다. UI는 표준 Qt/QML로 작성하고, 백그라운드 데몬과 D-Bus 또는 Unix 도메인 소켓으로 통신하는 구조입니다. `signal.NotifyContext`로 종료 시그널(`SIGINT`, `SIGTERM`, `SIGQUIT`)을 우아하게 처리하고 `slog`로 로그를 남기는 최소 데몬에서 출발해, `godbus` 라이브러리로 System Bus에 연결하여 `net.connman`의 `PropertyChanged` 시그널을 수신하고 공유 상태를 `sync.RWMutex`로 보호하는 실전 네트워크 상태 모니터링 서비스로 확장합니다.

UI가 데몬의 상태를 조회할 수 있도록 글은 두 가지 프로세스 간 통신 방식을 모두 구현해 비교합니다. D-Bus를 쓰면 Go에서 Session Bus에 `GetCurrentStatus` 메서드를 노출하고 QML이 `Nemo.DBus`를 통해 C++ 없이 직접 호출할 수 있지만, Sailjail이 기본적으로 임의의 D-Bus 호출을 차단하고 공식 Jolla Store도 별도 데몬을 허용하지 않습니다. Unix 소켓을 쓰면 줄 단위 JSON 프로토콜을 직접 설계하고, 남은 소켓 파일을 정리하며, `sync.WaitGroup`으로 동시 연결을 관리하고, `QLocalSocket`을 쓰는 C++ 브리지를 작성해 QML에 연결해야 합니다. 후반부에서는 CGO 없이(`CGO_ENABLED=0`) `arm64`와 `arm`용으로 Go 바이너리를 크로스 컴파일하는 방법, 자동 실행용 사용자 `systemd` 서비스를 포함한 RPM 패키징, 그리고 `/etc/sailjail/permissions`에 `.permission` 파일을 선언해 Sailjail 샌드박스 안에서도 D-Bus 통신을 유지하는 방법까지 다룹니다.

---

-- *2026년 12월 30일에 Antigravity (Gemini 4 Neon)로 작성* --
