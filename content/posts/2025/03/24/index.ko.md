---
title: "Newsletter #8"
date: 2025-03-24
tags: ["AI-Assisted", "Newsletter", "Distributed Systems", "Databases", "Microservices", "Infrastructure", "System Design"]
categories: [ "Newsletter" ]
---

*Newsletter #8을 즐겨 주세요.*

## [Let's deadlock all the things](https://info.michael-simons.eu/2025/02/05/lets-deadlock-all-the-things/)

Michael J. Simons는 기존 `HttpURLConnection`에서 Java의 `HttpClient`로 코드를 옮기다 저지른 "초보적인" 실수를 이야기합니다. `HttpClient`는 Jackson으로 큰 JSON을 쓰는 경우처럼 요청 본문에 바로 쓸 수 있는 출력 스트림을 제공하지 않습니다. 그래서 저자는 `PipedInputStream`과 `PipedOutputStream`을 연결하고 같은 스레드에서 쓰기와 읽기를 실행했습니다. Javadoc에 이 방식이 데드락을 일으킬 수 있다는 경고가 분명히 있었는데도 말입니다. 초기 테스트는 데이터가 작아 통과했지만, 전송 데이터가 기본 1,024바이트 버퍼의 크기를 넘자 스레드가 멈췄습니다. 이런 일이 충분히 반복되면 시스템의 스레드가 전부 소진됩니다.

저자는 과신을 줄이고, 다른 사람에게 코드 검토를 받고, 경계 사례를 꼼꼼히 테스트했다면 이 문제를 막을 수 있었을 거라고 봅니다. AI는 테스트 데이터를 만드는 데는 도움이 될 수 있지만 API를 잘못 사용하는 경우는 찾기 어렵고, IntelliJ조차 경고하지 않았습니다. 최종 해결책은 별도의 스트림 두 개를 만들어 읽기 스레드와 쓰기 스레드 모두의 바깥에서 연결한 뒤, 전용 가상 스레드에서 쓰기를 수행하고 그 안에서 출력 스트림을 닫는 것이었습니다. 초보 개발자에게는 사용 중인 API의 문서를 꼼꼼히 읽고 스레딩 모델을 이해하는 일이 중요하다는 교훈입니다.


## [Engineers who won't commit](https://www.seangoedecke.com/taking-a-position/)

Sean Goedecke는 기술 논의에서 입장을 정하지 않고 어정쩡하게 있는 태도는 초보 엔지니어일 때만 용인된다고 봅니다. 회의에서 가장 많은 맥락을 알고 있거나, 기술이 가장 뛰어나거나, 영향력이 가장 큰 사람이라면 확신이 55~60% 정도일 때도 의견을 내야 합니다. 침묵하면 맥락을 덜 아는 사람이 추측해야 하고, 역량은 가장 부족하지만 목소리가 가장 큰 사람이 팀 전체를 좋지 않은 아이디어로 이끌 수 있습니다. 결국 어려운 기술적 결정은 관리자에게 넘어갑니다. 저자는 이런 태도를 비겁하다고 직설적으로 부릅니다. 그 밑에는 자신도 이겨 내야 했던, 틀릴지 모른다는 두려움이 있습니다.

저자에 따르면 틀리는 일이 너무 잦지만 않으면 관리자는 합리적인 판단이 빗나갔을 때 대체로 너그럽습니다. 소요 시간 추정을 피하는 경우도 비슷합니다. 관리자는 계획을 세우려면 대략적인 숫자가 필요하고, "상황에 따라 다릅니다"라는 답은 관리자가 직접 추측하게 만듭니다. 부정확한 추정에 대해 엔지니어를 벌주는 해로운 환경은 예외입니다. 그런 곳에서는 침묵하는 것도 이해할 수 있습니다. 같은 맥락을 공유하는 동료와 이야기할 때는 열린 태도를 유지해도 된다고 덧붙입니다.


## [Patterns for building realtime features](https://zknill.io/posts/patterns-for-building-realtime/)

Zak Knill은 한 사용자가 만든 변경 사항을 서버가 다른 사용자에게 먼저 보내야 하는 실시간 기능을 위한 설계 패턴 네 가지를 정리합니다. poke/pull은 가장 쉽게 도입할 수 있습니다. 서버는 클라이언트에 신호만 보내고, 클라이언트가 API를 다시 호출해 새 상태를 가져옵니다. 다만 여러 클라이언트의 요청이 서버에 한꺼번에 몰리기 쉬운데, 캐시를 쓰거나 요청 시점을 분산해 부하를 줄일 수 있습니다. Push state는 새 상태 전체를 보내므로 클라이언트 상태가 어긋날 가능성이 작습니다. 다만 상태가 크면 확장하기 어렵고 클라이언트는 무엇이 바뀌었는지 정확히 알아내기 어렵습니다. Push ops는 할 일의 `completed` 필드를 갱신하는 것처럼 변경 연산만 보내므로 더 가볍습니다. 다만 초기 상태를 가져오는 장치가 필요하고 서버도 클라이언트의 상태를 정확히 알아야 합니다. Event sourcing은 실제로 일어난 이벤트 자체를 보내고, 각 클라이언트가 그 이벤트를 해석할 비즈니스 로직을 직접 구현하게 합니다.

