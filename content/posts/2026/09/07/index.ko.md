---
title: "Newsletter #129"
date: 2026-09-07
tags: ["AI-Assisted", "Performance", "Distributed Systems", "Web Development", "Go", "Java", "Developer Culture"]
categories: ["Newsletter"]
---

*Newsletter #129를 즐겨 주세요.*

## [Hacking the Method Name](https://maxxedev.github.io/2026/08/05/hacking-the-method-name.html)

Java에서 CSV를 읽거나 쿼리 결과를 꺼내거나 REST API를 호출할 때 속성 이름이 문자열로 필요하면, 흔히 `"title"`이나 `"author"`를 코드에 직접 써 넣습니다. 오타가 나기 쉽고 컴파일러도 확인하지 않습니다. 글은 `nameOf(Book::title)`처럼 메서드 참조에서 이름을 직접 얻어 코드와 이름을 일치시키는 기법을 소개합니다. 핵심은 Java 8에 도입된 `SerializedLambda`입니다. `Function`과 `Serializable`을 모두 확장하는 함수형 인터페이스 `Getter<T, R>`를 만들면, 이 타입의 메서드 참조를 직렬화할 때 JVM이 메서드 설명을 담은 `SerializedLambda` 객체로 바꿉니다. 사용자 정의 `ObjectOutputStream`에서 `enableReplaceObject(true)`를 켜고 빈 스트림으로 쓰면서 `replaceObject()`를 재정의해 그 객체를 가로챈 뒤, `getImplMethodName()`으로 이름을 읽습니다. `nameOf()`를 바탕으로 `get` 접두사를 제거하는 `beanNameOf()`도 쉽게 만들 수 있습니다.

이 기법이 간결한 건 인자 없는 getter에 한합니다. `save(title, author)`처럼 매개변수가 여럿인 메서드에 적용하려면 `Function2`, `Function3` 같은 직렬화 가능 인터페이스와 대응하는 `nameOf()` 오버로드를 하나씩 만들어야 하므로 반복이 많습니다. 그래서 저자는 이 일을 미리 처리해 둔 `safety-mirror` 라이브러리를 소개합니다. 메서드 이름에 그치지 않고 `java.lang.reflect.Method` 객체를 돌려줍니다.

## [Control the ideas, not the code](https://antirez.com/news/169)

Redis를 만든 antirez는 LLM 시대에 개발자가 AI 코드의 모든 줄을 읽기보다 소프트웨어의 아이디어와 설계를 통제해야 한다고 말합니다. 물론 ‘제품 하나 만들어 줘’라고 한 뒤 다 맡기라는 뜻은 아닙니다. 이유는 세 가지입니다. 매일 생성되는 코드가 너무 많아 모두 검토할 수 없습니다. 하루 5,000줄을 누가 다 읽겠냐는 것입니다. LLM은 국소 최적화에는 능하지만 큰 그림에는 약하므로, 함수 하나하나를 보는 것보다 설계안을 받아 평가하는 편이 빠릅니다. 근무 시간은 여덟 시간뿐인데 코드를 읽느라 시간을 쓰면, 방향을 정하고 기능과 최적화 아이디어를 고민하며 테스트하는 중요한 일이 밀립니다. 전부 자동으로 작성한 DwarfStar도, 그 방식이 통하려면 작동 원리를 깊게 이해하고 가장 좋은 설계를 고를 수 있어야 한다는 사례입니다.

Redis에서는 나중에 손으로 코드를 고칠 사람을 존중해 AI가 생성한 코드를 여전히 검토하지만, 저자는 그 일이 거의 도움이 되지 않는다고 인정합니다. 자유롭게 정할 수 있다면 그 시간을 테스트에 쓰고, 각 자료구조의 아이디어와 설계를 자연어로 기록한 `DESIGN.md`를 LLM에 작성하게 하겠다고 합니다. 아직 스스로 사고 모델을 만들 경험이 부족한 주니어라면 인터프리터, 작은 데이터베이스, 해시 테이블 같은 프로그램을 직접 만들어 보라고 권합니다.

