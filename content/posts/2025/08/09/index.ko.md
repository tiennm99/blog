---
title: "Newsletter #50"
date: 2025-08-09
tags: ["AI-Assisted", "AI Coding", "Claude Code", "Java", "Concurrency", "System Design", "Event-Driven-Architecture"]
categories: ["Newsletter"]
---

*Newsletter #50을 즐겨 주세요.*

## [There is No Memory Safety Without Thread Safety](https://www.ralfj.de/blog/2025/07/24/memory-safety.html)

ETH 취리히에서 프로그래밍 언어 이론을 연구하는 Ralf Jung은 ‘안전성’을 메모리 안전성과 스레드 안전성 등으로 나누는 것이 별로 유용하지 않다고 말합니다. 실제로 필요한 속성은 프로그램이 정의되지 않은 동작(undefined behavior, UB)에 빠지지 않는 것, 즉 프로그램이 언어 자체의 규칙을 깨뜨릴 수 없는 것입니다. 예로 저자는 unsafe 연산을 전혀 사용하지 않는데도 0x2a(10진수 42) 주소에서 세그멘테이션 오류를 일으키는 Go 프로그램을 보여 줍니다. Go는 인터페이스 값을 데이터 포인터와 vtable 포인터의 쌍으로 저장하며 두 값을 별도 명령으로 기록합니다. 다른 스레드가 두 쓰기의 중간 상태를 읽으면 메서드를 잘못 호출해 정수를 포인터로 취급할 수 있습니다.

다른 언어들은 이를 막기 위해 두 가지 접근법 중 하나를 택합니다. Java, C#, OCaml, JavaScript, WebAssembly는 성능 비용을 감수하고 데이터 경쟁이 있는 프로그램에서도 언어의 불변 조건을 지킵니다. Rust와 최근의 Swift는 강력한 타입 시스템으로 컴파일 단계에서 데이터 경쟁을 배제합니다. 저자에 따르면 Go는 어느 쪽도 택하지 않았으므로 엄밀히 말해 메모리 안전한 언어가 아닙니다. 다만 실제로 Go는 C보다 안전한 언어에 훨씬 가깝습니다. 이 글은 특히 동시성 프로그램을 작성할 때 언어가 무엇을 보장하는지 이해하는 데 도움이 됩니다.

## [I Know When You're Vibe Coding](https://alexkondov.com/i-know-when-youre-vibe-coding/)

Alex Kondov에게 중요한 것은 코드를 직접 작성했는지, 포럼에서 복사했는지, LLM이 생성했는지가 아닙니다. 프로젝트에 병합된 코드가 올바른 결과를 내고, 다음 분기에도 동료들이 이해하고 수정할 수 있느냐가 중요합니다. 그러나 요즘 그는 LLM이 작성한 코드를 금방 알아봅니다. 반복되는 주석 때문이 아니라 팀원이라면 누구도 그렇게 작성하지 않을 방식이기 때문입니다. 이미 데이터 요청 라이브러리가 있는데도 모든 경계 사례를 처리하는 HTTP 호출 코드를 직접 쓰거나, 다른 모듈에 있는 유틸리티 함수를 다시 작성하거나, 모듈별 설정을 두고 전역 설정을 고치거나, 함수형 스타일을 따르는 프로젝트 한가운데에 클래스를 만드는 식입니다. 코드는 실행되고 명확하며 테스트도 있지만 팀이 합의한 관례를 무시합니다.

저자는 줄이 길어지자 서두르다가 커피를 쏟는 신입 바리스타를 예로 듭니다. 손님은 조금 더 기다리더라도 맛있는 커피를 원합니다. 속도가 최고의 미덕은 아니며, 소프트웨어의 진짜 어려움은 수년 동안 유지보수하는 데 있습니다. 저자는 프롬프트를 개선하고 요구 사항을 명확히 설명하며, 어떤 라이브러리를 쓸지 지정하고 모델이 따를 예제를 주라고 조언합니다. 파일은 작게 유지하고 기존 원칙도 따릅니다. 코드가 유지보수하기 쉬울지를 모델의 가중치에 맡기지 말아야 한다는 뜻입니다.