전송 계층에서 WebSocket, SSE, 폴링은 모두 HTTP를 통해 하나의 클라이언트와 하나의 서버를 짝지어 동작합니다. 서버를 여러 복제본으로 수평 확장하면 변경을 받은 서버와 업데이트를 받는 클라이언트의 연결을 유지하는 서버가 서로 다른 경우가 많습니다. 저자는 각 복제본이 데이터베이스를 계속 폴링하는 대신 Pub/Sub 서비스에 연결과 데이터 배포 인프라를 맡기라고 제안합니다.


## [Optimizing the databases at Quora](https://quoraengineering.quora.com/Optimizing-the-databases-at-Quora)

Quora 엔지니어링 팀은 서비스가 커지는 동안 방대한 데이터를 처리하면서 사용자에게 필요한 성능을 유지하기 위해 데이터베이스를 최적화한 과정을 공유합니다. 첫 번째 전략은 `user_id`를 기준으로 데이터를 샤딩해 여러 데이터베이스 서버에 부하를 나누는 것이었습니다. 이와 함께 자주 실행되는 쿼리를 분석하고 적절한 인덱스를 추가했으며 불필요한 쿼리를 제거했습니다. 여러 계층에 캐시도 구성했습니다. 애플리케이션 계층에서는 자주 접근하는 데이터를, 데이터베이스 계층에서는 자주 쓰는 쿼리 결과를 캐시하고, Memcached는 분산 캐시로 사용했습니다. 읽기와 쓰기 경로도 분리해 각각 독립적으로 확장할 수 있게 했습니다.

Quora는 이러한 기법에 더해 데이터베이스 성능을 추적하고 문제를 조기에 발견할 수 있도록 종합적인 모니터링과 알림 시스템에 투자했습니다. 성능 최적화는 꾸준히 수행하고, 데이터베이스 관리를 자동화하는 도구를 만들며, 시스템의 성능과 단순함 사이에 균형을 유지해야 한다는 것이 교훈입니다.


## [Failure Mitigation for Microservices: An Intro to Aperture](https://careersatdoordash.com/blog/failure-mitigation-for-microservices-an-intro-to-aperture/)
DoorDash의 Cong Ma와 Matt Ranney는 마이크로서비스에서 흔히 일어나는 장애를 분석합니다. 한 서비스에서 다른 서비스로 퍼지는 연쇄 장애, 이미 성능이 저하된 서비스에 재시도가 몰려 부하가 더해지는 "재시도 폭풍"(retry storm), 몇몇 노드가 고장 나 나머지 노드에 트래픽이 몰리는 "죽음의 소용돌이"(death spiral), 양의 피드백 루프로 인해 스스로 회복할 수 없는 준안정 장애(metastable failure)가 그 예입니다. Load shedding, circuit breaker, 오토스케일링 같은 일반적인 대응은 개별 서비스의 상태만 볼 수 있고, 적절한 임계값을 정하기 어려우며, 서로 조율하기도 어렵습니다. 저자들은 부하가 이미 오른 뒤에 반응하기보다 예측에 따라 확장하라고도 권합니다.

이어서 시스템 전체 관점에서 신뢰성을 관리할 수 있는 FluxNinja의 오픈 소스 프로젝트 Aperture를 평가합니다. Aperture는 각 노드의 지표를 Prometheus로 수집합니다. 독립적으로 실행되는 컨트롤러는 YAML로 정의한 정책에 따라 SLO와의 편차를 감시하고, 각 노드에서 load shedding이나 분산 속도 제한을 실행합니다. DoorDash가 테스트 환경에서 주요 서비스 한 곳에 적용해 보니, Aperture는 부하를 효과적으로 줄였고 기존 솔루션보다 설정하기 쉬웠습니다. 여러 서비스에 걸쳐 장애 완화 조치를 조율하는 등의 고급 기능은 아직 시험하지 않았습니다.


