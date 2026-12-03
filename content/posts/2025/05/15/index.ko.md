---
title: "Newsletter #28"
date: 2025-05-15
tags: [ "AI-Assisted", "Java", "JDK 24", "Garbage Collection", "Project Reactor", "Machine Learning", "Build Automation" ]
categories: [ "Newsletter" ]
---

*Newsletter #28을 즐겨 주세요.*

## [How Airbnb Measures Listing Lifetime Value](https://medium.com/airbnb-engineering/how-airbnb-measures-listing-lifetime-value-a603bf05142c)

Airbnb 데이터 과학팀은 판매자와 구매자가 여럿 참여하는 양면 플랫폼에서 숙소 하나의 생애 가치(Listing Lifetime Value, LTV)를 측정하는 체계를 소개합니다. 이 체계는 세 지표로 구성됩니다. 기본 LTV는 앞으로 365일 동안 숙소 하나가 받을 것으로 예상되는 예약을 합산한 값입니다. 예약 가능 일정, 가격, 위치, 호스트 활동 기간 같은 특성으로 머신러닝 모델이 추정한 뒤 현재 가치로 환산합니다. 증분 LTV는 다른 숙소의 수요를 "잠식하는" 부분, 즉 해당 숙소가 없어도 발생했을 예약을 기본 LTV에서 뺀 값입니다. 마지막으로 마케팅 증분 LTV는 자체 캠페인이 실제로 추가한 가치를 측정합니다.

적용 과정에는 세 가지 어려움이 있었습니다. 첫째, 학습용 레이블을 365일 뒤에야 얻으므로 코로나19 때처럼 시장이 요동치면 모델이 잘못된 예측을 내기 쉽습니다. 팀은 학습 기간을 줄이고 세밀한 지역 데이터를 추가한 뒤 LightGBM으로 전환했습니다. 둘째, 증분 효과의 "실제값"은 직접 관찰할 수 없습니다. 팀은 각 세그먼트의 총공급과 총수요가 어떻게 예약을 만들어 내는지 나타내는 생산 함수를 추정했습니다. 수요가 많고 공급이 적은 세그먼트에서는 새 숙소의 증분 가치가 더 큽니다. 셋째, 불확실성에 대응하기 위해 실제로 받은 예약 수를 바탕으로 매일 예측을 조정합니다.

## [Six JDK 24 Features You Should Know About](https://foojay.io/today/six-jdk-24-features-you-should-know-about/)

Azul의 Simon Ritter는 JDK 24에서 눈여겨볼 기능 여섯 가지를 정리합니다. 2025년 3월 18일에 출시된 이 버전에는 JEP 24개가 들어 있습니다. Java가 6개월 주기로 릴리스하기 시작한 이래 가장 많은 수입니다. Project Leyden의 JEP 483은 Application Class Data Sharing을 기반으로 애플리케이션 클래스를 로드하고 링크한 상태로 JVM을 시작할 수 있게 해 시작 시간을 줄입니다. JEP 485(Stream Gatherers)는 개발자가 Stream의 중간 연산을 직접 정의할 수 있도록 Gatherer 인터페이스를 추가합니다. Collector가 최종 연산을 지원하는 것과 비슷합니다. JEP 491은 가상 스레드의 큰 제약 하나를 없앱니다. 이전에는 모니터가 캐리어 스레드에 연결되어 synchronized 블록에서 가상 스레드가 블로킹되면 캐리어 스레드에 "고정"됐습니다. 이제 모니터는 가상 스레드 자체에 연결됩니다.

나머지 세 JEP는 기존 기능을 정리합니다. JEP 486은 JDK 17부터 사용 중단 예정으로 표시되었으며 서버 측 코드를 보호하는 데 거의 쓰이지 않던 Security Manager를 영구적으로 비활성화합니다. 여기에 의존하는 애플리케이션은 업그레이드할 때 아키텍처를 변경해야 할 수 있습니다. JEP 498은 sun.misc.Unsafe의 메모리 접근 메서드를 처음 호출할 때 JVM이 경고를 내도록 해 VarHandle과 Foreign Function & Memory API로의 전환을 권장합니다. JEP 501은 32비트 x86 포트를 향후 제거 대상으로 지정합니다. 이 포트는 현재 Linux에만 남아 있으며 Windows 버전은 JDK 21에서 제거됐습니다. 다음 장기 지원 버전인 JDK 25로 옮기기 전에 읽어 볼 만한 간결한 요약입니다.

## [JavaOne 2025: Function and Memory Access in Pure Java](https://www.infoq.com/news/2025/04/foreign-function-minborg/)

