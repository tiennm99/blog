---
title: "Newsletter #77"
date: 2026-01-24
tags: ["AI-Assisted", "Newsletter", "Java", "Go", "Kotlin", "Rust", "Error Handling"]
categories: ["Newsletter"]
---

*Newsletter #77을 즐겨 주세요.*

## [Stop Forwarding Errors, Start Designing Them](https://fast.github.io/blog/stop-forwarding-errors-start-designing-them/)

이 글은 Rust 개발자 대부분이 오류를 실제로 처리하지 않고 “전달”만 한다고 주장합니다. 오류를 잡아 대충 감싼 뒤 최대한 빨리 상위 호출자로 넘기기 때문에 원래 메시지는 남지만 맥락은 거의 사라집니다. 저자는 익숙한 도구의 한계를 짚습니다. 실제 장애에는 원인이 여럿인 경우가 많지만 `std::error::Error`는 `source()`를 통해 원인이 선형으로 이어진다고 가정합니다. 스택 트레이스는 비용이 많이 들고, 비동기 코드에서는 오해를 부를 수 있으며, 오류 발생 위치는 알려 주지만 처리 흐름이 어떤 경로를 거쳤는지는 알려 주지 않습니다. `thiserror`는 호출자가 할 수 있는 일이 아니라 오류의 발생 원인을 기준으로 분류합니다. `anyhow`는 맥락 추가가 선택 사항이어서 자주 생략되고, Provide/Request API는 동적 타입에 의존해 동작을 예측하기 어렵습니다.

저자가 제안하는 해법은 오류를 두 대상을 위해 설계하는 것입니다. 기계에는 Apache OpenDAL의 설계처럼 오류 종류를 분류한 평면 구조를 제공하고, 영구적, 일시적, 지속적 등 상태를 분명히 표시합니다. 그러면 프로그램이 중첩된 오류 체인을 따라가지 않고도 재시도할지 중단할지 결정할 수 있습니다. 사람에게는 트리 형태로 맥락을 추적하는 기능을 제공합니다. `#[track_caller]`로 거의 비용 없이 위치를 자동으로 기록하고, `exn` 라이브러리처럼 타입 시스템을 통해 모듈 경계에서 맥락을 반드시 추가하도록 합니다. 오류를 설계할 때는 “새벽 3시에 시스템이 고장 나면 로그에 무엇이 남아 있어야 할까요?”라고 물어야 합니다.

## [Clock Synchronization Is a Nightmare](https://arpitbhayani.me/blogs/clock-sync-nightmare/)

이 글은 분산 시스템의 시간 동기화가 직관보다 훨씬 어려운 이유를 설명합니다. 모든 컴퓨터가 공유하는 “전역 시계”가 없기 때문입니다. 컴퓨터는 32768Hz 주파수로 진동하는 수정으로 시간을 잽니다. 하지만 제조 오차와 온도 변화로 인해 시계에 드리프트(drift)가 생겨, 동시에 시작한 두 컴퓨터도 하루 만에 수백 밀리초 차이가 날 수 있습니다. 두 시계의 순간적인 차이인 스큐(skew)는 발견하기 어려운 오류를 일으킵니다. make를 분산 실행하면 이미 컴파일된 파일이 방금 수정한 소스보다 더 새것처럼 보여 재컴파일하지 않을 수 있습니다. 은행에서는 출금의 타임스탬프가 입금보다 앞설 경우 계좌 잔액이 마이너스인 것처럼 보일 수 있습니다.

물리적 시간에 맞추는 방법에는 네트워크 지연을 왕복 시간의 절반으로 추정하는 Cristian 알고리즘, 여러 컴퓨터의 평균을 구해 상대적인 조정량을 전달하는 Berkeley 알고리즘, 원자시계나 GPS를 기준으로 계층을 구성해 인터넷에서도 밀리초 수준의 정확도를 얻는 NTP, 네트워크 카드에서 하드웨어 타임스탬프를 찍어 마이크로초 미만의 정확도를 얻는 PTP가 있습니다. Google Spanner의 TrueTime은 하나의 시점 대신 불확실성을 나타내는 시간 구간을 반환합니다. 논리 시계에는 실제 시간 대신 인과관계를 포착하는 Lamport 타임스탬프와 벡터 시계, 그리고 두 접근을 결합해 CockroachDB에서 사용하는 하이브리드 논리 시계가 있습니다. 결론적으로 완벽한 동기화는 없으며 시스템 요구에 따라 정확도, 지연 시간, 복잡성 사이에서 절충해야 합니다.