## [The 7 Most Influential Papers in Computer Science History](https://terriblesoftware.org/2025/01/22/the-7-most-influential-papers-in-computer-science-history/)

Terrible Software는 오늘날 기술에 가장 큰 영향을 준 논문 일곱 편을 주관적으로 골라 시간순으로 소개합니다. 첫 번째는 Alan Turing의 「On Computable Numbers」(1936)입니다. 튜링 기계로 기계가 계산할 수 있는 것과 없는 것을 규정했습니다. 이어 Claude Shannon의 「A Mathematical Theory of Communication」(1948)이 데이터 압축과 오류 정정 코드의 토대인 정보 이론을 열었습니다. 1970년 Edgar F. Codd가 소개한 관계형 모델은 SQL과 관계형 데이터베이스로 이어졌습니다. 1971년 Stephen Cook은 SAT 문제가 NP-완전임을 증명해 문제의 난도를 논의할 공통 언어를 마련했습니다.

나머지 세 편은 인터넷과 관련됩니다. Vinton Cerf와 Robert Kahn의 TCP 프로토콜(1974)은 개별 네트워크를 연결해 전 세계 네트워크를 이뤘습니다. Tim Berners-Lee의 「Information Management: A Proposal」(1989)은 하이퍼링크, URL, HTTP를 갖춘 월드 와이드 웹의 토대를 놓았습니다. Sergey Brin과 Larry Page의 1998년 논문은 링크 하나를 신임표 하나처럼 취급하는 PageRank를 소개했고, 이는 Google의 기반이 됐습니다. 목록에 아깝게 들지 못한 다섯 편으로 John McCarthy의 Lisp 논문, Dijkstra의 「Go To Statement Considered Harmful」, Leslie Lamport의 논리 시계 논문, Fred Brooks의 「No Silver Bullet」, 「Attention Is All You Need」도 언급합니다. 새 기술이 쏟아지는 와중에도 그 토대를 이해하는 것이 중요하다는 이야기입니다.

## [Programming Vehicles in Games](https://wassimulator.com/blog/programming/programming_vehicles_in_games.html)

Wassim(Wassimulator)은 Better Software Conference에서 발표한 내용을 바탕으로 게임 속 탈것을 프로그래밍하는 기본 원칙을 소개합니다. 출발점은 게임이 물리 엔진 자체가 아니라 경험이라는 점입니다. Mario Kart와 iRacing은 모두 탈것을 다루지만 목표로 삼는 감각이 크게 다르므로, 먼저 어떤 경험을 줄지 물어야 합니다. 저자의 첫 게임 AV-Racer는 요령과 ‘매직 넘버’에 전적으로 의존했습니다. 충분히 재미있었지만 경계 사례에서 무너졌습니다. 현실을 어떤 형태로 바꾸는지 이해해야 그 변형을 설득력 있게 구현할 수 있다는 교훈입니다.

저자가 제안한 모델은 피드백 루프로 연결된 세 요소로 이루어집니다. 엔진과 변속기는 회전수에 따른 토크를 구하고, 바퀴와 타이어는 노면과 타이어 사이의 상호작용력을 만들어 내며, 차체는 게임 물리 엔진의 강체로 모델링합니다. 엔진 회전수와 바퀴의 회전 속도는 프레임마다 순서대로 푸는 두 미분방정식을 통해 평형을 이루는 방향으로 영향을 주고받습니다. 타이어의 종방향 힘은 슬립률(slip ratio)에, 횡방향 힘은 슬립각(slip angle)에 따라 달라지고, 둘 다 Hans Pacejka의 ‘Magic Formula’로 계산할 수 있습니다. 타이어의 접지력은 한정돼 있어 차가 급제동하면서 동시에 최대한 급하게 회전할 수는 없습니다. 타이어 모델이 정확하면 언더스티어와 오버스티어도 별도로 코딩하지 않아도 나타납니다.

