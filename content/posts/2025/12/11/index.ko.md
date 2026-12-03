---
title: "Newsletter #68"
date: 2025-12-11
tags: ["AI-Assisted", "Debugging", "Open Source", "system-performance", "Networking", "JavaScript", "Algorithms"]
categories: ["Newsletter"]
---

*Newsletter #68을 즐겨 주세요. ~~이 글은 [Claude Code](https://github.com/anthropics/claude-code), [Claude Code Router](https://github.com/musistudio/claude-code-router), [iFlow Open Platform](https://platform.iflow.cn), GLM-4.6으로 작성했습니다. 이번에는 CCR이 iFlow Platform의 여러 모델을 쓰도록 설정했습니다.~~*

## [Conscious Debugging: 10 Effective Strategies That Actually Work 🐛](https://thetshaped.dev/p/conscious-debugging-10-effective-debugging-strategies-debug-like-pro)

Petar Ivanov는 디버깅이 운이 아니라 연습할 수 있는 역량이라고 말합니다. 익숙해지면 시간과 노력, 비용을 아끼고 스트레스도 줄일 수 있습니다. 글은 열 가지 전략을 세 그룹으로 나눕니다. 첫째는 준비입니다. 구체적인 단계로 오류를 일관되게 재현하고, 재현 시간을 줄여 더 많은 가설을 검증하며, 코드부터 들여다보기 전에 로그, 세션 기록, 사용자 피드백에서 충분한 맥락을 모읍니다. 마이크로서비스에서는 요청 하나가 여러 서비스를 거쳐 가는 경로를 그리면 시스템의 동작을 더 명확하게 파악할 수 있습니다.

둘째는 적극적인 디버깅 기법입니다. 이진 탐색처럼 의심되는 코드의 절반을 잠시 끄고 오류가 여전히 발생하는지 살피며 범위를 좁힙니다. 디버거에서 중단점을 설정하고 변수를 관찰하고, 고무 오리나 동료에게 코드를 한 줄씩 설명합니다. 과학자처럼 가설을 세우고, 실험하고, 관찰하고, 수정한 뒤 검증합니다. 막히면 시도한 내용을 적어 두고 의식적으로 휴식을 취합니다. AI에 충분한 맥락을 주는 것도 방법입니다. 만능은 아니지만 정보가 충분할 때는 유용한 조력자가 됩니다.

## [The fate of "small" open source](https://nolanlawson.com/2025/11/16/the-fate-of-small-open-source/)

Nolan Lawson은 약 10년 전에 만든 작은 npm 라이브러리 `blob-util`을 돌아봅니다. 지금도 주간 다운로드가 500만 건이 넘습니다. 개발자의 약 80%가 업무에서 AI를 쓰는 상황이라면, 이런 유틸리티는 필요할 때 LLM으로 바로 생성할 수 있습니다. 실제로 Claude에 `Blob`을 `ArrayBuffer`로 바꾸는 함수를 요청하자 자신의 구현과 거의 같은 답이 나왔습니다. 많은 사람이 이를 발전이라고 봅니다. 의존성이 줄고 성능, 유지보수, 공급망 위험을 피할 수 있기 때문입니다. 하지만 저자는 잃은 것도 있다고 말합니다. `blob-util`에는 JavaScript를 효율적으로 사용하는 법을 알려 주려는 의도가 있었고, 사용자를 위한 설명도 함께 제공했습니다. 배움과 이해보다 즉각적인 답을 중시하면, 라이브러리를 쓰고 문제를 설명할 동기도 줄어듭니다.

저자는 작고 단순한 라이브러리의 시대가 끝났다고 결론짓습니다. Node.js와 브라우저가 관련 기능을 내장하면서 이미 쇠퇴했고, LLM이 마지막 쐐기를 박았습니다. 그래도 더 크고 창의적이거나 LLM 학습 데이터에 없는 틈새 분야에서는 오픈소스가 여전히 자리 잡을 수 있습니다. 그의 메모리 누수 탐지 도구 `fuite`와 Dominic Gannaway의 Ripple.js가 그 예입니다. 이런 프로젝트에는 새로운 연구와 창의적인 기술이 필요합니다.