## [Good Tools Are Invisible](https://www.gingerbill.org/article/2026/07/10/good-tools-are-invisible/)

Odin 언어를 만든 gingerBill은 좋은 도구가 ‘보이지 않아야’ 한다고 말합니다. 숙달하면 도구는 뒤로 물러나고 일에만 집중할 수 있어야 합니다. 도구의 결함을 ‘재미있는 퍼즐’로 둔갑시키고, 그것이 훌륭한 도구의 증거인 것처럼 홍보하는 태도를 비판합니다. 예로 vim 사용자는 텍스트 하나를 고치려고 매크로를 짠 이야기를 신나게 하지만, 저자는 Sublime의 다중 커서로 1분 만에 끝냈습니다. 도구를 정체성으로 삼으면 결함을 인정하는 일이 자신에 대한 인정처럼 느껴집니다. 일을 효율적으로 한다고 *느끼는 것*과 실제 효율도 다릅니다. 진짜 기준은 똑똑해진 기분이 아니라 걸린 시간과 실수한 횟수입니다.

저자는 익숙한 논쟁에도 이 생각을 적용합니다. GUI에서 키보드 탐색이 어려우면 개발자가 기능을 구현하지 않은 탓이지 GUI의 본질적 한계는 아닙니다. 현재 한계를 도구의 본질로 여기는 것이 흔한 실수입니다. 극단적인 사용자 설정 문화는 Linux가 데스크톱에서 쉽게 대중화되지 못한 이유 중 하나입니다. 좋은 기본값을 마련하는 것은 개발자의 책임이며, 사용자의 시간을 존중하는 일이기도 합니다. 가파른 학습 곡선은 장점보다 비용입니다. 사용하는 동안 머릿속에서 사라질 수 있다면 어떤 도구를 골라도 됩니다.

## [Mysteries of Telegram DC](https://dev.moe/en/3025)

Coxxs는 Telegram의 데이터센터 다섯 곳(DC1~DC5)을 조사했습니다. DC1과 DC3은 마이애미, DC2와 DC4는 암스테르담, DC5는 싱가포르입니다. 각 계정은 가입할 때 특정 데이터센터에 배정됩니다. 번호나 위치를 바꾼다고 배정이 바뀌지는 않으며 직접 고를 수도 없습니다. 한 통계 봇은 DC2와 DC3에 아무도 없다는 결과를 내놓아 보조 데이터센터라는 추측을 불렀습니다. 저자는 새로 만든 자신의 DC2 계정으로 세 가지 판별법을 비교했습니다. MTProto의 `auth.sendCode` 호출에서 반환된 `PHONE_MIGRATE_2` 오류, 프로필 사진 메타데이터의 `dc_id` 필드, 웹 CDN 도메인을 확인했습니다. 마지막 방법은 틀렸습니다. DC2와 DC3은 같은 지역에 있는 DC4와 DC1의 도메인을 웹 CDN에 쓰기 때문에, DC2 계정은 통계 봇에서 모조리 DC4로 잘못 분류됐습니다.

결론은 DC1, DC2, DC4, DC5가 가입 당시 전화번호의 국가 코드에 따라 배정되고(예를 들어 독일의 +49는 DC2), 모두 사용자가 많다는 것입니다. DC3은 여전히 동작하지만 사용자가 거의 없습니다. 저자는 DC3 계정을 두 개만 찾았습니다. 오래된 사진은 DC3에, 새 사진은 DC1에 있어 2020년쯤 두 계정이 DC1으로 옮겨졌음을 시사합니다. 로그인 방식으로 전 세계 전화번호 1만 개 이상을 확인한 결과에서도 DC3에는 새 사용자가 배정되지 않는 것으로 나타났습니다. 글에는 국가 코드별 데이터센터 표가 있고, Telegram 서버 코드가 공개되지 않아 결론 여럿은 추정이라고 저자는 밝혔습니다.

## [How I use HTMX with Go](https://www.alexedwards.net/blog/how-i-use-htmx-with-go)

