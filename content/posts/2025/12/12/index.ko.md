---
title: "Newsletter #69"
date: 2025-12-12
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Java", "Linux", "AI Agents", "Productivity"]
categories: ["Newsletter"]
---

*Newsletter #69를 즐겨 주세요. ~~이 글은 [Claude Code](https://github.com/anthropics/claude-code), [Claude Code Router](https://github.com/musistudio/claude-code-router), [iFlow Open Platform](https://platform.iflow.cn) 및 GLM-4.6으로 작성되었습니다.~~*

## [How and Why Netflix Built a Real-Time Distributed Graph: Part 1 — Ingesting and Processing Data Streams at Internet Scale](https://netflixtechblog.com/how-and-why-netflix-built-a-real-time-distributed-graph-part-1-ingesting-and-processing-data-80113e124acc)

Netflix가 주문형 동영상에서 광고형 요금제, 라이브 이벤트, 모바일 게임으로 사업을 넓히자 한 회원이 여러 기기와 사업 영역에서 어떤 경험을 하는지 파악하기가 매우 어려워졌습니다. 수백 개의 서비스가 각자 데이터를 관리하는 마이크로서비스 아키텍처에서는 데이터가 흩어져 분석팀이 직접 연결해야 했습니다. 이에 데이터 엔지니어링팀은 실시간 분산 그래프(Real-Time Distributed Graph, RDG)를 구축했습니다. 데이터를 그래프로 표현하면 비용이 큰 JOIN 대신 노드와 간선을 따라 이동하며 관계를 조회할 수 있습니다. 새로운 엔터티가 생겼을 때 확장하기 쉽고 패턴이나 이상 징후도 찾기 수월합니다.

1부는 수집과 처리 계층을 다룹니다. 사용자 행동 데이터는 API Gateway를 거쳐 Kafka 토픽으로 들어갑니다. 토픽당 초당 최대 약 100만 개의 메시지를 처리하며, 데이터는 Avro로 인코딩하는 동시에 이전 데이터를 다시 불러올 수 있도록 Iceberg 테이블에 저장합니다. Apache Flink 작업은 노이즈를 걸러내고 메타데이터를 보강한 뒤 이벤트를 노드와 간선으로 변환합니다. 짧은 시간 창 안에서 업데이트를 모아 중복을 제거한 다음 초당 500만 건이 넘는 레코드를 Data Mesh에 기록합니다. 모든 토픽을 하나의 Flink 작업으로 처리하자 세밀한 조정이 어려웠습니다. 팀은 Kafka 토픽마다 작업을 하나씩 두는 방식으로 전환해 운영 비용이 늘어나는 대신 안정성을 높이고 작업별로 조정할 수 있게 했습니다.

## [Start Small, Scale Smart: The Real Value of Incremental Architecture](https://newsletter.optimistengineer.com/p/incremental-architecture-what-you)

점진적 아키텍처는 시스템이 쉽게 발전할 수 있도록 설계하는 방식입니다. 복잡한 시스템으로 시작하면 결국 작동하지 않는 복잡한 시스템이 된다는 생각에서 출발합니다. 저자는 기술보다 팀 구성이 중요하다고 봅니다. 하나의 업무 도메인 전체를 맡는 다기능 팀이 계층별로 나뉜 조직보다 효과적이며, 마이크로서비스를 도입하려면 먼저 독립적인 팀이 있어야 합니다. 아키텍트는 지시만 내리는 데 그치지 않고 교사 역할을 하며, 직접 코드를 작성하고 시스템의 일관성을 지킵니다. 지식은 페어 프로그래밍과 그룹 프로그래밍으로 전파하는 것이 좋습니다. “얼마나 걸리나요?”보다 “더 작게 나눌 수 있나요?”라고 물어보세요.

기술적으로는 실제로 해결할 문제가 생겼을 때 아키텍처 패턴을 적용하고, Strangler 패턴으로 기존 시스템에서 더 깔끔한 모듈을 점진적으로 분리하라고 권합니다. 각 컴포넌트는 작고, 책임이 하나이며, 경계가 명확하고, 교체할 수 있어야 합니다. 이런 컴포넌트가 향후 마이크로서비스 후보가 됩니다. 이벤트 기반 아키텍처에서는 컴포넌트가 중앙에서 조율하는 방식 대신 이벤트를 발행하는 방식으로 의존성을 줄일 수 있습니다. 공통 언어를 사용하는 도메인 주도 설계(Domain-Driven Design)는 코드를 작성하기 전에 이벤트와 그 결과, 행위자를 명확히 하는 데 도움이 됩니다.