## [Programming Languages in the Age of AI Agents](https://alexn.org/blog/2025/11/16/programming-languages-in-the-age-of-ai-agents/)

Alexandru Nedelcu는 AI 에이전트가 코드를 쓸 때도 언어 선택이 중요할지, 아니면 사람들이 AI가 많이 학습한 몇몇 인기 언어에 몰릴지 묻습니다. Python이 인기가 많아 AI가 잘 쓰고, 그 때문에 더 인기가 높아지는 순환은 실제로 있다고 인정합니다. 그래도 낙관할 이유는 두 가지입니다. 첫째, Scala, Haskell, Rust처럼 표현력이 높은 정적 타입 시스템의 컴파일러는 단위 테스트보다도 빠르게 피드백을 줍니다. AI가 반복해서 올바른 해법에 가까워지고 환각을 줄이는 데 도움이 됩니다. 공개된 예제 코드가 아주 적은 Scala 3 매크로도 AI가 컴파일 오류를 보며 계속 고친 끝에 작성했습니다.

둘째, 사람이 AI 생성 코드를 검토하고 이해할 수 있어야 합니다. 실행해 결과만 보는 것은 지나치게 피상적인 검사입니다. 저자는 팀에 시스템의 동작을 아는 사람이 아무도 없는 ‘이해 부채(comprehension debt)’를 경고하며, 프로그래밍은 사람이 문제에 대한 ‘이론’을 구축하는 과정이라는 Peter Naur의 말을 인용합니다. 코드는 계속 진실의 원천이므로 좋은 코드는 설계 의도와 불변 조건을 명확히 드러내야 합니다. 고수준 언어는 명세의 정보를 잃지 않는 데 도움이 됩니다. 그래서 연역적 추론과 함수형 프로그래밍의 등식 추론은 AI와 작업할 때 더 가치가 있습니다.

## ["Numbers Everyone Should Know" from Jeff Dean](https://brenocon.com/dean_perf.html)

이 페이지는 Google의 Jeff Dean이 정리한 ‘모두가 알아야 할 수치’를 모았습니다. 컴퓨터의 기본 연산에 드는 지연을 보여 주며, 현재 하드웨어의 측정값이 아니라 규모를 감 잡기 위한 과거 추정치입니다. L1 캐시 접근은 약 0.5 ns, L2는 약 7 ns, 분기 예측 실패는 5 ns이며, 뮤텍스 잠금·해제와 주 메모리 접근은 각각 약 100 ns입니다. Zippy로 1 KB를 압축하거나 1 Gbps 네트워크로 1 KB를 전송하면 약 10,000 ns(0.01 ms)가 걸립니다. 메모리에서 1 MB를 순차적으로 읽는 데 0.25 ms, 같은 데이터 센터 안을 왕복하는 데 0.5 ms가 듭니다. 디스크 탐색은 10 ms, 디스크에서 1 MB를 순차적으로 읽는 데 30 ms, 캘리포니아에서 네덜란드로 패킷을 보내 왕복하는 데 150 ms가 걸립니다.

이 표의 가치는 절대값보다 연산 사이의 규모 차이에 있습니다. 주 메모리는 L1보다 약 200배 느리고, 디스크 탐색은 L1 접근보다 수천만 배 느립니다. 개발 경력 초기에 이 차이를 알아 두면 설계 단계에서 성능을 빠르게 어림하고, 왜 캐시를 활용하고 불필요한 I/O를 줄여야 하는지 이해하며, 분산 시스템과 대용량 데이터 처리에서 흔한 성능 함정을 피할 수 있습니다.

## [The Internet is Cool. Thank you, TCP](https://cefboud.com/posts/tcp-deep-dive-internals/)

Moncef Abboud는 TCP가 HTTP, SMTP, SSH의 토대이자 인터넷의 ‘일꾼’인 이유를 설명합니다. 네트워크는 신뢰할 수 없어 패킷이 유실되거나, 손상되거나, 중복되거나, 순서가 바뀔 수 있습니다. IP는 건물 주소처럼 올바른 컴퓨터까지 전달하고, 전송 계층은 호수에 해당하는 포트로 올바른 프로세스에 전달합니다. TCP는 연결 양끝에서 재전송과 체크섬 등 여러 작업을 맡습니다. 그 덕분에 중간 라우터는 단순하게 유지되고 개발자도 이런 처리를 직접 할 필요가 없습니다. 흐름 제어의 윈도 필드는 수신 버퍼에 남은 공간을 송신 측에 알려 줍니다. 혼잡 제어는 조사 대상 회선의 처리량이 초당 40비트까지 내려간 1986년 혼잡 붕괴를 계기로 등장했습니다.