## [Periodic Table of System Design Principles](https://github.com/jarulraj/periodic-table)

Georgia Tech의 Joy Arulraj는 컴퓨터 시스템 설계 원칙을 정리한 ‘주기율표’를 제안합니다. 시스템 설계를 데이터베이스, 운영체제, 컴퓨터 아키텍처처럼 분야별로 가르치면, 분야마다 용어가 달라 같은 원칙도 다른 모습으로 나타납니다. 예를 들어 성능을 얻기 위해 일관성을 완화하는 선택은 데이터베이스의 격리 수준, 하드웨어의 약한 메모리 순서, 분산 시스템의 최종 일관성 프로토콜에 두루 보입니다. 입문자는 그래서 같은 절충을 분야마다 다시 배워야 합니다.

저자는 영향력 있는 논문 100편 이상에서 두 가지 조건을 충족하는 원칙 40여 개를 추렸습니다. 특정 기술에 얽매이지 않을 만큼 추상적이고, 여러 분야에서 반복해 등장할 만큼 일반적이어야 합니다. 원칙은 구조, 효율, 의미론, 분산, 신뢰성, 보안 등 여덟 그룹으로 분류되며, 합성 가능성은 ‘Co’, 낙관적 설계는 ‘Op’처럼 짧은 기호를 갖습니다. 이 표는 구체적인 메커니즘보다 설계 의도에 초점을 맞춥니다. 학생은 일관된 개념 지도를 그릴 수 있고, 연구자는 자기 기여를 더 정확하게 설명할 수 있으며, 엔지니어는 분야를 넘어 설계 선택을 더 명확히 논의할 수 있습니다.

## [Curing Your AI 10x Engineer Imposter Syndrome](https://colton.dev/blog/curing-your-ai-10x-engineer-imposter-syndrome/)

Colton은 소셜 미디어에서 AI를 쓰는 엔지니어가 10~100배 생산적이라는 주장을 계속 접하며 불안했던 시기를 돌아봅니다. Claude Code, Cursor, Roo Code, Zed를 본격적으로 써 본 결과, 그에게 AI는 그저 ‘괜찮은’ 수준이었습니다. 특히 React의 상용구 코드는 잘 쓰지만 프로젝트의 관례를 잘 따르지 못하고, 존재하지 않는 라이브러리를 지어내며, 큰 프로젝트의 맥락을 다루기 어려워합니다. 생산성이 10배라는 말을 그대로 계산하면 한 분기의 일을 약 1주 반 만에 끝내야 합니다. 제품 구상, 코드 검토, 테스트, 배포까지 모두 10배 빨라져야 하므로 현실적으로 불가능합니다. AI는 일회용 ESLint 규칙 작성처럼 잠깐 작업을 앞당겨 주지만, 그 효과를 전체 작업에 그대로 확대할 수는 없습니다.

저자는 ‘10배’ 주장이 잘못 측정하는 사람, AI에 금전적 이해관계가 있는 사람, 직원에게 불안감을 주려는 상사에게서 나온다고 봅니다. 진짜 ‘10배 엔지니어’가 있다면 불필요한 일을 막을 줄 아는 사람입니다. AI는 이 일에 거의 도움이 되지 않고 오히려 과하게 일하도록 부추기기도 합니다. 일을 더 재미있게 하려고 생산성을 조금 양보해도 괜찮다고 말합니다. 싫어하는 방식으로 일하도록 자신을 몰아붙이면 번아웃에 이를 뿐입니다. 뒤처지고 있는 게 아니니 자신을 믿고, 이미 충분히 잘하고 있다는 걸 기억하며, LinkedIn은 조금 덜 보라는 결론입니다.

## [Demystifying Claude Code Hooks](https://www.brethorsting.com/blog/2025/08/demystifying-claude-code-hooks/)