## [Java - Learning Roadmap](https://nemorize.com/roadmaps/java)

Nemorize의 체계적인 Java 학습 로드맵은 기초부터 엔터프라이즈 애플리케이션 개발까지 안내합니다. 먼저 Linux 기초, Git 버전 관리, IDE 선택 등 준비를 다룹니다. 다음으로 클래스, 객체, 상속, 다형성, 캡슐화, 추상화 등 객체 지향 프로그래밍을 배웁니다. 이어 Collections Framework, 예외 처리, Streams 등 언어의 핵심으로 넘어갑니다. 심화 주제에는 동시성 프로그래밍과 멀티스레딩, JVM의 내부 동작, 디자인 패턴, 의존성 주입이 포함됩니다.

마지막 부분은 단위·통합·계약 테스트, Maven과 Gradle 같은 빌드 도구, 데이터베이스 사용, 엔터프라이즈 애플리케이션을 위한 Spring Boot, Clean Code와 SOLID 원칙, API 설계, 시스템 모니터링 등 실무 기술에 초점을 맞춥니다. 주제마다 글을 읽고, 질문으로 연습하고, 진도를 확인하는 세 단계를 거칩니다. 진도를 확인하려면 로그인해야 합니다. 글을 작성할 당시 44개 주제 중 약 14개에 강의가 마련됐고 나머지는 순차적으로 추가되고 있었습니다. Java를 어떤 순서로 공부해야 할지 알고 싶은 입문자에게 참고할 만한 학습 틀입니다.

## [The Ultimate Guide to Successfully Adopting Kotlin in a Java-Dominated Environment](https://blog.jetbrains.com/kotlin/2025/12/the-ultimate-guide-to-successfully-adopting-kotlin-in-a-java-dominated-environment/)

JetBrains의 가이드는 Java를 주로 쓰는 회사에 Kotlin을 도입하는 일이 스위치 하나를 켜거나 시스템 전체를 다시 작성하는 문제가 아니라 사람, 시점, 위험, 신뢰에 관한 문제라고 봅니다. 로드맵은 다섯 단계입니다. 먼저 Kotest와 MockK를 사용해 테스트 코드에서 Kotlin에 익숙해집니다. 운영 환경에 영향을 주지 않으면서 “이 언어로 일하는 편이 더 편한가?”에 답할 수 있습니다. 다음으로 새 서비스를 작성하거나 기존 시스템에 Kotlin 모듈을 추가해 실제 프로젝트에서 평가합니다. “Kotlin 문법으로 Java 작성하기”라는 함정을 피해야 합니다. 정적 유틸리티 클래스 대신 확장 함수, Optional 대신 nullable 타입, 장황한 코드 대신 data class를 사용합니다.

세 번째 단계는 짧은 시연, 시작용 예제 저장소, 페어 프로그래밍으로 사내 지지를 얻는 것입니다. 네 번째는 비즈니스 관점에서 경영진을 설득하는 일입니다. 유지보수할 코드가 줄고, 널 안전성 덕에 오류가 줄며, Java와 완전히 호환되므로 다시 작성할 필요가 없고, 교육 비용도 예측하기 쉽습니다. 마지막으로 조직 전체로 확대할 때는 각 시스템의 수명 주기에 맞춰 접근합니다. 곧 사용을 중단할 애플리케이션은 그대로 두고 새 프로젝트는 Kotlin을 기본으로 삼으며 운영 중인 시스템은 점진적으로 전환합니다. IDE의 변환 도구, JSpecify의 널 안전성 애너테이션, AI를 활용한 리팩터링을 이용할 수 있습니다.

## [Rust vs Go](https://bitfieldconsulting.com/posts/rust-vs-go)

이 글은 성능, 단순성, 안전성, 기능, 확장성, 동시성 프로그래밍 등 여러 면에서 Rust와 Go를 비교하고, “중대한 작업에는 Rust, 비용을 줄이는 데는 Go”라고 요약합니다. 둘 다 빌드 결과로 작고 빠른 실행 파일을 만드는 컴파일 언어이며 gofmt, rustfmt 같은 좋은 도구를 갖췄습니다. 차이는 철학에 있습니다. Go는 작고 배우기 쉬우며 컴파일이 빠른 언어입니다. 가비지 컬렉터를 쓰고 개발 속도와 안정성을 우선하며, 고루틴과 채널 덕분에 동시성 프로그래밍이 매우 쉽습니다. Rust는 정확성, 성능, 저수준 제어를 우선합니다. 빌릴 수 있는 참조를 검사하는 borrow checker로 컴파일 시점에 메모리 오류를 막고 가비지 컬렉터가 필요 없는 대신, 배우려면 더 많은 노력이 듭니다.