실습에서는 C로 클라이언트가 보낸 내용을 돌려주는 TCP 서버를 만든 뒤, `curl`이 HTTP라고 받아들이는 간단한 모의 서버를 작성해 버클리 소켓 함수 `socket`, `bind`, `listen`, `accept`, `send`, `recv`를 보여 줍니다. 저자는 TCP 세그먼트 구조도 살펴봅니다. 각 연결을 식별하는 다섯 값은 프로토콜, 출발지 IP와 포트, 목적지 IP와 포트입니다. SYN → SYN-ACK → ACK의 세 단계 핸드셰이크로 연결을 열고 FIN 또는 RST로 닫습니다. 시퀀스 번호와 확인 응답 번호는 데이터가 빠지지 않고 순서대로 전달되도록 돕습니다.

## [Myths Programmers Believe about CPU Caches](https://software.rajivprab.com/2018/04/29/myths-programmers-believe-about-cpu-caches/)

Intel과 Sun에서 캐시 작업을 했던 저자는 흔한 오해에 반박합니다. 코어마다 자체 캐시에 다른 오래된 값을 가질 수 있어 동시성 프로그래밍이 어렵고, Java의 `volatile`은 주 메모리에 직접 읽고 쓰게 한다는 주장입니다. 실제로 최신 x86 CPU의 캐시는 MESI 같은 일관성 프로토콜을 통해 하드웨어에서 일치하도록 관리됩니다. 각 캐시 라인에는 Modified, Exclusive, Shared, Invalid 중 하나의 상태가 있습니다. `volatile`이 매번 RAM에 접근한다면 약 200배 느리겠지만, 실제 `volatile` 읽기 한 번은 L1 접근만큼 저렴할 수 있습니다.

그런데도 `volatile`과 원자적 연산이 필요한 이유는 CPU 레지스터의 데이터는 서로 동기화되지 않고, 컴파일러가 단일 스레드를 가정해 값을 레지스터에 보관하거나 명령 순서를 바꿀 수 있기 때문입니다. Java에서는 `volatile` 쓰기와 같은 변수에서 뒤이어 일어나는 읽기 사이에 happens-before 관계가 성립합니다. 이 보장은 컴파일러와 메모리 순서 양쪽에 걸쳐 있습니다. 캐시 라인 하나의 일관성만으로는 모든 스레드가 여러 변수의 변경을 같은 순서로 본다는 보장이 생기지 않습니다. 이를 오해하면 단일 코어 시스템에는 경쟁 조건이 없다고 믿는 등 잘못된 설계를 할 수 있습니다. 저자는 캐시 일관성의 원리가 분산 시스템과 데이터베이스 격리 수준에도 직접 적용된다고 봅니다.

## [Why NaN !== NaN in JavaScript (and the IEEE 754 story behind it)](https://pzarycki.com/en/posts/js-nan/)

JavaScript에서 `typeof NaN`은 `"number"`를 반환합니다. 덧셈, 뺄셈, `Math.max` 등 많은 연산이 `NaN`을 전파하지만 모든 연산이 그러지는 않습니다. 저자는 Firefox와 V8 소스에서 두 엔진 모두 C++ 표준 라이브러리의 `std::isnan`을 사용한다는 사실을 발견했습니다. `NaN`은 JavaScript가 만들어 낸 것이 아니라 1985년 IEEE 754 부동소수점 표준에서 온 개념이라는 단서입니다. 같은 예제를 C로 쓰면 결과도 같습니다. `x`가 `NaN`이면 `x != x`는 참입니다. 어셈블리에서는 x86의 `ucomisd` 명령으로 CPU가 비교를 직접 수행합니다. 즉 `NaN !== NaN`은 언어의 버그가 아닌 하드웨어 수준에서 의도된 동작입니다.