InfoQ의 이 글은 Oracle의 Per-Åke Minborg가 JavaOne 2025에서 Foreign Function & Memory API(FFM, JEP 454)를 소개한 발표를 전합니다. FFM은 JNI를 대체하려는 Project Panama의 일환으로 JDK 22에 정식 도입됐습니다. Minborg에 따르면 JNI에서는 Java와 C를 오류가 나기 쉬운 방식으로 결합해야 해 유지보수와 배포 비용이 큽니다. 데이터 전달이 번거롭고, 기본 타입과 Java 객체만 지원하며, 메모리를 능동적으로 해제하지 못하고 ByteBuffer로는 약 2GB의 주소 공간만 다룰 수 있습니다. JNA, JNR, JavaCPP 같은 라이브러리가 이를 개선하려 했지만 널리 채택되지는 않았습니다.

메모리 측면에서 `MemorySegment`는 64비트 주소를 갖는 연속 메모리 영역을 나타냅니다. 범위를 벗어난 접근, 해제 후 접근, 허용되지 않은 스레드의 접근을 막습니다. 메모리 영역의 수명은 Global, Auto, Confined, Shared의 네 가지 `Arena` 유형으로 관리합니다. `ValueLayout`과 `MemoryLayout`으로 데이터 구조를 기술하면 오프셋을 직접 계산하는 대신 `VarHandle`을 얻을 수 있습니다. 최상의 성능을 내려면 `VarHandle`을 `final`로 선언하는 것이 중요합니다. 함수 측면에서는 `jextract`가 네이티브 라이브러리 헤더에서 Java 바인딩을 자동으로 생성해, 예를 들어 Java에서 C의 `qsort` 함수를 바로 호출할 수 있습니다. FFM을 사용하면 네이티브 메모리에 안전하고 효율적으로 접근하고, C 코드를 쓰고 유지보수할 필요 없이 순수 Java 코드로 네이티브 함수를 호출할 수 있습니다.

## [Ultimate Guide to Project Reactor, Thread-Locals and Context Propagation](https://4comprehension.com/ultimate-guide-to-project-reactor-thread-locals-and-context-propagation/)

Grzegorz Piwowarek은 Project Reactor에서 컨텍스트 전파(context propagation)가 까다로운 이유를 설명합니다. `ThreadLocal<X>`는 본질적으로 `Map<Thread, X>`와 비슷합니다. 리액티브 체인이 `publishOn()` 같은 연산자를 거쳐 다른 스레드로 넘어가면 도중에 ThreadLocal 값을 잃게 됩니다. 기본 해법은 Reactor의 Context입니다. `contextWrite()`로 값을 기록하고, `map()`을 `flatMap()`으로 바꿔 `Mono.deferContextual()`과 함께 사용해 값을 읽습니다. 리액티브 체인에 들어가기 전에 값을 구할 수 있다면 일반 변수로 간단하게 처리해도 된다고 덧붙입니다.

더 어려운 부분은 MDC 로깅 같은 ThreadLocal 기반 도구와의 통합입니다. 람다를 실행하기 전에 매번 값을 MDC로 복원해야 합니다. execute-around 패턴으로 반복 작업을 `withMDC` 유틸리티 메서드에 묶을 수 있습니다. `doOnNext()`에서는 Context에 접근할 수 없으므로 대신 `doOnEach()`에서 `onNext` 신호인지 확인하고 `Signal` 객체에서 컨텍스트를 얻을 수 있습니다. 마지막 방법은 자동 컨텍스트 전파입니다. `io.micrometer:context-propagation`을 추가하고 `Hooks.enableAutomaticContextPropagation()`을 호출한 다음 `ThreadLocalAccessor`를 등록하면 Reactor가 단계마다 값을 자동으로 복원합니다. 편리하지만 수동 방식보다 비용이 클 수 있으며 JVM 전체에 적용되는 설정이라 프로세스 안의 모든 Reactor 체인에 영향을 줍니다. 상황에 맞게 적용 여부를 판단해야 합니다.

## [JDK 24 G1/Parallel/Serial GC Changes](https://tschatzl.github.io/2025/04/01/jdk24-g1-serial-parallel-gc-changes.html)

Oracle의 Thomas Schatzl은 JDK 24에서 stop-the-world 가비지 컬렉터가 어떻게 바뀌었는지 정리합니다. Parallel GC의 객체 이동 루프에서 불필요한 동기화 연산 몇 가지를 제거했고(JDK-8269870), Serial GC는 계속 정리하고 리팩터링했습니다. 가장 큰 변화는 G1에 있습니다. G1은 일시 정지 시간 목표를 맞추기 위해 메모리 복사나 참조 갱신 비용을 예측합니다. 오래된 SPARC 머신에서 측정한 초기값이 지나치게 보수적이라 적응하기까지 약 30회의 수집이 필요했습니다. JDK-8343189에서는 첫 실측값으로 기본값을 바로 덮어써 훨씬 빠르게 적응합니다. 그 대신 처음 몇 차례는 정지 시간 목표를 넘길 수 있습니다. G1은 젊은 세대 전체의 remembered set도 하나의 단위로 관리해(JDK-8336086) 중복을 줄이고 네이티브 메모리를 아낍니다.