## [Java Interview Question - Why Collection doesn't extend Cloneable and Serializable interfaces?](https://javabulletin.substack.com/p/java-interview-question-why-collection)

이 면접 질문은 Java의 설계 결정 하나를 다룹니다. 모든 컬렉션을 복제하거나 직렬화할 수 있는 것도 아니고, 그래야 하는 것도 아니므로 `Collection` 인터페이스는 `Cloneable`이나 `Serializable`을 상속하지 않습니다. 최상위 인터페이스에서 둘을 강제하면 여러 구현에 비현실적인 제약이 생깁니다. 예를 들어 `Collections.unmodifiableList()`는 뷰이므로 깊은 복사를 하면 의미가 달라집니다. `WeakHashMap`의 약한 참조는 직렬화와 양립할 수 없고, `TreeMap`에 직렬화할 수 없는 comparator가 들어 있으면 맵도 직렬화할 수 없습니다. `ConcurrentSkipListMap`은 실제로 `Cloneable`과 `Serializable`을 모두 구현하므로 이 제약의 사례에 해당하지 않습니다.

두 인터페이스 모두 여러 한계가 있는 마커 인터페이스이기도 합니다. `Cloneable`은 메서드를 선언하지 않고 얕은 복사로 인한 오류를 일으키기 쉽습니다. `Serializable`은 버전을 바꾸기 어렵게 하고 보안 위험도 내포합니다. Java 1.2에서 Collections Framework를 도입할 때 설계자들은 각 구체 클래스가 필요에 따라 구현을 선택하도록 해 API를 간결하게 유지했습니다. 요즘은 `new ArrayList<>(list)` 같은 생성자나 `List.copyOf()`로 복사하고, 기본 직렬화 대신 JSON 같은 형식을 사용하는 것이 좋습니다.

## [We stopped roadmap work for a week and fixed 189 bugs](https://lalitm.com/fixits-are-good-for-the-soul/)

저자는 엔지니어 약 45명으로 구성된 팀 전체가 로드맵 작업을 잠시 멈추고 분기마다 버그를 고치는 “Fixit Week”를 소개합니다. 두 시간대에 걸쳐 일하는 엔지니어 40명이 한 주 동안 버그 189개를 수정했습니다. 1인당 평균 4개였고, 가장 많이 고친 사람은 12개를 수정했습니다. 규칙은 명확합니다. 버그 하나에 2일을 넘기지 않고, 최종 사용자가 겪는 작은 문제나 개발자 생산성 개선에 집중하며, 회의와 설계, 로드맵 작업은 하지 않습니다. 작업 규모에 따른 점수, 순위표, 일일 업데이트, “첫 번째 버그”와 “가장 성가신 버그” 같은 성과에 주는 티셔츠로 게임 요소도 더했습니다.

4년 된 기능 요청을 하루 만에 해결했고, 단 25줄짜리 GitHub Action으로 프런트엔드 개발자가 매일 해야 하는 여러 작업을 줄인 것이 특히 눈에 띕니다. 성공 요인으로는 미리 버그에 라벨을 붙이고 작업량을 가늠한 점, 분위기가 살아날 만큼 충분한 인원이 참여한 점, 점수를 성과 평가와 연결하지 않은 점, AI 도구로 작업 전환 부담을 줄인 점이 꼽힙니다. 저자에 따르면 Fixit은 자신의 기술에 대한 자부심, 변경 사항이 곧바로 배포되는 모습을 보는 즐거움, 팀워크를 가져다줍니다.

## [The Math of Why You Can't Focus at Work](https://justoffbyone.com/posts/math-of-why-you-cant-focus-at-work/)

이 글은 세 가지 매개변수로 생산성을 모델링합니다. λ는 시간당 방해받는 횟수로, 포아송 과정으로 모델링합니다. Δ는 방해를 받은 뒤 다시 집중하기까지 걸리는 시간(분)이고, θ는 의미 있는 작업을 해내는 데 필요한 최소 연속 시간으로, 복잡한 작업에서는 대개 30–60분입니다. 작업량은 집중이 이어지는 각 구간에 θ 길이의 시간 블록이 몇 개 들어가는지로 계산합니다. 따라서 시간이 총량으로는 같아도 잘게 끊기면 연속된 시간을 확보했을 때보다 성과가 훨씬 낮습니다. 인용된 연구에 따르면 직장인은 약 2–3분마다 방해를 받고 다시 집중하는 데 10–16분이 걸립니다.