## [Zero Configuration Service Mesh with On-Demand Cluster Discovery](https://netflixtechblog.com/zero-configuration-service-mesh-with-on-demand-cluster-discovery-ac6483b52a51)
Netflix 팀은 서비스 메시로 전환한 과정을 이야기합니다. Netflix는 2008년부터 클라우드로 이전하기 시작했고, 글에 따르면 스트리밍 시스템은 2010년부터 전부 AWS에서 동작했습니다. 클라우드 네이티브 도구가 드물던 시절에는 서비스 검색용 Eureka와 프로세스 간 통신(IPC)용 Ribbon을 직접 만들었습니다. 이 아키텍처는 10년 동안 잘 동작했습니다. 하지만 여러 언어로 작성된 시스템의 내부 트래픽에 REST, GraphQL, gRPC가 섞이고 적응형 동시성 제한이나 circuit breaking 같은 기능이 필요해지자 언어마다 별도 라이브러리를 유지하는 비용이 커졌습니다. Envoy를 프록시로 사용하는 서비스 메시로 IPC 기능을 한곳에 모을 수 있었습니다.

가장 큰 걸림돌은 Envoy가 서비스에서 호출할 모든 클러스터를 미리 선언하도록 요구한다는 점이었습니다. 한 서비스가 수십 개의 클러스터와 통신할 수 있고, 서비스 담당자가 그 목록을 잘 모르는 경우가 많았습니다. 엔드포인트가 수백만 개라 모든 프록시에 모든 클러스터를 보내는 것도 현실적이지 않았습니다. Netflix는 Kinvolk 및 Envoy 커뮤니티와 함께 On-Demand Cluster Discovery를 개발했습니다. 모르는 클러스터로 요청이 들어오면 Envoy는 요청을 잠시 멈추고 CDS를 통해 컨트롤 플레인에 문의한 뒤, Eureka 데이터에 기반한 엔드포인트를 EDS로 가져와 처리를 재개합니다. 추가 설정 없이 전환할 수 있는 대신 클러스터별 첫 요청은 몇 밀리초 느려집니다. 따라서 지연 시간에 매우 민감한 서비스는 클러스터를 미리 선언하거나 연결을 미리 준비해야 합니다.


## [The Quest to Understand Metric Movements](https://medium.com/pinterest-engineering/the-quest-to-understand-metric-movements-8ab12ae97cda)
Pinterest 팀은 주요 지표가 비정상적으로 오르내릴 때 근본 원인 분석(RCA) 시스템의 토대가 되는 세 가지 접근법을 소개합니다. 운영체제 업그레이드부터 데이터 파이프라인 오류까지 어디서든 원인이 생길 수 있습니다. 첫 번째인 Slice and Dice는 국가, 기기 유형, Pin 유형 등의 차원에 따라 지표를 세그먼트 트리로 나누고(LinkedIn의 ThirdEye에서 착안), 각 세그먼트의 이상 정도에 점수를 매깁니다. 동영상 지표에 특히 효과적입니다. 두 번째인 General Similarity는 피어슨 상관관계, 스피어먼 순위 상관관계, 유클리드 유사도, 동적 시간 왜곡(dynamic time warping)을 사용해 같은 기간에 비슷하게 변한 다른 지표를 찾습니다. 두 상관관계 분석은 p-value를 계산할 수 있고 반대 방향으로 움직이는 관계를 잘 보여 줘 특히 유용했습니다. 다만 상관관계가 곧 인과관계를 뜻하지는 않습니다.

세 번째인 Experiment Effects는 A/B 테스트의 절차를 거꾸로 적용합니다. 특정 지표가 주어지면 Welch의 t-검정과 노이즈 필터를 사용해 해당 지표에 가장 큰 영향을 준 실험부터 순위를 매깁니다. 실험 플랫폼에 통합되어 거의 2,000개의 지표를 지원합니다. 세 접근법을 반복해서 조합하면 탐색 범위를 점차 좁힐 수 있습니다. Pinterest는 앞으로 사용자 피드백을 받는 기능을 추가하고, 인과 발견(causal discovery)으로 지표 간 인과관계를 찾고, 데이터 탐색 및 시각화 도구에 RCA를 넣으려 합니다.


## [Meta's Hyperscale Infrastructure: Overview and Insights](https://cacm.acm.org/research/metas-hyperscale-infrastructure-overview-and-insights/)
Chunqiang Tang은 Meta의 하이퍼스케일 인프라와 거기서 얻은 교훈을 개괄합니다. 이 규모의 인프라를 직접 만드는 엔지니어는 드물지만 오늘날 널리 쓰이는 여러 기술이 그곳에서 시작됐다는 것이 저자의 주장입니다. Meta의 엔지니어링 문화는 네 가지를 중심으로 합니다. 지속적 배포를 통한 빠른 개발, 모노레포와 PyTorch, Llama, Presto 같은 오픈 소스 프로젝트를 통한 기술 개방, 별도의 시스템 연구실을 두는 대신 실제 시스템에서 진행하는 연구, 공용 인프라의 표준화입니다(예를 들어 제품들이 키-값 저장소로 ZippyDB를 공통으로 사용합니다). 생산성을 높이기 위해 지속적 배포를 대규모로 확대해 하루에 10만 건이 넘는 설정 변경을 처리하고 서비스의 97%를 완전히 자동으로 배포합니다. 서버리스 함수를 작성하는 엔지니어는 전통적 서비스를 작성하는 엔지니어보다 약 50% 많습니다.

