---
title: "Newsletter #94"
date: 2026-04-02
tags: ["AI-Assisted", "AI", "Java", "Go", "Performance", "Shell", "Developer Productivity"]
categories: ["Newsletter"]
---

*Newsletter #94를 즐겨 주세요.*

## [Inside the Claude Code source](https://gist.github.com/Haseeb-Qureshi/d0dc36844c19d26303ce09b42e7188c1)

2026년 3월 말 Claude Code CLI 소스 코드가 유출된 뒤, Haseeb Qureshi는 주요 모듈을 살펴보고 OpenAI Codex와 아키텍처를 비교했습니다. 첫 번째로 의외였던 점은 터미널 인터페이스의 정체였습니다. Claude Code는 Ink 라이브러리로 렌더링하는 React 앱이라 웹 앱과 같은 방식으로 접근할 수 있습니다. 반면 Codex의 인터페이스는 전부 Rust로 작성됐습니다. 요청의 전체 수명 주기는 비동기 제너레이터 위에서 동작합니다. 모든 이벤트가 하나의 스트림을 지나고, CLI와 SDK, IDE 브리지는 같은 스트림을 받아 각자의 방식으로 표시합니다. 긴 세션을 처리하기 위해 Claude Code는 proactive, reactive, snip, context collapse의 네 가지 컨텍스트 압축 전략을 단계적으로 적용하는 반면, Codex는 두 가지뿐입니다.

시스템 프롬프트는 약 15개 함수의 결과를 조합한 뒤 경계 표시를 기준으로 둘로 나눕니다. 약 3,000토큰 분량의 고정 지침은 캐시해 모든 사용자가 공유하고, 동적 부분에는 `CLAUDE.md`나 MCP 지침 같은 세션별 컨텍스트가 들어갑니다. Anthropic 엔지니어는 외부 사용자와 다른 프롬프트를 받습니다. 도구 호출 사이의 텍스트를 25단어로 제한하거나, 적대적으로 검증하는 에이전트를 두는 것이 그 예입니다. Bun의 컴파일 타임 기능 플래그로 사용하지 않는 코드를 제거할 수 있고, 이 플래그들을 통해 `VOICE_MODE`와 `KAIROS` 같은 미출시 기능도 드러납니다. 저자에 따르면 TypeScript 약 50만 줄 중 API 호출에 해당하는 코드는 수백 줄에 불과합니다. 모델은 가장 교체하기 쉬운 부분이고, 모델을 둘러싼 실행 프레임워크인 하네스에는 수년간의 실전 경험이 쌓여 있습니다.

## ~~[AI Will Accelerate Your Tech Debt](https://securosis.com/ai/ai-will-accelerate-your-tech-debt/)~~

Chris Farris는 많은 조직이 월급으로 한 달씩 버티는 가정과 비슷하다고 봅니다. 견고한 아키텍처보다 기능 출시에 수년간 우선순위를 둔 결과, 큰 장애 한 번이면 파산할 처지이고 작은 장애가 날 때마다 기술 부채를 갚을 시간을 잃는다는 것입니다. 저자는 이런 상황에서 AI에 투자하는 일을 감세에 비유합니다. 당장은 반갑고 생산성도 오를 수 있지만 구조적인 문제는 더 심해집니다. 코드를 작성하는 비용이 거의 사라지면 충분히 검토하지 않은 기능을 걸러내던 경제적 장벽도 사라집니다. 이미 과부하 상태인 같은 팀이 더 많은 코드, 더 넓은 공격 표면, 더 복잡한 시스템을 떠안게 됩니다.

보안에 관해서는 Rich Mogull의 ‘Core Collapse’ 시나리오를 바탕으로, AI를 쓰는 공격자가 방어 측의 패치 속도보다 빠르게 취약점을 찾아 악용할 것이라고 경고합니다. 자체 환경을 파악하지 못한 조직은 AI로 스스로를 방어할 수 없습니다. Farris는 Mogull과 달리 기술 부채를 줄이는 일을 외주화할 수 없다고 봅니다. 그가 제안하는 ‘Technology Troika’는 재무·FinOps, 보안, 플랫폼의 세 팀이 힘을 합쳐 AI 도입에 앞서 탄탄한 기반을 마련하는 방식입니다. 신원 관리, 데이터 분류, 의존성 파악처럼 눈에 잘 띄지 않는 기반에 투자하고, 일부 시스템은 리팩터링하는 대신 아예 없애는 결단도 필요합니다. 기반이 이미 무너지고 있다면 AI 도구를 더 사도 소용이 없습니다.