요즘 직장의 일반적인 조건에서는 수학적으로 깊이 몰입해 일할 여지가 거의 없으며, 매개변수가 조금만 바뀌어도 결과에 큰 차이가 납니다. 저자는 세 가지 방법을 제안합니다. 소통에 경계를 두고 작업 시간을 지켜 λ를 낮추고, 작업을 잘게 나눠 환경에 맞게 θ를 조정하며, 진행 상황을 기록해 빠르게 작업을 재개하는 등 맥락을 잘 관리해 Δ를 줄이는 것입니다.

## [Tech predictions for 2026 and beyond](https://www.allthingsdistributed.com/2025/11/tech-predictions-for-2026-and-beyond.html)

Werner Vogels는 2026년과 그 이후를 내다보는 기술 전망 다섯 가지를 제시합니다. 첫째, 물리적 AI는 동반자가 가장 필요한 사람들에게 함께한다는 의미를 새롭게 정의할 것입니다. 외로움은 세계 인구 6명 중 1명에게 영향을 미치고 사망 위험을 32% 높입니다. 한편 Paro 로봇 연구에서는 치매 환자의 95%가 긍정적으로 상호작용했습니다. 둘째는 “르네상스 개발자(renaissance developer)”의 시대입니다. 컴파일러와 클라우드 컴퓨팅이 그랬듯 생성형 AI는 개발자를 대체하지 않고 그 역량을 높입니다. 비즈니스 제약과 고객의 요구를 이해하고 시스템 전체를 바라보는 것은 여전히 사람의 몫입니다. 셋째, 2048비트 RSA를 깨는 데 필요한 큐비트 수의 추정치가 100만 개 미만으로 줄면서 양자 내성 보안이 필수가 됩니다. 그는 약 5년 안에 양자 컴퓨터가 RSA와 타원곡선 암호를 모두 깰 수 있다고 전망합니다.

넷째, 국방 기술은 처음부터 군과 민간 양쪽에서 쓸 수 있도록 설계되어 10–20년 전보다 훨씬 빠르게 민간 분야에 적용됩니다. Anduril 같은 기업은 2024년에 매출 10억 달러를 달성했습니다. 마지막으로 AI를 활용한 개인 맞춤형 학습이 보편화될 것입니다. AI 튜터는 한 달에 약 4달러면 이용할 수 있고, Khanmigo는 첫해에 학생 140만 명에게 도달했습니다. AI 도구를 쓰는 교사는 주당 약 5.9시간을 절약해 수업에 쓸 수 있습니다.

## [Why I (still) love Linux](https://it-notes.dragas.net/2025/11/24/why-i-still-love-linux/)

Stefano Marinelli는 DOS와 Commodore 64를 쓰던 시절을 지나 1996년부터 Linux와 함께한 약 30년을 돌아봅니다. Linux를 통해 처음으로 Unix를 제대로 접하고 이전 운영체제에서는 누리지 못했던 자유를 느꼈습니다. 1998년에는 발표자이자 번역자로 커뮤니티에 활발히 참여하고 있었습니다. “데스크톱 Linux의 해”는 한 번도 오지 않았지만, Linux는 Android를 통해 휴대전화에서 성공했고 서버와 임베디드 기기에서도 자리 잡았습니다. Ubuntu는 Linux를 개인용 컴퓨터로 확산시키고 기업의 오픈 소스 참여를 이끌어내는 데 기여했습니다.

저자는 비판도 서슴지 않습니다. systemd를 대표적인 사례로 들며 많은 배포판이 “한 가지 일을 하고 그 일을 잘하라”는 Unix 철학에서 멀어졌다고 지적합니다. 목적 없는 혁신으로 안정성이 희생되고, 일부 기업은 개발 방향을 자사 이익에 맞추며, “바이브 코딩”과 불안정한 의존성으로 소프트웨어 품질이 떨어진다고 봅니다. 여러 워크로드에 BSD와 illumos를 선호하면서도 Alpine과 openSUSE 같은 배포판을 아낍니다. 하드웨어 지원이 크게 나아진 점을 인정하고, 자신의 경력과 배움의 길을 열어 준 Linux에 감사하며 앞으로도 30년 더 함께할 것이라 믿습니다.

## [Why (Senior) Engineers Struggle to Build AI Agents](https://www.philschmid.de/why-engineers-struggle-building-agents)

이 글은 경력 많은 엔지니어가 신입 엔지니어보다 AI 에이전트를 만드는 속도가 느린 경우가 많은 이유를 설명합니다. 전통적인 소프트웨어 공학은 결정론적이지만 언어 모델에 기반한 에이전트는 본질적으로 확률적입니다. 신입 엔지니어는 모델을 더 신뢰해 빠르게 출시하는 반면, 경력 많은 엔지니어는 그 확률적 특성을 “코드로 없애려” 합니다. 저자는 다섯 가지 과제를 꼽습니다. 첫째, 텍스트가 새로운 상태 표현입니다. “계획은 괜찮지만 미국 시장에 집중하세요” 같은 의견은 경직된 스키마에 억지로 맞추기보다 자연어로 유지해야 합니다. 둘째, 모델에 제어권을 넘깁니다. 사용자가 구독을 해지하려다가 혜택 제안을 듣고 마음을 바꾸는 등 예측하기 어려운 대화에서는 모든 분기를 하드코딩하는 대신 모델이 흐름을 처리하도록 합니다.

