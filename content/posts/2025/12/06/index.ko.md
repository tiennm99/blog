---
title: "Newsletter #64"
date: 2025-12-06
tags: ["AI-Assisted", "Caching", "Consistent Hashing", "Linux", "Java", "Performance", "Career"]
categories: ["Newsletter"]
---

*Newsletter #64를 즐겨 주세요. ~~이 글은 [Claude Code](https://github.com/anthropics/claude-code), [Claude Code Router](https://github.com/musistudio/claude-code-router), [iFlow Open Platform](https://platform.iflow.cn), Qwen3-Coder-Plus[^qwen3-coder-plus]를 사용해 작성했습니다.~~*

[^qwen3-coder-plus]: ~~Qwen3-Coder-480B-A35B-Instruct~~

## [Caching](https://planetscale.com/blog/caching)

글은 캐시의 기본 원리부터 설명합니다. 작지만 빠르고 비싼 저장 공간과, 크지만 느리고 저렴한 저장 공간을 결합해 자주 읽는 데이터를 빠른 계층에 두는 것입니다. 핵심 지표는 적중률, 즉 전체 요청 중 캐시에서 데이터를 찾은 비율입니다. 적중률이 높을수록 느린 저장 계층에 접근하는 횟수가 줄어듭니다. CPU의 L1, L2, L3 캐시, 디스크의 캐시로 쓰이는 RAM, 최신 게시물을 빠른 메모리에 두고 오래된 게시물을 느린 저장소로 보내는 소셜 네트워크가 대표적인 예입니다.

저자는 두 가지 지역성을 설명합니다. 시간 지역성이란 최근에 읽은 데이터를 곧 다시 읽을 가능성이 높다는 뜻입니다. 최근 48시간 동안 올라온 게시물을 캐시하는 식입니다. 공간 지역성이란 한 항목을 읽으면 주변 항목도 곧 필요할 가능성이 높다는 뜻입니다. 사진 앱이 앞뒤 사진을 미리 불러오는 경우가 그 예입니다. CDN은 사용자와 가까운 곳에 데이터 사본을 두어 지리적 거리 문제를 해결합니다. 캐시가 차면 비울 항목을 골라야 합니다. FIFO는 단순하지만 효율이 낮고, LRU는 가장 오랫동안 사용하지 않은 항목을 제거해 실제 사용 패턴에 더 잘 맞습니다. 만료 시간을 더한 LRU는 오래된 데이터를 자동으로 삭제합니다. PostgreSQL은 shared_buffers와 운영체제의 페이지 캐시를 함께 쓰고, MySQL은 버퍼 풀을 씁니다. 이렇게 여러 캐시 계층을 두면서도 ACID를 보장합니다.

## [Consistent Hashing](https://eli.thegreenplace.net/2025/consistent-hashing/)

데이터를 `hash % N`으로 N개 노드에 분산하는 방법은 노드 수가 고정일 때 잘 동작합니다. 노드 하나만 늘거나 줄어도 거의 모든 항목이 다른 위치에 배정돼, 시스템 부하가 높은 바로 그때 캐시 미스가 대량으로 발생합니다. 일관된 해싱은 노드와 항목을 같은 해시 함수로 원 위에 배치하고, 각 항목을 시계 방향으로 가장 가까운 노드에 할당합니다. 균등한 분포를 가정하면 노드가 바뀌어도 모든 항목을 옮길 필요 없이 약 M/N개만 옮기면 됩니다. M은 전체 항목 수, N은 노드 수입니다.

저자의 구현은 이산적인 원 위의 노드 위치를 정렬된 배열에 저장합니다. 항목을 맡을 노드는 이진 탐색 한 번으로 찾을 수 있어 빠르고 캐시 효율도 좋습니다. 문제는 무작위로 배치된 노드 사이의 간격 차이가 크다는 것입니다. 노드 20개만 있어도 한 노드가 다른 노드보다 약 40배 많은 항목을 맡을 수 있습니다. 해결책은 실제 노드 하나를 원의 여러 지점에 대응시키는 가상 노드입니다. 실험에서 실제 노드마다 가상 노드를 10개씩 두자 분포가 훨씬 고르게 바뀌었습니다. 이 기법은 MIT에서 웹 캐시 문제를 해결하기 위해 탄생했고, Akamai의 토대가 됐으며 AWS의 Dynamo 저장 시스템에도 영향을 줬습니다.

## [How to stop Linux threads cleanly](https://mazzo.li/posts/stopping-linux-threads.html)

이 글은 스레드를 만드는 것보다 훨씬 어려운 문제를 다룹니다. Linux에서 스레드를 중지하되 정리 작업을 할 기회는 주는 방법입니다. 가장 단순한 방법은 준바쁜 루프(quasi-busy loop)로, 작업 한 차례가 충분히 빨리 끝난다는 조건 아래 매번 원자적 플래그를 확인합니다. 이해하기 쉽지만 코드 구조를 다시 짜야 합니다. `pthread_cancel()`은 언뜻 좋아 보이지만 심각한 문제가 있습니다. glibc와 libstdc++에서는 취소 시 강제 스택 풀기를 사용합니다. 소멸자 내부에서 취소되는 경우처럼 `noexcept` 경계를 넘으면 프로그램이 종료될 수 있습니다. 트랜잭션 도중 취소하면 데이터 일관성이 깨질 수도 있습니다.