하드웨어 비용을 낮추기 위해 Meta는 전 세계 데이터센터를 하나의 컴퓨터처럼 취급하고, 지역 간에 부하를 자동으로 배분하고 옮깁니다. 하드웨어와 소프트웨어를 함께 설계해 저가 하드웨어의 한계를 보완하고, 데이터를 핫, 웜, 콜드로 나눠 스토리지 계층을 구성합니다. AI에서는 PyTorch와 AI 가속기, 네트워크 인프라, Llama 같은 모델에 이르기까지 전체 스택을 함께 설계합니다. 2020년대가 끝나기 전에 데이터센터 전력의 절반 이상이 AI에 쓰일 것으로 내다봅니다.


## [Incremental Platforms: Monolithic Modular Architecture](https://newsletter.optimistengineer.com/p/incremental-platforms-monolithic)
Marcos F. Lobo는 SaaS 제품을 위한 점진적 아키텍처(incremental architecture) 연재의 첫 글에서 모듈러 모놀리스 아키텍처를 소개합니다. 전체 소스 코드를 하나의 애플리케이션으로 패키징하고 배포합니다. 내부는 책임이 명확한 모듈로 나누고, 각 모듈은 인터페이스와 명시적으로 정의된 계약을 통해 통신합니다. 이 방식은 모놀리스의 단순함을 유지하면서 설계 분리의 이점을 얻습니다. 저자는 모듈 경계를 명확히 정하고 퍼사드(facade) 같은 패턴으로 내부 구현을 숨기라고 권합니다. 모듈별 응집도는 높게, 모듈 간 결합도는 낮게 유지합니다. 나중에 필요하면 모듈을 분리할 수 있도록 패키지 구조에 모듈 구성을 반영합니다. 사용 시나리오를 테스트하고 CI/CD를 적용하며, 의존성 주입이나 메시지 및 이벤트를 통한 통신으로 의존성을 관리합니다.

이 아키텍처의 이점은 다음과 같습니다. 배포 단위가 하나라 배포와 운영이 단순하고, 기능 개발과 리팩터링이 쉽습니다. 모듈 간 호출은 메모리 안에서 이루어져 네트워크 호출보다 빠르고, 트랜잭션의 일관성도 유지하기 쉽습니다. bounded context에 따라 모듈을 나누면 Domain-Driven Design도 잘 적용할 수 있습니다. 저자는 이 구조가 초기 프로젝트, 소규모 팀, 일관성을 중시하는 시스템에 적합하며, 비즈니스 요구가 바뀌면 마이크로서비스로 점진적으로 전환할 수 있는 토대가 된다고 봅니다.


## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[How the Garbage Collector Works in Java, Python, and Go!](https://www.youtube.com/watch?v=3Kqal7QaCCM)


## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![How to Build Idempotent APIs](https://substack-post-media.s3.amazonaws.com/public/images/c3beec9e-cd04-4748-ae7e-3299b42883f6_2360x2824.png)
![12 Algorithms for System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/2f632296-4214-4ec8-a1d2-280e9b7f2696_1280x1532.gif)
![How Kubernetes Works?](https://substack-post-media.s3.amazonaws.com/public/images/65a92a81-f2c5-4aed-9faa-35a66124cffe_1283x1536.gif)
![PostgreSQL 101: The Everything Database](https://substack-post-media.s3.amazonaws.com/public/images/a6903386-4b5f-450e-b64d-839c6fdf8238_1280x1601.gif)
![Top 12 Tips for API Security](https://substack-post-media.s3.amazonaws.com/public/images/06c5ad46-faaf-479b-bde3-b5de8033b4e9_1280x1664.gif)


## Bonus 3: [DesignGurus](https://designgurus.io/)의 흥미로운 이미지

![System Design Master Template](https://www.designgurus.io/_next/image?url=https%3A%2F%2Fstorage.googleapis.com%2Fdownload%2Fstorage%2Fv1%2Fb%2Fdesigngurus-prod.appspot.com%2Fo%2Fee5726e8e29469477b999c100%3Fgeneration%3D1726724098184989%26alt%3Dmedia&w=3840&q=75&dpl=dpl_3Rx6M949Pc1cQKT3QTdj87FcKNdg)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