오류를 처리할 때 Go는 `if err != nil`로 명시적으로 검사하고, Rust는 `Option`/`Result` 타입과 `?` 연산자를 사용합니다. Go는 빠르게 익히고 프로토타입을 만들어 비용을 줄여야 하는 웹 서비스, 마이크로서비스, 인프라 도구, 업무 자동화에 적합합니다. Rust는 신뢰성과 성능, 효율적인 자원 사용이 결정적으로 중요한 자동차, 항공, 의료 기기, 산업 자동화에서 강점을 보입니다. 저자는 두 언어를 서로 대립하는 것이 아니라 보완하는 도구로 봅니다. “Rust와 Go 중 무엇을 배워야 하나요?”에 대한 답은 둘 다 배우라는 것입니다.

## [The most popular Go dependency is…](https://blog.thibaut-rousseau.com/blog/the-most-popular-go-dependency-is/)

저자는 Go 생태계에서 가장 많이 의존하는 라이브러리를 알아내기 위해 Go의 중앙 프록시 인프라를 활용했습니다. 저장소마다 복제하는 대신 index.golang.org에서 전체 인덱스를 받았습니다. 이 인덱스에는 Go 프록시가 도입된 2019년부터 공개된 모든 모듈 버전이 들어 있습니다. 이어 proxy.golang.org에서 각 모듈의 go.mod를 받아 의존성을 추출하고 전부 그래프 데이터베이스 Neo4j에 넣었습니다. 결과는 노드 약 4,000만 개와 관계 약 4억 개로 구성된 그래프였습니다. 이 데이터 세트에서 버전을 나타내는 노드 하나당 직접 의존 관계가 평균 약 10개였습니다.

순위 맨 위는 259,237개 모듈이 의존하는 testify로, 다음 순위와 차이가 큽니다. 이어 google/uuid(104,877개), golang.org/x/crypto(100,633개), grpc(97,228개), cobra(93,062개), pkg/errors(92,491개), golang.org/x/net, protobuf, logrus, viper 순입니다. 테스트와 유틸리티 라이브러리가 우세하고, 표준 라이브러리의 확장 패키지(golang.org/x/)도 상위권에 자리합니다. pkg/errors는 오래전에 개발이 중단됐지만 v0.9.1에만 2025년 기준으로 16,001개 모듈이 간접적으로 의존합니다. 글은 Cypher로 Neo4j를 조회해 직접 의존성과 전이 의존성을 찾는 방법도 보여 줍니다. 이런 분석에 그래프 데이터베이스가 적합하다는 사례입니다. 저자는 커뮤니티에서 직접 조회할 수 있도록 BitTorrent로 데이터 덤프를 공유하고, GitHub 별 수 같은 정보도 추가할 계획입니다.

## [go.sum Is Not a Lockfile](https://words.filippo.io/gosum/)

Filippo Valsorda는 go.sum을 Node의 package-lock.json이나 Rust의 Cargo.lock 같은 잠금 파일로 보는 흔한 오해를 짚습니다. 하지만 go.sum은 실제로는 Go Checksum Database의 로컬 캐시일 뿐이며, 모듈 버전과 해당 버전의 암호학적 해시를 연결하는 표입니다. go.sum에 기록된 버전이 사용될 수도 있고 사용되지 않을 수도 있으며, 이 파일은 버전을 선택하는 데 전혀 관여하지 않습니다. 빌드 결과에 영향을 주지 않기 때문에 초기 모듈 설계에서는 기본으로 활성화되지도 않았습니다. go.sum의 유일한 역할은 보안입니다. Checksum Database는 생태계 전체가 같은 버전의 모듈에 대해 동일한 내용을 받도록 보장합니다. go.sum은 이 보장을 외부에 의존하지 않고 로컬에서 적용하는 데 도움이 됩니다.

