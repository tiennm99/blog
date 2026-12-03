---
title: "Newsletter #62"
date: 2025-12-02
tags: ["AI-Assisted", "Claude Skills", "Environment Variables", "Documentation", "Multi-Core", "Performance", "AI Coding"]
categories: ["Newsletter"]
---

*Newsletter #62를 즐겨 주세요. ~~이 글은 VSCode Chat + OpenRouter + xAI: Grok 4.1 Fast(무료)로 작성했어요.~~*

## [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/)

Simon Willison은 2025년 10월 글에서 Anthropic의 **Claude Skills**를 소개합니다. 모델에 새 기능을 추가하는 간단한 방식입니다. 각 스킬은 모델이 특정 작업을 수행하는 방법을 담은 Markdown 파일과, 필요한 경우 참고 문서와 미리 작성된 스크립트를 넣은 디렉터리입니다. 이 기능의 실용성은 필요한 내용만 불러오는 방식에 있습니다. 세션을 시작하면 Claude는 각 스킬의 YAML frontmatter에 있는 짧은 설명만 읽습니다(스킬당 수십 토큰). 사용자 요청이 관련될 때만 전체 내용을 불러옵니다. Willison은 Skills와 MCP를 비교하는 GIF를 만들려고 **slack-gif-creator** 스킬을 시험했습니다. Claude는 Python의 PIL 라이브러리로 애니메이션을 만드는 스크립트를 작성하고, 스킬에 포함된 검사 함수를 호출해 파일이 Slack의 2MB 한도를 넘지 않는지 확인했습니다. 첫 이미지는 썩 좋지 않았지만 스킬은 쉽게 수정할 수 있었습니다.

Skills는 Claude Code, Codex CLI, Gemini CLI처럼 파일 시스템에 접근하고 명령을 실행할 수 있는 코드 실행 환경에 전적으로 의존합니다. MCP나 ChatGPT Plugins와 가장 크게 다른 점입니다. 저자는 Claude Code가 사실상 범용 에이전트라고 봅니다. 인구 조사 데이터를 구해 SQLite나 DuckDB에 넣고 Parquet 형식으로 공개한 뒤 D3로 시각화하는 방법을 Markdown 디렉터리 하나에 설명하면 데이터 저널리즘 에이전트가 됩니다. MCP는 도구를 설명하는 데만 수만 토큰을 쓰고 프로토콜 사양도 복잡합니다. Skills는 Markdown과 소량의 메타데이터로 이루어져 공유하기 쉽고 다른 모델에서도 쓸 수 있습니다. 이 단순함이 강점입니다.

## [Environment variables are a legacy mess: Let's dive deep into them](https://allvpv.org/haotic-journey-through-envvars/)

환경 변수는 Unix 시절부터 이어진 오래된 인터페이스지만 오늘날에도 애플리케이션에 런타임 매개변수를 전달하는 데 널리 쓰입니다. 네임스페이스나 데이터 타입이 없는 평평한 전역 문자열 사전입니다. `filename`, `argv`, `envp` 세 매개변수를 받는 `execve` 시스템 호출을 통해 부모 프로세스에서 자식 프로세스로 전달됩니다. 대부분의 도구는 기본적으로 환경 전체를 넘기며, 새 환경을 만드는 `login` 같은 몇 가지 예외가 있습니다. 실행이 시작되면 커널은 널 문자로 끝나는 문자열을 스택에 놓고 각 프로그램이 자체 자료 구조로 값을 복사합니다. Bash는 해시 맵 스택을 사용하므로 `local` 변수도 `export`할 수 있습니다. glibc는 동적 배열을 써서 `getenv`와 `putenv`의 복잡도가 선형입니다. Python의 `os.environ`은 C 라이브러리의 `putenv` 함수로 한 방향으로만 동기화합니다.

커널은 형식에 관대해 중복된 이름, `=`가 없는 문자열, 이모지까지 받아들입니다. 페이지 크기가 4KiB인 Linux에서는 문자열 하나가 보통 128KiB로 제한됩니다. 전체 크기는 스택 한도에도 좌우되며 모든 머신에서 2MiB로 고정돼 있지 않습니다. Bash는 중복 항목과 의미 없는 항목을 제거합니다. 이름에 공백이 있는 항목은 Nushell과 Python에서 처리할 수 있으며, Bash도 `invalid_env` 테이블에 보관해 자식 프로세스에 전달합니다. 흔한 인식과 달리 POSIX는 이름에 `=`가 없어야 한다는 조건만 두고, 표준 유틸리티와의 충돌을 피해 소문자를 쓰도록 오히려 권장합니다. 실제 관례에서는 여전히 대문자를 씁니다. 저자는 이름에 `^[A-Z_][A-Z0-9_]*$`를 따르고 값은 UTF-8로 쓰라고 권합니다.