SIGUSR1 같은 시그널을 활용하고 시그널 마스크를 제어하면 블로킹 상태의 시스템 호출을 중단시킬 수 있습니다. 하지만 플래그 확인과 시스템 호출을 원자적으로 묶기 어려워 경쟁 조건은 남습니다. `ppoll`, `pselect`, `epoll_pwait`처럼 시그널 마스크를 받는 변형이 있으면 간단히 해결됩니다. 다른 시스템 호출에는 저자가 rseq(재시작 가능 시퀀스, Linux 4.18부터 지원)를 활용해 플래그 확인과 시스템 호출을 하나의 원자적 구간으로 묶는 요령을 소개합니다. 스레드가 도중에 중단되면 커널이 해당 구간의 실행을 중단합니다. 완벽한 해법은 없습니다. 대부분의 애플리케이션에는 플래그 확인 루프로 충분하고, I/O 비중이 높으면 시그널이 적합합니다. rseq는 인라인 어셈블리가 필요해 특수한 경우에만 쓸 만합니다.

## [Advice for New Principal Tech ICs (i.e., Notes to Myself)](https://eugeneyan.com/writing/principal/)

Eugene Yan은 선배들을 관찰하며 얻은 조언 31가지를 새로 프린시펄 직급에 오른 엔지니어와 과학자에게 건넵니다. 이전 직급에서 성공을 가져다준 일이 이제는 부차적인 일이 될 수 있다는 점에서 출발합니다. 직접 코드를 쓰는 것이 시간을 가장 잘 쓰는 방법은 아닐 수 있지만, 신뢰를 유지하고 맥락을 파악하려면 기술 현장과 가까이 있어야 합니다. 프린시펄 중에는 기술을 깊게 파는 사람도 있고 조직 전반에 영향력을 발휘하는 사람도 있습니다. PM, 디자이너, 문화를 만드는 사람의 역할도 일부 맡는 경우가 많습니다. 옳기만 해서는 부족합니다. 다른 사람이 관심을 갖고 움직이도록 설득해야 합니다. 한 멘토는 제안서 열 개 중 실제로 실행되는 것은 세 개 정도라고 말했습니다.

저자는 자신의 강점과 조직이 채우지 못한 부분이 겹치는 일, 자신이 없으면 일어나지 않을 일을 고르라고 조언합니다. 시간은 주도(약 50%), 후원(20%), 자문(30%)으로 나눕니다. 영향력을 넓히려면 다른 사람도 자신처럼 판단할 수 있게 돕고, 매주 멘토링 시간을 정해 인턴까지 챙깁니다. 회의에서는 질문으로 다른 사람이 말할 자리를 열어 주고, 아는 것과 단지 궁금한 것을 구분해 말해야 의견이 의도치 않게 지시가 되는 일을 피할 수 있습니다. 더 큰 자율성에는 설명 책임이 따릅니다. 생각할 시간을 확보하고 조직이 자신에게 의존하지 않도록 해야 합니다.

## [How fast is java? Teaching an old dog new tricks](https://dgerrells.com/blog/how-fast-is-java-teaching-an-old-dog-new-tricks)

저자는 새로운 Vector API로 SIMD 연산을 하는 입자 시뮬레이션을 만들어 Java가 Rust와 겨룰 만큼 현대화됐는지 시험합니다. API는 ‘species’ 개념으로 CPU마다 다른 벡터 명령을 추상화해, 한 번 작성한 코드를 여러 아키텍처에서 실행할 수 있게 합니다. 최적화를 위해 물리 연산을 UI 이벤트 처리 스레드에서 분리하고, 병렬 스트림을 쓰는 대신 작업 스레드를 직접 관리합니다. 여러 스레드가 동시에 쓰면서 캐시 경합이 생기지 않도록, 각 작업 스레드에 별도 픽셀 버퍼를 주고 마지막에 합칩니다.

M1 Air에서 대부분의 규모에서 Rust가 여전히 약 두 배 빨랐습니다. 예를 들어 1억 개 입자를 처리할 때 Rust는 프레임당 약 69 ms, Java는 119 ms가 걸렸습니다. Java는 힙 할당 때문에 기본 비용도 더 높았고, Rust의 메모리 할당은 훨씬 빨랐습니다. 저자는 Java가 람다와 Vector API로 크게 발전했음을 인정하면서도, 생태계가 여전히 약점이라고 봅니다. 작은 라이브러리 몇 개를 추가하는 데도 빌드 시스템 설정이 번거롭기 때문입니다. 늙은 개도 새 재주를 배울 수 있지만 낡은 인프라에는 여전히 발목이 잡힌다는 결론입니다.