Alex Edwards는 적은 양의 JavaScript로 네이티브 앱처럼 부드러운 상호작용을 더하면서도 `html/template`을 이용한 서버 측 HTML 렌더링의 일관성과 안전성을 유지하는 Go와 HTMX 사용법을 소개합니다. 예제는 사용자 목록을 실시간으로 필터링하는 작은 앱입니다. 템플릿은 공통 레이아웃 `base.tmpl`, 각 페이지 콘텐츠가 있는 `pages/`, 재사용할 HTML 조각이 있는 `partials/`로 나뉩니다. 정적 리소스까지 모두 `//go:embed`로 실행 파일에 포함합니다. 핵심인 `htmlRenderer` 타입은 시작할 때 공통 템플릿(기본 틀과 모든 부분 템플릿)을 미리 파싱합니다. `render()`는 그 묶음을 복제하고 해당 페이지의 템플릿을 추가한 뒤 이름이 지정된 템플릿을 실행합니다. 표의 행을 `users:rows`라는 템플릿으로 떼어 두면, 같은 템플릿 파일에서 전체 페이지나 HTMX가 교체할 HTML 조각만 내려줄 수 있습니다.

서버는 `HX-Request: true` 헤더로 HTMX 요청을 구별하고, 중간 캐시가 엉뚱한 내용을 반환하지 않도록 항상 `Vary: HX-Request`를 설정합니다. 뒤로 가기를 눌렀을 때 전체 페이지가 필요하므로 `historyRestoreAsHxRequest`를 `false`로 설정해야 합니다. 일반적인 `3xx` 리디렉션은 브라우저가 HTMX보다 먼저 따라가 버립니다. HTMX에는 `HX-Redirect` 헤더가 붙은 `2xx`를 반환하고, 그 외 요청에는 `3xx`를 유지합니다. 마지막으로 `responseHandling`으로 `4xx`와 `5xx` 오류는 전체 페이지에 표시하고, `422`만 원래 교체 대상에 넣도록 설정할 수 있습니다.

## [Quadrupling code performance with a "useless" if](https://purplesyringa.moe/blog/quadrupling-code-performance-with-a-useless-if/)

purplesyringa는 전용 문자열 압축기를 최적화한 이야기를 들려줍니다. 최적 인코딩 경로를 탐색하는 반복문에는 `j = next_j[i][j]`라는 대입 한 줄뿐이었고, 컴파일하면 `mov` 명령 하나가 됐습니다. 더 빠르게 할 여지가 없어 보였습니다. 최신 프로세서는 명령어 수준 병렬 처리로 반복 사이의 명령어도 동시에 실행할 수 있지만, 서로 의존하는 명령은 동시에 실행하지 못합니다. 이 경우 매번 앞의 반복에서 나온 `j`를 기다려야 하므로 처리량보다 메모리 접근 지연이 속도를 제한합니다. 데이터 블록이 적어 `next_j[i][j]`가 기존 `j`와 같을 때가 많다는 점을 이용해 `if (j != next_j[i][j])`로 대입을 감쌌습니다. CPU가 이 분기가 거의 실행되지 않는다고 예측하면, 반복 사이에 의존성이 없는 경로를 추측 실행합니다. 실제 조건이 참이면 잘못된 결과를 버리고 올바른 `j`로 다시 실행합니다.

컴파일러 관점에서 이 `if`는 불필요하므로 곧바로 최적화로 없어집니다. 조건과 대입이 독립적인 것처럼 보이도록 `volatile` 포인터를 통한 형 변환이 필요했습니다. 이후 독자들이 `[[unlikely]]`나 `__builtin_expect`도 LLVM에서 비슷한 효과가 있음을 발견했습니다. 다만 `volatile`이 더 나은 기계어를 만들었고 GCC에서도 작동했습니다. 합성 벤치마크는 320마이크로초에서 80마이크로초로 줄어 네 배 빨랐습니다. 실제 작업에서는 약 두 배 빨랐으며, 저자는 LLVM의 코드 생성이 최적이 아니었을 가능성을 언급합니다.

## [Reverse Engineering ChatGPT Web: How OpenAI Built for a Billion Users](https://performance.dev/chatgpt)