## [Examples are the best documentation](https://rakhim.exotext.com/examples-are-the-best-documentation)

저자는 예제가 가장 유용한 문서 형태라고 봅니다. 문서를 찾아보는 경우의 95%에는 간단한 예제 하나면 충분하지만, 공식 문서에서는 예제를 찾기 어렵습니다. 기술 문서는 흔히 해당 생태계를 이미 잘 아는 사람을 대상으로 씁니다. 개발자는 여러 프로젝트와 언어, 프레임워크를 오가며 그때마다 맥락을 되살려야 합니다. 예를 들어 Python 문서의 시그니처 `max(iterable, /, *, key=None)`를 이해하려면 `*`, `/`, 위치 전용 매개변수, iterable, 키워드 전용 매개변수를 알아야 합니다. 아래 몇 줄의 예제는 가장 흔한 질문에 바로 답해 줍니다.

```
max(4, 6) # → 6
max([1, 2, 3]) # → 3
max(['x', 'y', 'abc'], key=len) # → 'abc'
max([]) # ValueError
max([], default=5) # → 5
```

Clojure 커뮤니티의 clojuredocs.org는 본보기입니다. 사용자가 내장 함수마다 예제를 제공하며, `into`, `spit`, `map`처럼 관련 함수도 함께 사용해 더 실용적인 예제를 만듭니다. 네 가지 유형의 문서를 모두 갖춘 프로젝트는 드뭅니다. 그래서 저자는 자동 생성된 딱딱하고 읽기 어려운 API 참조 문서를 볼까 봐 "Documentation" 링크를 클릭하기를 꺼립니다. 그 대신 튜토리얼을 찾습니다. 단계별 안내보다 예제가 필요하기 때문입니다.

## [Hazardous States and Accidents](https://entropicthoughts.com/hazardous-states-and-accidents)

이 글은 안전이 중요한 시스템에서 **사고**(실제 피해)와 **위험 상태**를 구분하는 기본 개념을 소개합니다. 사고는 시스템이 위험 상태에 있고 불리한 환경 조건도 마주쳤을 때만 발생합니다(H ∧ E ⇔ A). 우리가 제어할 수 있는 것은 환경이 아니라 시스템이므로 안전을 확보하려면 위험 상태를 피해야 합니다. 예를 들어 비행기가 30분도 채 남지 않은 연료로 착륙하면 피해가 없더라도 위험 상태입니다. 날씨가 나빠지는 것만으로도 사고로 이어질 수 있기 때문입니다. 마찬가지로 아이가 넘어지지 않겠다고 장담할 수는 없지만, 아래에서 받아 줄 사람이 없을 때 바위 가장자리에 바짝 서지 않겠다고 약속할 수는 있습니다.

안전 제약을 유지하는 일은 동적 제어 문제입니다. 여러 제어기가 현재 상태에 대한 피드백을 관찰하고, 머릿속 모델로 미래를 예측한 다음, 상태를 조정하는 행동을 취합니다. 세 요소 중 하나라도 부족하면 시스템은 위험 상태에 빠집니다. 행동이 너무 약하거나 과한 경우도 여기에 포함됩니다. 엔진의 FADEC, 조종사, 항공 교통 관제, 규제 기관에 이르기까지 모든 수준에 제어기가 있습니다. 위험 상태는 사고보다 훨씬 예측하기 쉽습니다. 그래서 사고가 날 때까지 기다리기보다 아차 사고도 분석해야 합니다. 항공 업계는 이 일을 잘하지만 소프트웨어 업계는 흔히 놓칩니다.

## [Multi-Core By Default](https://www.dgtlgrove.com/p/multi-core-by-default)