## [How Slack Rebuilt Notifications 📣](https://slack.engineering/how-slack-rebuilt-notifications/)

Slack 엔지니어링 팀은 알림이 주는 피로를 줄이기 위해 알림 시스템을 처음부터 다시 만든 과정을 들려줍니다. 알림은 사용자가 고객 지원을 요청하는 이유 중 상위 세 가지에 들었습니다. 문제는 알림의 양만이 아니라 시스템 구조 자체에 있었습니다. 데스크톱과 모바일에 걸쳐 서로 충돌하는 설정 모델이 네 가지나 있었고, ‘무엇에 대해 알림을 받을지’가 ‘어떤 방식으로 받을지’와 강하게 얽혀 있었습니다. 설정은 기기 간에 동기화되지 않았고 고급 옵션은 여기저기 흩어져 있었습니다.

팀은 채널별로 ‘모든 새 메시지’, ‘멘션만’, ‘음소거’ 세 가지 중 하나를 고르고, 푸시 알림은 데스크톱과 모바일에서 각각 켜고 끌 수 있는 단일 모델로 통합했습니다. 어려운 일은 수백만 사용자를 새 모델로 옮기는 것이었습니다. 하위 호환성을 유지하고 안전하게 되돌릴 수 있도록 데이터베이스의 기존 데이터는 그대로 두고, 읽을 때 설정을 새 모델로 해석했습니다. 예를 들어 종전의 ‘끄기’는 ‘멘션만’에 푸시 알림을 끈 상태로 바뀝니다. ‘저장’ 버튼도 없애 변경 사항이 즉시 적용되도록 하고, 플랫폼 간에 React 컴포넌트를 공유했으며, 가장 오래된 iOS 화면 일부를 다시 작성했습니다. 설정 화면 이용은 다섯 배로 늘었고, 출시 후 여러 주 동안 그 수준을 유지했습니다.

## [Better, Faster, and (Even) More](https://randsinrepose.com/archives/better-faster-and-even-more/)

Rands는 Claude Code와 90일간 일하며 익힌 도구와 습관을 공유합니다. ‘문득 떠오른 아이디어’를 ‘실제로 돌아가는 것’으로 만드는 비용이 어느 때보다 낮아졌습니다. 모든 작업은 `~/Projects/`에 있고, 각 프로젝트는 독립된 Git 저장소입니다. 여기에 특별한 저장소 세 개가 있습니다. `dotfiles`에는 심볼릭 링크로 적절한 위치에 연결하는 기기 설정이, 비공개 저장소인 `credentials`에는 API 키가, `scripts`에는 직접 만든 명령줄 도구가 들어 있습니다. 프로젝트마다 파일 두 개를 둡니다. `CLAUDE.md`는 빌드와 배포 방법을 적어 둔 고정 지침이고, `WORKLOG.md`는 세션마다 조사한 내용과 변경 사항, 결정 사항을 남겨 다음 세션에서 맥락을 되찾도록 돕는 작업 일지입니다.

일상의 번거로움을 줄이는 다른 요령도 있습니다. Claude가 `pbcopy`를 통해 결과를 바로 클립보드에 넣게 하고, 오류를 말로 설명하는 대신 화면 일부를 캡처해 클립보드에서 바로 붙여 넣습니다. 기기 세 대를 오갈 때 설정 항목 30개 이상을 검사하는 스크립트도 씁니다. 저자는 Claude Code의 메모리, 스킬, 훅을 명확히 구분하고, 상태 표시줄에 사용 한도를 표시하고, 터미널 탭 제목을 프로젝트 이름으로 설정합니다. 속도가 붙자 더 빨리 움직이고 싶어졌고, 번거로운 일 하나를 줄일 때마다 계속할 동기가 생겼다고 합니다.

## [Java Is Fast. Your Code Might Not Be.](https://jvogel.me/posts/2026/java-is-fast-your-code-might-not-be/)

Jonathan Vogel은 DevNexus 발표를 위해 Java로 주문 처리 애플리케이션을 만들었습니다. 앱은 제대로 동작했고 테스트도 모두 통과했습니다. 그런데 아키텍처나 JDK를 바꾸지 않고 흔한 안티패턴 여덟 가지를 수정하자 처리 시간은 1,198ms에서 239ms로 줄고, 처리량은 초당 주문 85,000건에서 419,000건으로 늘었으며, 힙 메모리 사용량은 1GB 이상에서 139MB로 줄었습니다. 이런 코드는 정상적으로 컴파일되고 코드 리뷰에서도 놓치기 쉬워, 프로파일링 데이터가 있어야 문제가 드러납니다.