## [50 things I know](https://usefulfictions.substack.com/p/50-things-i-know)

Cate Hall은 인간관계, 의사결정, 개인의 성장에서 얻은 교훈 50가지를 나눕니다. 상대가 마음을 돌려주지 않아도 그 사람에게 관심을 기울일 수 있으며, 보답을 바라지 않고 사랑하는 능력이 이타심이라고 생각합니다. 동경, 집착, 설렘을 진정한 사랑과 구분하고, 각자가 이미 자기 자신의 벌이므로 복수는 거의 도움이 되지 않는다고 말합니다. 사회적 관계에는 역설도 많습니다. 자신에게는 약해 보이는 행동도 미안해하지 않고 하면 다른 사람에게는 강하게 보일 수 있습니다.

의사결정에 관해서는 노력에 시간을 곱하면 결과가 나온다는 생각에 반박합니다. 한쪽 판단을 그르치는 비용이 반대쪽보다 클 수 있으니 결과의 비대칭성을 알아차려야 합니다. 계획 오류를 완전히 보정할 수 없으므로 예상 시간과 예산을 모두 두 배로 잡으라고도 권합니다. 더 나은 의견을 원한다면 먼저 의견의 수를 줄여 보라고 합니다. 언제 포기해야 할지 아는 것은 귀중한 기술입니다. 모든 예외를 견디는 도덕 이론은 없기에 삶 전체를 설명하는 이념도 피합니다. 타인을 돕는 일이 꾸준히 기분을 나아지게 하는 유일한 방법이며, 10년 뒤 지금의 자신이 얼마나 멋졌는지 알게 될 테니 지금부터 그렇게 생각해 보면 어떠냐는 말로 마무리합니다.

## [Programming Languages That Blew My Mind](https://yoric.github.io/post/programming-languages-that-blew-my-mind/)

David Teller는 자신이 프로그래밍을 바라보는 방식을 바꾼 언어들을 돌아봅니다. Basic에서는 배열과 GOTO/GOSUB 제어 흐름을 처음 접했고, Turbo Pascal에서는 IDE와 디버거, 구조적 프로그래밍과 모듈을 배웠습니다. x86 어셈블리는 메모리 주소, 레지스터, 하드웨어를 직접 다루는 방식을 이해하게 했습니다. HyperCard로 시각적 프로그래밍, 자연어에 가까운 스크립트, 가비지 컬렉션을 접했습니다. 매개변수 다형성, 타입 추론, 패턴 매칭, 고차 함수를 갖춘 OCaml을 보며 아직 배울 것이 많다고 느꼈습니다. Prolog는 알고리즘을 직접 작성하기보다 프로그램이 사고하는 방식을 가르치는 선언형 프로그래밍을 보여 줬습니다.

산업용 언어 중 Java는 충실한 표준 라이브러리와 좋은 문서, JVM이 인상적이었습니다. Erlang은 ‘실패하게 두라(let it fail)’는 철학과 분산 시스템용 액터 모델이 돋보였고, Coq는 명세를 타입으로, 프로그램을 형식 검증이 가능한 증명으로 바꿉니다. Opalang은 다계층 컴파일을 시도해 클라이언트, 서버, 데이터베이스용 코드를 자동으로 분리했습니다. Rust는 함수형 언어의 보장과 시스템 프로그래밍의 성능을 결합합니다. 저자는 연구용 언어의 많은 아이디어가 널리 쓰이는 소프트웨어로 들어왔다고 강조하며, 다음으로 큰 변화를 가져올 프로그래밍 모델을 여전히 기다립니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Docker vs Kubernetes](https://substack-post-media.s3.amazonaws.com/public/images/9cfa2d94-1602-47c2-8942-b585c1d8d285_2252x2752.jpeg)
![Batch vs Stream Processing](https://substackcdn.com/image/fetch/$s_!P-gB!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c9090b5-77c7-4f04-88bc-481df27de32d.tif)
![What are Modular Monoliths?](https://substackcdn.com/image/fetch/$s_!f0s-!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb6d1ef48-faea-4d57-b2ea-f8411efc8334_2360x2770.png)
![What is the difference between Process and Thread?](https://substackcdn.com/image/fetch/$s_!MDHC!,w_1456,c_limit,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7cf3f3a0-726f-47a3-94e4-755fa9aa8036_2196x2319.jpeg)
![How to Debug a Slow API?](https://substackcdn.com/image/fetch/$s_!-jEP!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa7885eb0-3b6d-4be3-bbb7-332b3f9fc0e0_2360x2920.jpeg)
![Top Service-to-Service Communication Patterns](https://substackcdn.com/image/fetch/$s_!uW-M!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd7494e44-82ec-43fc-bd7f-eabea7776dd1_2250x2624.png)

*평가: 전체적으로 꽤 괜찮은 글입니다. 다만 요약이 조금 길어서 더 개선해야겠습니다.*

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