Dennis Brotzky는 약 10억 명이 쓰는 ChatGPT 웹의 구조를 외부에서 분석합니다. 먼저 눈에 띄는 점은 평범하다는 것입니다. React 19, React Router 7, TanStack Query, Tailwind CSS, Radix UI를 쓰며 자체 제작 프레임워크는 거의 없습니다. 2022년 11월 Next.js로 출시한 뒤, 2024년 Remix로 옮겼고, Remix가 React Router 7에 통합되면서 따라갔습니다. 다양한 기기를 지원하기 위해 Suspense 경계를 둔 스트리밍 서버 렌더링을 사용합니다. 로그아웃 상태의 문서는 압축 후 84KB, 첫 바이트까지 50~65ms였고, 기능 게이트 556개와 설정 144개, 실험 192개를 서버에서 계산해 문서에 삽입합니다. 웹 폰트 대신 시스템 글꼴을 쓰고 CSS를 기능별로 나눕니다. 콘텐츠 해시가 있는 160개 코드 청크의 초기 로드 순서는 ‘사용자가 입력창에 글을 쓸 수 있는가’를 중심으로 짜여 있습니다. 이를 위한 `deferStartupImportsUntilComposerTTFI` 플래그도 있습니다.

답변 영역에 본격적인 기술이 모여 있습니다. 입력창은 ProseMirror 편집기, 코드 블록은 CodeMirror를 사용하며, 수식은 KaTeX로 그리고 스크린 리더용 숨은 MathML 트리를 제공합니다. 페이지를 열 때부터 Cloudflare의 작업 증명과 Sentinel 악용 방지 체계가 백그라운드에서 동작합니다. 로그인하지 않은 방문자에게도 실제 익명 식별자를 주므로 로그인 없이 요청 빈도를 제한할 수 있습니다. 모든 사용자가 조작할 수 있게 되는 시점을 측정합니다. 측정하지 못하면 개선할 수도 없기 때문입니다.

## [Broker-Visible vs Client-Local Parallelism](https://jack-vanlightly.com/blog/2026/6/3/broker-visible-vs-client-local-parallelism)

Kafka Share Groups 시리즈의 번외 글에서 Jack Vanlightly는 share group의 주된 목적이 소비 병렬화가 아니라 로그 위에서 대기열의 동작을 제공하는 것이라고 짚습니다. 더 중요한 질문은 병렬 처리의 단위가 어디에 있느냐입니다. 단위가 소비자 자체라면, 브로커는 각 단위의 프로토콜 상호작용, 관리할 상태, TCP 연결 하나 이상을 보게 됩니다. 반대로 병렬 처리가 클라이언트 내부의 가상 스레드, 비동기 태스크, 운영체제 스레드에서 이뤄지면 브로커에는 보이지 않습니다. 그래서 소비자, 연결, 상태가 훨씬 적어집니다. 이는 Kafka만의 차이가 아니라 모든 메시징 시스템에 해당합니다.

필요한 총 동시 처리량은 메시지 유입률에 평균 처리 시간을 곱해 구합니다. 초당 60,000건, 건당 1초라면 동시에 60,000건을 처리해야 합니다. 각 단위가 순차로 일하는 소비자라면 60,000개가 필요합니다. 처리 시간이 10초면 소비자 600,000개와 100만 개 넘는 TCP 연결이 필요합니다. 주로 I/O를 하고 클라이언트 하나가 1,000건을 동시에 처리할 수 있으면 소비자 60개로도 됩니다. 가상 스레드 관리는 병렬 단위마다 TCP 연결과 메타데이터를 관리하는 것보다 훨씬 저렴합니다. 클라이언트가 복잡해지는 대가는 있지만 이를 돕는 라이브러리가 있습니다.

## [Work Loudly](https://ben.balter.com/2026/07/14/work-loudly/)