Ryan Fleury는 멀티코어 프로그래밍이 단일 스레드 코드에 끼워 넣는 특수한 기법보다 기본 방식이어야 한다고 주장합니다. 현대 CPU에는 코어가 8개, 16개, 32개, 또는 64개까지 있어 쓰지 않으면 많은 성능을 낭비합니다. "parallel for"나 작업 시스템 같은 익숙한 방식에는 비용이 따릅니다. 커널을 통해 스레드를 만들거나 스레드 풀로 작업을 보내야 하고 작업도 직접 나눠야 합니다. 제어 흐름은 여러 코어와 시점에 흩어져 디버깅하기 어렵고 리소스 수명도 복잡해집니다. 저자는 GPU 셰이더에서 착안해 접근을 뒤집습니다. 여러 스레드("lane")를 미리 띄워 같은 `EntryPoint` 함수를 실행하고, `LaneIdx()`, `LaneCount()`, `LaneSync()`로 작업을 고르게 나눠 배리어로 동기화합니다.

배열의 합을 구할 때 각 레인은 `LaneRange`로 데이터 구간을 받아 개별 합을 계산한 뒤 원자적 연산으로 합산합니다. 파일 읽기나 결과 출력처럼 순서대로 해야 하는 작업은 `if (LaneIdx() == 0)`으로 레인 하나에 맡기고, 결과(예를 들어 버퍼 포인터)는 `LaneSyncU64`로 다른 레인에 공유합니다. 작업량이 고르지 않으면 원자적 카운터로 각 레인이 직접 작업을 가져가게 하거나, 비교 기반 정렬 대신 기수 정렬을 쓰는 등 더 고르게 나눌 수 있는 알고리즘으로 바꿉니다. 이 방식은 필요한 장치가 더 적고, 모든 레인이 동일한 전체 호출 스택을 가지므로 디버깅하기 쉽습니다. 스레드 수만 1로 정하면 단일 코어에서도 실행됩니다. 저자는 디버거를 개발할 때 이 방식을 적용합니다.

## [Vibing a Non-Trivial Ghostty Feature](https://mitchellh.com/writing/non-trivial-vibing)

Mitchell Hashimoto는 에이전트형 코딩 도구 Amp로 Ghostty의 macOS 업데이트를 눈에 띄지 않게 알리는 기능을 개발한 전 과정을 공유합니다. AI를 쓰기 전에 직접 계획을 세웠습니다. 업데이트 프레임워크 Sparkle의 UI를 바꾸고 제목 표시줄에 작은 버튼을 두는 것이었습니다. 첫 세션에서는 에이전트에 계획을 세우고 SwiftUI 화면을 시험 구현해 달라고만 했습니다. 방향은 맞았지만 탭 막대와 충돌하는 버그를 에이전트도 저자도 고치지 못했습니다. 그래서 창 오른쪽 아래에 오버레이를 표시하는 방식으로 바꿨습니다. 제목 표시줄을 숨기는 모드에도 필요한 방식이었습니다. 백엔드에서는 TODO 주석과 함께 함수의 뼈대를 직접 만들어 에이전트가 채우게 했지만 방향이 맞지 않아 그 뼈대를 버렸습니다. 뷰 모델을 태그드 유니언으로 직접 리팩터링한 뒤에야 이후 세션에서 좋은 결과가 나왔습니다.

그는 "오라클"과 함께 계획을 세우고 작업을 작은 부분으로 나눕니다. 정리, 문서 작성, 리팩터링에는 별도 세션을 사용합니다. 시뮬레이션 스크립트로 업데이트 흐름을 시험하고 백엔드와 프런트엔드를 연결하며, 끝에는 항상 더 개선할 점이 있는지 에이전트에게 묻습니다. 일부 코드를 직접 작성하고 병합 전에 직접 꼼꼼히 리뷰하는 일은 필수라고 강조합니다. 자신이 이해하지 못하는 코드는 절대로 출시하지 않습니다. 총 16개 세션에 토큰 비용 15.98달러와 작업 시간 약 8시간이 들었습니다. 저자는 특히 SwiftUI를 다듬을 때 혼자 하는 것보다 빨랐고, 자신이 다른 일을 하는 동안에도 AI가 작업할 수 있었다고 말합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![A Guide to Microservices Architecture for Building Scalable Systems](https://substackcdn.com/image/fetch/$s_!lKZF!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fde422306-ef24-4d81-ac91-cb24ff284706_2250x2624.heic)

*이 조합의 결과는 4~6점 정도로 봐요. 구조가 괜찮고 핵심 내용도 잘 잡았지만 영어 단어를 여전히 많이 써요. VSCode 안에 이미 있어서 내장 기능을 활용할 수 있고, 터미널을 따로 띄우지 않아도 되는 점이 좋아요.*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