IEEE 754 이전에는 하드웨어 제조사마다 산술 오류를 다르게 처리했습니다. `0/0` 같은 계산으로 프로그램이 갑자기 멈추고, 코드를 다른 플랫폼으로 옮기기도 어려웠습니다. 비행 제어 시스템에서 그런 일이 일어난다고 상상해 보라는 것이 저자의 예입니다. `NaN`은 계산 과정에 전파돼, 개발자가 매 단계에서 오류를 검사하는 대신 마지막에 한 번 확인할 수 있게 합니다. 값이 NaN인지 신뢰할 수 있게 판단하려면 `Number.isNaN()`이나 `x !== x`를 사용합니다.

## [Towards interplanetary QUIC traffic](https://ochagavia.nl/blog/towards-interplanetary-quic-traffic/)

Adolfo Ochagavía는 TCP를 대체하는 경우가 많은 신뢰성 있는 전송 프로토콜 QUIC을 심우주에서 쓸 수 있음을 입증하려 한 컨설팅 프로젝트를 소개합니다. 한 예는 지구와 화성 탐사차 사이의 통신입니다. 신호가 편도 3~23분 걸리고, 행성 궤도를 도는 위성을 거쳐야 해 연결도 자주 끊깁니다. 기본 설정에서는 연결을 맺기도 전에 QUIC의 대기 시간이 끝납니다. 문제는 프로토콜 자체보다 지상 인터넷에 맞춘 설정입니다. QUIC에서는 초기 왕복 시간 추정치, 유휴 상태의 타임아웃, 혼잡 제어 알고리즘 등을 세밀하게 조정할 수 있습니다. 반면 TCP는 적합하지 않다는 평가를 받았습니다.

실제 지연을 재현한 가상 머신 네트워크에서 시험하려면 화성 왕복에 최대 46분이 걸려 매우 느렸습니다. 저자는 클라이언트와 서버를 한 프로세스에서 실행하고 자체 시뮬레이션 네트워크로 통신시킨 뒤, Tokio 런타임의 자동 시간 건너뛰기 기능을 켰습니다. Rust의 대표 QUIC 라이브러리 Quinn이 모듈형으로 설계된 덕분에 구성이 잘 맞았습니다. 테스트는 거의 즉시 끝나고, 같은 매개변수로 언제나 같은 결과를 얻습니다. 양쪽은 Wireshark에서 분석할 수 있도록 패킷을 `.pcap` 파일로 기록합니다. 현재 화성 사진은 CFDP로 전송되지만, 몇 년 뒤에는 QUIC이 답이 될 수도 있습니다.

## [Bloom filters: the niche trick behind a 16× faster API](https://incident.io/blog/bloom-filters)

incident.io 팀은 경보 필터링 API의 P95 지연을 5초에서 0.3초로 낮춘 방법을 공유합니다. 경보는 PostgreSQL에 저장되며, ‘team’이나 ‘feature’ 같은 고객별 속성은 JSONB 열에 있습니다. 기존 알고리즘은 한 번에 500행을 가져와 JSONB를 Go 구조체로 역직렬화하고, 메모리에서 필터링해 결과 한 페이지가 찰 때까지 반복했습니다. 경보가 수백만 건인 대형 고객에서는 많은 데이터를 읽고 디코딩해야 했습니다. 팀은 Postgres의 `jsonb`에 대한 표준 해법인 GIN 인덱스와, 원소가 ‘확실히 없음’ 또는 ‘있을 수 있음’을 알려 주는 확률적 자료구조 블룸 필터를 검토했습니다.

GIN 인덱스가 디스크와 메모리에서 커지고 쓰기 비용이 높을 수 있어 블룸 필터를 선택했습니다. 각 경보의 속성값을 `bit(512)` 비트열에 해시로 기록했습니다. 이 크기는 팀이 다루는 속성 규모에서 거짓 양성률을 약 1%로 맞추기 위한 것입니다. 조회 시 Postgres의 비트 AND 연산(`bitmap & bitmask == bitmask`)만으로 일치하지 않는 행을 많이 걸러냅니다. 이 검사를 통과한 행은 거짓 양성을 제거하기 위해 정확한 비교를 거칩니다. 시간순 정렬이 가능한 ULID를 활용해 필수 시간 필터(기본 30일)까지 적용하자, 큰 조직에서도 성능이 안정적이었습니다. 때로는 널리 쓰이지 않는 컴퓨터 과학 기법이 표준 해법보다 효과적이라는 교훈입니다.