여덟 가지 안티패턴은 다음과 같습니다. 루프 안에서 `+`로 문자열을 연결하면 O(n²) 복사가 발생하므로 `StringBuilder`를 씁니다. 루프 안에서 매번 Stream으로 리스트 전체를 순회하는 부분은 CPU 샘플의 약 71%를 차지한 가장 큰 병목으로, `merge()`를 활용한 한 번의 누적 순회로 대체할 수 있습니다. 자주 실행되는 경로에서 `String.format()`을 호출하는 것도 문제입니다. `long` 대신 `Long`을 쓰면서 발생하는 오토박싱은 원소 100만 개당 힙에 약 16MB의 가비지를 만듭니다. 그 밖에 예외로 제어 흐름을 처리하는 방식, 지나치게 넓은 범위를 동기화하는 방식(`ConcurrentHashMap`과 `LongAdder`로 대체), `ObjectMapper`처럼 재사용 가능한 객체를 매번 생성하는 방식이 있습니다. JDK 21~23에서 `synchronized`와 블로킹 I/O를 함께 쓰면 가상 스레드가 캐리어 스레드에 고정될 수 있는데, `ReentrantLock`을 사용해 해결할 수 있습니다. 이번 글은 시리즈의 첫 편이고, 다음 편에서는 구체적인 프로파일링 데이터를 다룹니다.

## [Go Naming Conventions: A Practical Guide](https://www.alexedwards.net/blog/go-naming-conventions)

Alex Edwards는 Go의 이름 짓기 관례를 체계적으로 정리합니다. 식별자에 적용되는 필수 규칙은 세 가지입니다. 유니코드 문자, 숫자, 밑줄만 쓸 수 있고 숫자로 시작할 수 없으며 키워드와 같아서는 안 됩니다. 첫 글자가 다른 패키지의 접근 가능 여부를 결정하므로, Go에서는 비공개 식별자에 `camelCase`, 공개 식별자에 `PascalCase`를 사용합니다. `snake_case`는 거의 쓰지 않습니다. 약어는 모두 대문자 또는 모두 소문자로 쓰는 것이 관례입니다. `apiKey`와 `APIKey`는 모두 관례에 맞고, `ApiKey`도 문법상 유효하지만 관례에서는 벗어납니다. 같은 이유로 `userId`보다는 `userID`를 씁니다.

이름 길이의 기준은 선언부에서 얼마나 멀리 쓰이는가입니다. 짧은 루프 안에서 쓰는 변수는 한 글자면 충분할 수 있고, 넓은 범위에서 쓰는 변수는 의미를 충분히 드러내는 이름이 필요합니다. 저자는 이름에 자료형을 넣거나 내장 함수 및 `json`, `log` 같은 표준 라이브러리 패키지와 이름이 겹치는 일을 피하라고 권합니다. 식별자는 기본적으로 비공개로 두고 꼭 필요할 때만 공개합니다. 저자가 인용한 The Pragmatic Programmer의 조언대로, 밖으로 내보내는 것이 적을수록 패키지 내부를 리팩터링하기 쉽습니다. 패키지 이름은 짧은 소문자로 짓고 구분 기호를 쓰지 않습니다(`order_manager` 대신 `ordermanager`). `vendor`, `testdata`, `internal`처럼 특별한 의미가 있는 이름도 피합니다.

## [samber/cc-skills-golang: 🧑‍🎨 A collection of Golang agentic skills that works](https://github.com/samber/cc-skills-golang)

Claude Code, Codex, Cursor, Copilot, Gemini CLI, Antigravity 등 여러 AI 코딩 도우미에서 쓸 수 있는 Go 전용 스킬 모음입니다. 각 스킬은 재사용 가능한 지침을 담고 있으며 필요할 때만 불러오므로 에이전트의 컨텍스트를 불필요하게 늘리지 않습니다. 저자는 자신의 Go 커밋을 기반으로 Claude Code에서 프로젝트를 시작한 뒤, 사람의 손으로 다듬고 테스트하고 다시 만들었습니다. AI가 혼자 만들어 낸 스킬은 쓸모없다는 것이 저자의 솔직한 평가입니다.