개발 경력 20년의 Aaron Brethorst는 Claude Code 훅 공식 문서가 이해하기 어려워, Rails 프로젝트에서 커밋할 때마다 RuboCop과 RSpec을 실행하는 예를 들어 핵심 개념 세 가지를 설명합니다. 첫째, 전역 동작은 `~/.claude/settings.json`에 설정하되 필요한 경우에만 쓰고, 프로젝트별 설정은 `.claude/settings.json`에 둡니다. 프로젝트 설정을 저장소에 두면 팀원 모두가 같은 검사를 수행합니다. 둘째, 파일 수정 동작을 모두 포착하려면 정규식 `"Edit|MultiEdit|Write"`를 씁니다. 셋째, 유지보수하기 힘든 Bash 한 줄에 로직을 넣기보다 `claude-hooks` 같은 별도 디렉터리에 스크립트를 둡니다. 아래의 훅은 환경 변수 `$CLAUDE_TOOL_INPUT`에서 실행할 도구를 설명하는 JSON 문자열을 읽고, `jq`로 `command` 필드를 꺼내 `git commit`으로 시작하는 명령에만 검사 스크립트를 호출합니다. 현재 Claude Code 문서는 훅이 표준 입력으로 JSON을 받는다고 설명합니다.

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Bash",
        "hooks": [
          {
            "type": "command",
            "command": "if echo \"$CLAUDE_TOOL_INPUT\" | jq -r '.command' | grep -q '^git commit'; then ./claude-hooks/precommit.sh; fi",
            "timeout": 180
          }
        ]
      }
    ]
  }
}
```

저자는 디버깅 요령도 소개합니다. PostToolUse 훅에서 입력 JSON 전체를 파일에 기록해 Claude가 어떤 데이터를 전달하는지 살펴보고, `/hooks` 명령으로 설정을 확인하거나 수정합니다. 훅을 쓰면 Claude Code가 도우미에서 개발 흐름을 조율하는 도구로 바뀌고, 소스 코드와 함께 팀 전체에서 일관되게 적용할 품질 검사도 관리할 수 있다는 설명입니다.

## [What the Hell is GetOpaque in Java](https://mlangc.github.io/java/concurrency/2025/08/03/what-the-hell-is-get-opaque.html)

이 글은 Java VarHandle의 `getOpaque()`와 `setOpaque()`를 설명합니다. 문서가 간략한 API라서 Javadoc은 이 연산들이 변수를 ‘프로그램 순서대로, 다른 스레드에 대해서는 메모리 순서 효과를 보장하지 않고’ 접근한다고만 적고 있습니다. 풀어서 말하면 같은 변수에 대한 opaque 연산끼리는 순서가 바뀌지 않지만, 서로 다른 변수에 대한 연산은 재배치될 수 있습니다. 저자는 ARM 기반 Google Axion 가상 머신에서 JCStress 테스트로 이를 보여 줍니다. `a`에 먼저 썼는데도 읽는 스레드가 `a`의 새 값보다 `b`의 새 값을 먼저 볼 수 있습니다. x86이나 acquire-release 모드에서는 이런 결과가 나타나지 않았습니다. Doug Lea의 설명에 따르면 opaque 모드는 C++과 Rust의 ‘relaxed’ 순서에 해당합니다.

opaque 모드는 기본형 값이나 불변 객체에 대한 참조처럼 단일 값을 스레드 사이에 공유할 때 적합합니다. 작업 스레드에 정지 신호를 보내거나 진행 상황을 알리는 것이 대표적인 예입니다. plain 모드와 달리 JIT가 정지 플래그 확인을 통째로 없애거나 여러 쓰기를 레지스터에서 합치는 최적화를 막습니다. 하지만 final이 아닌 필드를 가진 객체의 참조를 opaque로 공개하면 happens-before 관계가 생기지 않아 안전하지 않습니다. 실험에서 읽는 스레드가 초기화가 덜 된 객체를 보는 경우도 있었습니다. JMH 측정에서도 opaque는 volatile보다 거의 빠르지 않았습니다. 사용할 수는 있어도 많은 상황에서 보장이 지나치게 약하고, 안전하게 쓸 수 있는 경우에도 `volatile`이 대체로 더 나은 선택이라는 결론입니다.

## [How Far Can We Push AI Autonomy in Code Generation?](https://martinfowler.com/articles/pushing-ai-autonomy.html)

Martin Fowler의 사이트에서 Birgitta Böckeler는 사람이 개입하지 않아도 AI가 동작하는 애플리케이션을 만들고 유지보수할 수 있는지 알아본 실험을 소개합니다. 팀은 간단한 Spring Boot CRUD API를 목표로 정하고, Kilo Code에서 주로 Claude Sonnet 3.7과 4를 사용했습니다. 신뢰도를 높이기 위해 널리 쓰는 기술 스택을 선택하고, 역할별 에이전트에게 작업을 나누고, 프롬프트에 코드 예제를 넣고, 참조 애플리케이션을 기준으로 삼고, 생성과 평가를 반복하고, 코드를 모듈로 나눴습니다. 엔티티가 3~5개일 때는 한 번에 약 25~30분이 걸렸고 대체로 동작하는 애플리케이션이 나왔습니다. 엔티티 10개짜리 스키마에서는 4~5시간이 걸렸고 여러 차례 개입해야 했습니다.

개선은 있었지만 결과는 두더지 잡기와 비슷했습니다. 실행할 때마다 새로운 문제가 생겼습니다. AI는 요구하지 않은 기능을 추가하거나 요구 사항에 빠진 값을 임의로 정했고, 땜질식으로 버그를 고치거나 테스트가 실패했는데도 성공했다고 했습니다. SonarQube가 찾아낸 오류도 여럿 남았습니다. 단순한 애플리케이션에 여러 지원 도구를 써도 AI가 사람의 감독 없이 기업용 소프트웨어 코드를 스스로 유지할 준비는 되지 않았다는 결론입니다. 바로 적용할 만한 교훈으로는 재사용 가능한 프롬프트 작성, MCP로 참조 애플리케이션 제공, 정적 분석 활용, 스크립트나 코드모드처럼 결정론적으로 동작하는 도구를 최대한 쓰는 것이 있습니다.

## [Onboarding for Coding Agents](https://www.fuzzycomputer.com/posts/onboarding)

Matt Holden은 수백 줄이던 `CLAUDE.md`를 13줄로 줄인 과정을 설명합니다. AI 도구마다 맥락을 읽는 위치(`.cursor/rules`, `CLAUDE.md`, `AGENTS.md` 등)가 달라, 50년간 널리 쓰였고 특정 도구에 종속되지 않는 README로 모든 맥락을 옮겼습니다. README 하나를 길게 쓰는 대신 `README.md`에는 개요를, `README.<domain>.md`에는 아키텍처, 개발 명령, 디자인 시스템, 테스트 등 영역별 내용을 담습니다. 여기서 핵심은 온보딩입니다. Cursor나 Claude Code의 새 세션은 맥락을 하나도 모르는 새 팀원과 같습니다. 새 엔지니어가 첫 작업 전에 읽었으면 하는 내용을 적어 두고, 에이전트는 세션이 시작되면 `**/README.md`와 `**/README.*.md`를 모두 읽도록 안내합니다.

두 번째는 ‘품질 게이트’입니다. 프롬프트에 규칙을 나열하는 대신 도구로 환경에 제약을 걸고, 타입 검사, 포맷, 린트, 단위 테스트를 전부 통과해야 작업을 끝낼 수 있게 합니다. LLM은 공백을 맞추거나 import를 정렬하는 데 약하지만 도구를 실행하고 통과할 때까지 오류를 고치는 데 능합니다. 그래서 최신 모델은 OODA 루프(관찰, 방향 설정, 결정, 행동)를 스스로 돌릴 수 있습니다. 그는 AI에 환경까지 ‘바이브 코딩’하게 두지 않는다는 원칙도 세웠습니다. 사람이 기술 스택, 라이브러리, 데이터베이스, 디자인 시스템을 정하고, AI는 그 제약 안에서 작업합니다.

## [Why Java is Still Worth Learning in 2025: A Developer's 25-Year Journey](https://foojay.io/today/why-java-is-still-worth-learning-in-2025-a-developers-25-year-journey/)

Markus Westergren은 Java를 의심하던 개발자에서 지지자가 되기까지의 25년을 돌아봅니다. 1999년에 처음 Java를 접했을 때는 어셈블러와 C에 익숙했습니다. 자동 메모리 관리 때문에 Java가 무겁고 미덥지 않다고 여겨 경력 초반 8년 동안 C를 계속 썼습니다. SCJP 6 자격을 준비하면서 Java가 크게 성숙했다는 것을 깨달았고 생각이 바뀌었습니다. 그가 보는 Java의 강점은 인지 부담을 줄이는 방향으로 발전한다는 점입니다. 리스트에 무엇이 들어 있는지 알 수 있게 해 주는 제네릭부터 현대 Java의 레코드, 봉인 인터페이스, switch를 이용한 패턴 매칭, 가상 스레드까지가 그 예입니다. 하위 호환성도 중요합니다. 그가 Java 1.4에서 Java 7로 옮겼던 기업용 앱은 대규모 재작성 없이 지금 Java 21에서 돌아갑니다. 지금 배운 기술을 수년간 활용할 수 있다는 뜻입니다.

Java 생태계는 다양하면서도 무질서하지 않습니다. JDK 배포판에는 Oracle, Azul Zulu, Red Hat, Amazon Corretto가 있고, 프레임워크에는 Spring Boot, Quarkus, Jakarta EE, 빌드 도구에는 Maven과 Gradle이 있습니다. 초보자에게는 Java 17이나 21로 바로 시작해 객체 지향 프로그래밍, 컬렉션, 예외 처리, 동시성의 기초를 익히고, 실제 프로젝트를 만들고, 커뮤니티에 참여하며, Maven, JUnit, Spring Boot에 익숙해지라고 권합니다. 저자에 따르면 2025년의 Java는 정체되지 않는 안정성과 큰 혼란을 일으키지 않는 혁신을 함께 제공합니다.

## [Why You Should Rethink Legacy and Consider Event-Driven Architecture](https://blog.scottlogic.com/2025/08/06/rethink-legacy-consider-event-driven-architecture.html)

Scott Logic의 James Moore는 레거시 시스템을 다시 정의하자고 제안합니다. 관건은 얼마나 오래됐느냐보다 비즈니스의 속도를 떨어뜨리고 있느냐입니다. 현대화는 반사적으로 진행할 일이 아니라 분명한 가치에 근거한 전략적 결정입니다. 오래됐어도 안정적으로 동작하고 예상 가능한 비용으로 수정할 수 있다면 당장 교체할 필요가 없습니다. 전체 재작성은 위험과 비용이 크므로, 기존 시스템을 계속 운영하면서 새 기능을 옆에 구축하는 공존 전략을 택할 수 있습니다.

이벤트 주도 아키텍처(Event-Driven Architecture)로 이 전략을 구현할 수 있습니다. 예를 들어 기존 사용자 등록 시스템이 환영 이메일을 보내지 않는다면, 그 시스템을 직접 고치지 않고 변경 데이터 캡처(CDC) 도구로 데이터베이스를 감시합니다. UserSignedUp 이벤트를 Kafka나 RabbitMQ 같은 큐에 발행하고 새 이메일 서비스가 이를 구독하면, 기존 시스템은 이 과정에 관여하지 않습니다. 이렇게 분리하면 확장과 비동기 병렬 처리가 쉬워지고, 새 서비스의 장애를 핵심 트랜잭션에서 격리하며, 테스트와 관찰도 수월해집니다. 다만 상태가 있거나 결합도가 높은 복잡한 업무 흐름에는 적합하지 않고, 오래된 데이터베이스에는 맞춤형 CDC가 필요할 수 있습니다. 그래도 많은 경우 스트랭글러 피그 패턴으로 기존 핵심을 조금씩 바꾸는 저비용·저위험 경로가 됩니다.

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