Ben Balter는 사무실에서는 자신의 일이 저절로 어느 정도 보인다고 말합니다. 화이트보드 앞에 서 있거나 탕비실에서 동료를 돕는 모습이 눈에 띄기 때문입니다. 원격 근무에서는 이 신호가 사라집니다. 일의 가치는 그대로지만 덜 보이므로, 우호적인 관리자조차 평가 때 무슨 일을 했는지 말하기 어려워집니다. 끝난 뒤 정리해도 사고 과정과 막힌 길처럼 가치 있는 부분은 이미 지나갔습니다. 해법은 ‘일하는 과정을 드러내기’입니다. 착수 전에 이슈를 열고, 접근법이 담긴 풀 리퀘스트 설명을 쓰고, 40% 정도 됐을 때 초안을 공유하고, 개인 메시지 대신 공개 채널에 묻습니다. 자신의 머릿속이나 개인 메시지에만 있다면 아직 충분히 드러내지 않은 것입니다.

저자는 이를 곰이 있는 숲을 걸을 때 다는 방울에 비유합니다. 자랑하려고 울리는 게 아니라 아무도 놀라지 않게 하려는 것입니다. 이해관계자가 결정이 이미 반영된 뒤에야 알게 되면 방어적으로 반응합니다. 일찍 보여 주면 다른 사람이 오류를 찾아 주고, 이미 있는 해법을 알려 주고, 능력 있는 사람도 참여할 수 있습니다. 관리자는 누가 온라인으로 보이는지가 아니라 결과로 평가할 수 있습니다. 마지막 점검은, 자신이 남긴 흔적만으로 관리자가 평가서를 작성할 수 있는가입니다.

## [Building Service Topology at Scale: Architecture, Challenges, and Lessons Learned](https://netflixtechblog.com/building-service-topology-at-scale-architecture-challenges-and-lessons-learned-f4b792f3f0d8)

Netflix 엔지니어링 팀은 서비스 간 의존성을 거의 실시간으로 보여 주는 Service Topology의 개발 과정을 공유합니다. 장애가 나면 더 빨리 디버깅하고 영향 범위를 파악할 수 있습니다. 새벽 3시에 한 시간 전의 지도를 보는 건 ‘고고학’이나 다름없어서, 배치 대신 스트리밍을 택했습니다. 리액티브 스트림의 배압을 써서 하위 계층이 과부하되면 감속 신호를 Kafka 소비자까지 되돌려 보냅니다. 데이터는 유실되는 대신 Kafka에 대기합니다. 네트워크 흐름 로그에는 App A → 로드 밸런서 → App B처럼 개별 구간만 보이므로 파이프라인을 세 층으로 나눴습니다. 첫 층은 5분 단위로 필터링하고 집계합니다. 둘째 층은 같은 중간 구성 요소를 거친 구간이 만나도록 재분배해 App A → App B 관계로 연결합니다. 셋째 층은 메타데이터를 보강해 그래프 데이터베이스에 기록합니다. 계층 간에는 CPU 소모가 큰 gRPC 대신 Server-Sent Events로 통신하고, 머신 수가 바뀌면 일관 해싱으로 부하를 자동 분산합니다.

특히 배울 만한 것은 프로덕션에서 겪은 문제입니다. Kafka 소비자가 몇 시간씩 밀리고, 특정 노드가 다른 노드의 100배 트래픽을 받고, 가비지 컬렉션이 업무 로직보다 많은 CPU를 사용했습니다. 결국 Scala 관례와 달리 자주 실행되는 경로에 가변 자료구조를 써야 했습니다. 팀의 교훈은 규모가 모든 것을 바꾸며, 병목 하나를 고치면 다음 병목이 드러나고, ‘모범 사례’는 출발점이라는 것입니다.

### Bonus

**이미지:**
![MCP vs A2A vs ACP: How AI Agents Actually Talk to Each Other](https://substackcdn.com/image/fetch/$s_!lpxK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff9fb99a2-ec71-476d-a9cb-6c1a43339d90_2484x3002.png)
![LLM vs RAG vs Agent evals](https://substackcdn.com/image/fetch/$s_!LZtJ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6456348c-5d92-4524-8dd6-d75b4dc7feaf_1280x1547.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!ULeT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe81b4572-820e-4790-8861-8efe14f38700_2252x2752.png)
![The Life of a Redis Query](https://substackcdn.com/image/fetch/$s_!6UyI!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9f8ea7bf-2170-4466-92f3-edd7eab11de4_3000x3900.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다.*