살펴볼 파일은 매니페스트와 잠금 파일의 역할을 겸하는 go.mod입니다. 2021년 8월 출시된 Go 1.17부터 주 모듈을 빌드하고 테스트하는 데 필요한 모든 전이 의존성을 정확한 버전과 함께 사람이 읽을 수 있는 파일 하나에 나열합니다. Go는 이 방식과 최소 버전 선택(MVS)을 통해 다이아몬드 의존성 충돌을 피하고, 의존성에 아직 없는 기능을 실수로 사용하거나 새 의존성을 추가할 때 침해됐을 수도 있는 최신 버전을 자동으로 받는 일도 피합니다. 패키지 해석은 거의 즉시 끝나 눈에 띄지 않습니다. 의존성 그래프를 분석할 때는 golang.org/x/mod/modfile 패키지나 `go mod edit -json` 명령으로 go.mod를 읽고, go.sum은 절대 분석하지 말아야 합니다.

## [Forgejo Actions Notification Development](https://chris-besch.com/articles/forgejo_actions_notification/)

Christopher Besch는 GitHub이나 GitLab과 비슷한 셀프 호스팅 소스 코드 관리 플랫폼 Forgejo에 기여한 경험을 공유합니다. 저자는 CI 워크플로가 실패하면 이메일과 웹훅으로 알리는 기능이 필요했지만 당시 Forgejo에 없어서 직접 만들었습니다. 글은 Go 프로젝트가 go.mod를 쓰는 모듈과 패키지로 코드를 구성하고 NPM 같은 중앙 패키지 저장소를 사용하지 않는다고 설명합니다. 이어 Forgejo의 계층 구조를 다룹니다. `/routers`는 API와 웹 인터페이스, `/services`는 비즈니스 로직, `/models`는 데이터베이스 접근, `/modules`는 독립적인 구성 요소를 담당합니다. 하위 계층의 코드는 상위 계층을 임포트할 수 없습니다. 순환 의존성을 피하기 위해 Forgejo는 `forgejo.org/services/notify`에서 발행-구독 방식을 씁니다. 패키지가 주제에 메시지를 발행하면 다른 패키지가 그 주제를 구독해 받습니다.

리뷰하기 쉽도록 기능을 풀 리퀘스트 네 개로 나눴습니다. PR #7510은 아키텍처에 맞춰 코드를 `/models/actions`에서 `/services/actions`로 옮깁니다. PR #7491은 발행-구독 시스템에 `ActionRunNowDone` 주제를 추가합니다. PR #7509는 메일 서비스가 이 주제를 구독해 워크플로 실패나 복구를 알리게 합니다. PR #7508은 웹훅을 보냅니다. 동시에 진행된 다른 변경과 충돌해 struct의 이름을 바꿔야 했던 일도 소개합니다. 마지막 부분은 디버그 정보를 포함해 Forgejo를 빌드하고 Forgejo Runner, Docker의 MailDev 메일 서버, 웹훅을 받는 Node.js 스크립트를 실행하는 등 개발 환경을 구성하는 방법을 안내합니다. 단위 테스트와 통합 테스트 실행, Delve로 디버깅하는 방법도 다룹니다. 저자에 따르면 프로젝트 유지보수 담당자가 기여 코드를 신뢰하게 하려면 충분한 테스트를 작성하는 것이 핵심입니다.

### Bonus

**이미지:**

![Message Brokers 101](https://substackcdn.com/image/fetch/w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F3ec94ed4-46b2-40bd-8d28-a25fdde639c8_2250x2624.png)
![Cloud Load Balancer Cheat Sheet](https://substackcdn.com/image/fetch/$s_!hXRV!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe99863c7-7ab7-4f61-9961-af7e4c6ee64f.png)
![How CQRS Works?](https://substackcdn.com/image/fetch/$s_!XvtW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1ded3402-4eb5-4818-861f-7661f1cefe82.tif)
![How does Docker Work?](https://substackcdn.com/image/fetch/$s_!SUjA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd91a5538-a69e-468c-bf83-058bb78753ca_2360x2770.png)
![Containerization Explained: From Build to Runtime](https://substackcdn.com/image/fetch/$s_!4qBZ!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Ff0945414-9cea-4e64-8dd4-3abcc404f73e_2360x2960.png)
![Must-Know Message Broker Patterns](https://substackcdn.com/image/fetch/$s_!n8BK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa51a75cc-09a9-4fed-af8a-c32a64f8ab60_2250x2624.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