셋째, 오류도 입력입니다. 프로그램이 중간에 멈추는 대신 오류를 포착해 맥락으로 에이전트에 다시 전달하면 스스로 문제를 해결할 수 있습니다. 넷째, 단위 테스트에서 평가(eval)로 범위를 넓힙니다. 결정론적 테스트와 함께 신뢰성을 측정하고, 모델로 출력의 품질을 평가하며, 중간 추론 단계를 추적해야 합니다. 다섯째, 에이전트는 바뀌지만 API는 바뀌지 않습니다. 에이전트는 문구를 문자 그대로 해석하므로 환각을 피하려면 API의 설명을 명확히 쓰고, `email` 대신 `user_email_address`처럼 의미가 분명한 이름을 붙여야 합니다. 결국 엔지니어는 의미를 유연하게 다루기 위해 확실성을 어느 정도 양보해야 합니다.

## [How Java Achieves Zero-Copy File Transfer](https://javabulletin.substack.com/p/how-java-achieves-zero-copy-file)

Zero-copy는 JVM 메모리를 거쳐 데이터를 복사하는 과정 없이 디스크의 파일을 네트워크 소켓으로 전송하는 기술입니다. 기존 방식은 디스크에서 커널 버퍼로 데이터를 읽고, 사용자 공간의 버퍼로 복사한 뒤, 전송을 위해 다시 커널로 복사합니다. Zero-copy에서는 운영체제가 커널 내부에서 페이지 캐시, 소켓 버퍼, 네트워크 카드 순으로 데이터를 직접 전달합니다. 덕분에 CPU 부하와 컨텍스트 전환 횟수가 줄고, 처리량이 늘며, 임시 바이트 배열 할당이 줄어 가비지 컬렉션 부담도 낮아집니다.

Java에서는 크게 세 가지 방법을 쓸 수 있습니다. `FileChannel.transferTo()`는 플랫폼과 대상 채널이 지원하면 `sendfile`을 활용할 수 있습니다. `transferFrom()`은 반대 방향으로 전송하며 같은 시스템 호출을 사용한다고 일반적으로 보장할 수 없습니다. `MappedByteBuffer`는 파일 페이지를 JVM의 주소 공간에 매핑합니다. 읽기 전용, 읽기·쓰기, 쓰기 시 복사를 지원하지만 그 자체로 네트워크에 zero-copy 전송 경로를 만들지는 않습니다. 고성능 서버에서는 Netty의 `DefaultFileRegion`이 네이티브 전송 계층의 zero-copy 기능을 활용합니다. 다만 사용자 공간에서 처리하는 TLS는 데이터를 암호화해야 하므로 이 직접 전송 경로를 대개 쓸 수 없고, 작은 파일은 시스템 호출 비용을 고려하면 이점이 적을 수 있습니다. 압축처럼 데이터를 변환하는 작업에도 적용할 수 없습니다.

### Bonus

**이미지:**
![Top Strategies to Build High Availability Systems](https://substack-post-media.s3.amazonaws.com/public/images/20ed383c-5900-4f31-9041-afb5581b1ad4_2250x2624.png)
![Cloudflare vs. AWS vs. Azure](https://substackcdn.com/image/fetch/$s_!Eyti!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F862d0649-d77b-410f-95a5-6505c9eeb15a_2250x2814.png)
![Popular Backend Tech Stack](https://substackcdn.com/image/fetch/$s_!52bX!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F65613a28-2320-4bb6-a610-5ab96b13240d_800x903.jpeg)
![HTTP vs. HTTPS](https://substackcdn.com/image/fetch/$s_!JV_9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa95473e0-5a68-43c6-841e-540a6b198d6d_2360x2960.png)
![Forward Proxy versus Reverse Proxy](https://substackcdn.com/image/fetch/$s_!5rGo!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fac99f98d-49a7-4933-b06f-8da0901d210e_800x939.gif)
![Things Every Developer Should Know: Concurrency is NOT parallelism](https://substackcdn.com/image/fetch/$s_!qtkE!,w_550,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4646c2e2-a6fb-44e7-a091-73fcbd8fa498_800x1040.gif)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