스킬은 코딩 스타일, 이름 짓기, 자료구조, 데이터베이스, 디자인 패턴, 문서화, 오류 처리, 관측 가능성, 성능, 벤치마킹, 보안, 테스트를 다룹니다. 서로 참조할 수 있는 작은 단위로 나뉘며, 예를 들어 오류를 기록하는 규칙은 `golang-observability`가 아닌 `golang-error-handling`에 있습니다. 각 스킬에는 사용하지 않았을 때보다 오류가 얼마나 줄었는지 측정한 수치가 붙습니다. 코딩 스타일은 약 40%, 문서화는 53%였습니다. `skills` CLI나 Claude Code 플러그인 마켓플레이스에서 설치하거나, 도구별 스킬 검색 디렉터리에 직접 복사할 수 있습니다.

## [Small Programming Tricks](https://will-keleher.com/posts/small-programming-tricks-matter/)

Will Keleher는 엔지니어 생산성의 상당 부분이 ‘작은 지식 조각’을 쌓는 데서 나온다고 봅니다. 깊은 배경지식 없이도 일상 작업을 당장 빠르게 해 주는 요령입니다. Ctrl+R과 `fzf`로 명령 이력을 퍼지 검색하거나 더 강력한 기능이 필요할 때 `atuin`을 쓸 수 있습니다. 데이터베이스에서는 `FROM` 없이 `SELECT`를 실행해 함수를 빠르게 시험하고 `EXPLAIN ANALYZE`로 쿼리를 최적화할 수 있습니다. 정규식에서는 `\b`로 단어 경계를 지정합니다. ‘git pickaxe’라 불리는 `git log -S`로 문자열을 추가하거나 제거한 커밋을 찾고, `git checkout -`로 직전에 체크아웃했던 브랜치나 위치로 돌아갈 수 있습니다. 이 명령은 커밋 하나를 거슬러 올라가는 기능과 다릅니다.

저자는 `Array.flatMap`, `Object.entries`, `Promise.withResolvers` 같은 최신 JavaScript 기능도 언급합니다. `grep` 대신 `ripgrep`을 쓰고, 여러 `find` 명령 대신 `**/*.md` 같은 글로브 패턴을 쓰는 것도 권합니다. 회사 안에서는 ‘이 문제를 디버깅하려면 어떤 데이터 소스를 봐야 하는가’, ‘누가 이 분야를 잘 아는가’ 같은 지식이 더 큰 가치를 지닙니다. 저자는 이전 직장에서 Slack에 매일 팁 하나를 공유했습니다. 하루 하나면 부담을 주지 않으면서도 충분히 도움이 된다고 보고, 경험 많은 엔지니어들에게 같은 방식을 제안합니다.

## [Shell Tricks That Actually Make Life Easier (And Save Your Sanity)](https://blog.hofstede.it/shell-tricks-that-actually-make-life-easier-and-save-your-sanity/)

Christian Hofstede-Kuhn은 개발자들이 `ls`, `cd`, `grep`에 익숙해진 뒤 놓치기 쉬운 터미널 단축키와 요령을 정리합니다. 셸과 설정에 따라 Emacs 방식의 줄 편집 단축키를 쓸 수 있습니다. Ctrl+W는 단어 하나를 지우고, Ctrl+U와 Ctrl+K는 커서 앞이나 뒤의 줄 내용을 잘라내며, Ctrl+Y는 잘라낸 내용을 다시 붙여 넣습니다. Ctrl+A와 Ctrl+E는 줄의 처음과 끝으로 이동합니다. `cd -`로 두 디렉터리 사이를 오가고 `pushd`와 `popd`로 디렉터리 스택을 관리할 수 있습니다. `set -e`와 `set -u`는 오류를 발견하는 데 도움이 되지만 예외가 있어 명시적인 오류 처리가 여전히 필요합니다. `pushd`와 `popd`도 POSIX sh에는 포함되지 않습니다.

두 번째 부분은 Bash와 Zsh에 관한 내용입니다. Ctrl+R로 이력을 검색하고, 긴 명령을 작성할 때는 Ctrl+X를 누른 뒤 Ctrl+E로 편집기를 엽니다. 중괄호 확장을 이용한 `cp file{,.bak}`로 빠르게 백업하거나 `mkdir -p project/{src,tests,docs}`로 디렉터리 여러 개를 한 번에 만들 수 있습니다. `diff <(sort file1) <(sort file2)`처럼 프로세스 치환을 쓰고, `disown`으로 셸에서 프로세스를 분리하는 방법도 소개합니다. 다 외울 필요는 없습니다. 저자는 요령 하나를 골라 일주일 동안 의식적으로 써 본 뒤 다음 것으로 넘어가라고 권합니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