## [making things true](https://threadreaderapp.com/thread/1990057444253241545.html)

Ryo Lu는 이 연재 게시물에서 디자인이 색을 고르고 화면을 다듬는 미적 작업에 그치지 않는다고 말합니다. 겉모습 아래의 구조를 이해하고, 복잡한 것을 기본 요소로 나눠 관계를 파악한 다음, 더 단순하고 강력하게 다시 조합하는 일입니다. Notion 팀은 메모나 작업 관리 앱을 하나 더 만드는 대신 블록, 데이터베이스, 뷰, 관계라는 소프트웨어의 ‘원자’를 찾았습니다. 이 관점에서 Asana, Linear, Evernote, Airtable은 같은 기본 개념을 고정된 방식으로 결합한 제품입니다. Notion은 사용자가 필요한 것을 직접 조립하도록 레고 블록을 건넵니다. Cursor는 다른 층위에서 비슷한 일을 합니다. 사용자가 원하는 것을 설명하면 AI가 이를 코드로 풀어, 사람의 의도와 실행 가능한 소프트웨어 사이의 장벽을 낮춥니다.

저자는 언어, 음악, DNA도 유한한 요소를 무한히 조합하는 사례라고 봅니다. 컴퓨터 역사에서 전환점이 된 것은 새 기능보다 명령줄, 그래픽 인터페이스, 하이퍼링크, 휴대전화의 센서 같은 새 기본 요소(primitive)였습니다. AI도 이런 기본 요소입니다. 개발자는 시스템의 핵심 요소를 찾아보며 ‘이것의 본질은 뭘까, 본질을 잃기 전까지 무엇을 덜어낼 수 있을까?’라고 물어볼 수 있습니다.

## [What Good Execution Looks Like](https://yusufaytas.com/what-good-execution-looks-like/)

Yusuf Aytas는 실행이 좋은 조직의 일터는 ‘조용하다’고 봅니다. 느리거나 수동적인 것이 아니라 일이 매끄럽게 진행되고 협업이 자연스러워 관리자의 존재를 거의 잊을 정도입니다. 실행이 나쁘면 소란스럽고 영웅적 대응이 잦습니다. 프로젝트가 막히고, 승인 단계와 절차가 늘고, 방어적인 진행 보고가 많아지며, 회의가 급증합니다. 좋은 실행을 뒷받침하는 것은 무엇이 중요하고 어디로 왜 가는지 분명한 방향, 안정된 맥락, 직접 책임지는 사람이 명확한 소유권, 불확실성을 줄이고 흐름을 유지하며 문제를 일찍 드러내는 가벼운 절차, 신뢰, 일정한 작업 리듬, 신속하고 솔직한 피드백입니다.

좋은 실행의 신호는 운영상 잡음이 적고, 처벌 걱정 없이 문제를 일찍 알릴 심리적 안전이 있으며, 리더가 세부 사항을 통제하기보다 걸림돌을 없애 줘 자율성이 살아 있는 것입니다. 측정할 수도 있습니다. 인도 시간과 처리량이 안정적이고, 작게 자주 릴리스하고, 경보가 잡음 없이 의미를 전달하며, 변경 실패율이 통제 범위에 있습니다. 조용함은 일이 없다는 뜻이 아니라 시스템이 스스로의 발목을 잡지 않는다는 신호입니다.

### Bonus

**이미지:**
![How to Design Good APIs](https://substackcdn.com/image/fetch/$s_!tANe!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f80d730-11c4-4d55-81bf-fa4629cc2f0f_2360x2960.png)
![Types of Virtualization](https://substackcdn.com/image/fetch/$s_!gReB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2e93eb2-84ab-427f-b587-e14b599e0fee_2360x2960.png)

**동영상:**
[Why is Kafka Popular?](https://www.youtube.com/watch?v=7_wkWQ9rB5I)

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