저자는 JDK 25 로드맵도 소개합니다. 오래된 세대에 속한 영역의 remembered set을 통합하는 변경(JDK-8343782)은 이미 반영됐습니다. G1의 쓰기 장벽(write barrier)은 전면 재설계되어 처리량 최대 10% 증가, 더 짧은 정지 시간, 더 나은 코드 생성을 기대할 수 있습니다. 그 대신 힙 크기의 약 0.2%에 해당하는 별도의 정적 메모리 블록이 필요합니다. Microsoft와 Google의 기여로 ZGC처럼 Automatic Heap Sizing을 이 컬렉터들에 도입하는 방안과, 리소스가 적은 환경에서도 Serial GC 대신 G1을 실제 기본 컬렉터로 삼는 방안도 논의 중입니다.

## [Making Makefiles for fun and profit](https://dev.to/aws/making-makefiles-for-fun-and-profit-kl6)

AWS의 Darko Mesaroš는 Stuart Feldman이 개발자들이 수정한 파일의 재컴파일을 잊지 않도록 만든, 48년 된 빌드 자동화 도구 `make`를 돌아봅니다. 모든 것을 다시 컴파일하는 `build.sh` 스크립트와 달리 `make`는 바뀐 부분만 다시 빌드합니다. 저자는 C 프로젝트의 Makefile을 하나씩 살펴봅니다. 변수(make에서는 매크로라고 부름), 기본으로 실행되는 `all` 타깃, 내장 매크로 `$@`와 `$^`를 사용하는 링크 규칙, 각 파일을 컴파일하는 패턴 규칙 `%.o: %.c`, 정리용 `clean` 타깃, 같은 이름의 파일이 있어도 충돌하지 않게 하는 `.PHONY`를 다룹니다.

후반부에서는 C 이외에도 `make`를 활용하는 방법을 보여 줍니다. 운영체제를 감지하고 `terraform destroy`를 실행하기 전에 충분히 경고하는 Terraform 자동화, Docker에 Postgres와 Redis를 띄워 Rust 프로젝트의 로컬 개발 환경을 구성하는 방법, TypeScript와 Rust로 작성한 AWS CDK 프로젝트에서 설치, 빌드, 일부 또는 전체 배포 및 DynamoDB Local을 활용한 로컬 테스트를 관리하는 방법이 나옵니다. AWS Amplify를 활용해 S3에 정적 사이트를 배포하는 예도 있습니다. 읽기 어려운 문법을 피하기 위해 저자는 Amazon Q Developer CLI로 Makefile을 자동 생성합니다. Amplify 애플리케이션 ID를 동적으로 조회하는 작업까지 맡깁니다. 오래된 도구도 여전히 쓸 만하며, AI 도우미가 처음 배우는 부담을 낮춰 주면 특히 그렇습니다.

## [Improving Pinterest Search Relevance Using Large Language Models](https://medium.com/pinterest-engineering/improving-pinterest-search-relevance-using-large-language-models-4cd938d4e892)

Pinterest 엔지니어링 팀은 대규모 언어 모델(LLM)로 검색 결과의 관련성을 높인 방법을 공유합니다. 관련성은 과거의 참여 횟수에 그치지 않고 각 Pin이 실제 검색 의도를 얼마나 잘 충족하는지를 뜻합니다. "교사" 모델은 검색어와 Pin 설명 텍스트를 함께 입력으로 받는 크로스 인코더입니다. 사람이 레이블을 붙인 데이터를 사용해 다중 클래스 분류 문제로 미세 조정했습니다. Pin 텍스트에는 제목과 설명, BLIP가 생성한 이미지 캡션, 참여가 가장 많았던 검색어, 사용자가 Pin을 저장한 보드의 이름, 연결 페이지 제목을 보탰습니다. 실험에서 qLoRA로 미세 조정한 Llama-3-8B는 정확도에서 다국어 BERT를 12.5%, 기준 모델을 19.7% 앞섰습니다.

LLM을 직접 제공하기에는 느리고 비용이 커 Pinterest는 지식 증류를 사용합니다. 교사 모델이 매일 수십억 행의 데이터에 레이블을 붙인 다음, SearchSAGE, PinSAGE, 이미지 임베딩 등과 BM25 같은 텍스트 매칭 특성으로 가벼운 "학생" 모델을 학습시킵니다. 다국어 교사 모델 덕분에 레이블 데이터가 없는 언어와 국가에도 잘 일반화됐습니다. A/B 테스트에서는 nDCG@20 기준 관련성이 2.18% 높아졌고 검색 완료율은 1.5% 넘게 올랐습니다. 다음 단계로는 LLM 직접 서빙, 비전-언어 모델, 능동 학습을 살펴볼 계획입니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
