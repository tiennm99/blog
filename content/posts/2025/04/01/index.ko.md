---
title: "Newsletter #9"
date: 2025-04-01
tags: ["AI-Assisted", "Newsletter", "Infrastructure", "Java", "Go", "Redis", "Observability"]
categories: [ "Newsletter" ]
---

*Newsletter #9를 즐겨 주세요.*

## [To avoid being replaced by LLMs, do what they can't](https://www.seangoedecke.com/what-llms-cant-do/)

Sean Goedecke는 대규모 언어 모델(LLM)이 코드를 점점 더 잘 쓰게 되는 상황에서 소프트웨어 엔지니어가 어떻게 대응할지 단기, 중기, 장기로 나누어 조언합니다. 당장은 AI 도구를 최대한 활용하고, AI 프로젝트에 참여할 수 있도록 언어 모델의 작동 원리를 익히며, 승진을 위해 노력하라고 합니다. 주니어 직급이 먼저 대체될 가능성이 높기 때문입니다. 대기업은 그렇게 빠르게 바뀌지 않으므로 이 단계는 적어도 5년간 이어질 수 있다고 봅니다.

중기적으로는 대규모 시스템의 레거시 코드에 깊이 관여하라고 권합니다. 현재 LLM은 문제가 명확하고 범위가 좁으며 검증이 쉽고 코드 양이 적은 알고리즘 경진대회에서 가장 강합니다. 오래된 시스템에 기능을 추가할 때는 요구 사항이 모호하고 검증하기 어려우며 코드가 수백만 줄에 이릅니다. 이 일을 잘하려면 LLM이 방대한 맥락을 다룰 수 있어야 하고 더 나은 평가 체계(eval)도 필요하지만, 관련 데이터는 회사마다 비공개 저장소에 흩어져 있습니다. 장기적으로 LLM이 가장 대체하기 어려운 것은 책임입니다. 엔지니어는 잘못되면 그 결과를 감당해야 하므로 신뢰를 받습니다. LLM은 잃을 것이 없습니다. 따라서 기업은 LLM을 감독하고 LLM의 계획을 사람이 믿고 의지할 수 있는 약속으로 바꿔 줄 엔지니어를 적어도 한 명은 필요로 할 것입니다.

## [How Instagram Scaled Its Infrastructure To Support a Billion Users](https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure)

ByteByteGo는 직원 13명이 AWS에서 운영하던 사진 공유 앱 Instagram이 사용자 10억 명이 넘는 플랫폼이 되기까지 인프라를 확장한 과정을 정리합니다. 초창기에는 주말이 오기 전에 팀이 직접 서버를 추가해야 했고, 데이터베이스가 자주 과부하됐으며, 모니터링과 로드 밸런싱은 아직 자동화되지 않았습니다. Facebook에 합류한 뒤 Instagram은 Facebook의 데이터센터로 옮겨 세 방향으로 확장했습니다. 서버와 데이터센터를 늘려 수평 확장하고, 쿼리를 묶고 캐시를 쓰며 CPU 사용량이 큰 Python 함수를 C++로 다시 작성해 서버별 성능을 높였습니다. 하루 40회 넘는 지속적 배포를 바탕으로 엔지니어링 팀도 키웠습니다.

아키텍처에서는 Django가 요청을 처리합니다. RabbitMQ와 Celery는 알림 발송 같은 비동기 작업을 맡고, PostgreSQL은 강한 일관성이 필요한 정형 데이터를 저장합니다. Cassandra는 피드와 활동 로그 같은 분산 데이터를 저장하며, Memcached는 캐시로 쓰이고, Haystack은 사진과 동영상을 저장합니다. 눈에 띄는 기법은 thundering herd 현상을 막는 Memcache Lease입니다. 캐시 데이터가 만료되면 처음으로 "lease"를 받은 서버만 데이터베이스에 쿼리할 수 있고, 다른 서버는 기다리거나 기존 값을 잠시 사용합니다. 배포 절차에는 코드 리뷰, 자동 테스트, 소규모 서버 그룹에 대한 카나리 배포, 함수 단위 CPU 사용량 모니터링이 포함됩니다.

## [The State of Scala & Clojure Surveys](https://www.jvm-weekly.com/p/the-state-of-scala-and-clojure-surveys)

JVM Weekly의 Artur Skowronski는 Scala와 Clojure에 관한 최근 설문 두 건을 살펴봅니다. VirtusLab이 2024년 말 232명을 대상으로 실시한 Scala 설문에서는 93.1%가 Scala를 좋아하거나 매우 좋아한다고 답했습니다. 프로젝트의 평균 연령은 이미 7년이어서 대부분 오래된 시스템입니다. 널리 쓰이는 생태계는 Typelevel(41.8%), Akka(35.3%), ZIO(23.3%)이며, 프로젝트의 53%는 여러 생태계를 함께 사용합니다. 상용 프로젝트 가운데 Scala 3로 옮긴 비율은 아직 22.4%입니다. 가장 큰 문제 세 가지는 느린 컴파일, 생태계 분산으로 인한 Scala 3 업그레이드의 어려움, 오래된 프로젝트를 유지보수할 인력과 자원의 부족입니다. 채용도 어렵습니다. 56.5%는 Scala 개발자를 어디서 찾아야 할지 모르며, 기업의 23.2%가 Kotlin, Rust, Go로 옮기는 방안을 검토 중입니다. 그래도 88.4%는 새 프로젝트에 Scala를 선택하겠다고 답했습니다.

State of Clojure 2024 설문에서는 응답자의 73%가 업무에 Clojure를 쓰며, 주된 용도는 웹 개발과 기업용 애플리케이션이었습니다. 58%는 Clojure 1.12로 업그레이드했고 54%는 Java 21 LTS에서 실행합니다. 새로 추가된 문항은 Clojure의 방언(dialect)에 관한 것입니다. Babashka는 JVM 시작을 기다리지 않고 스크립트를 빠르게 실행할 수 있어 인기가 높습니다. ClojureDart는 Clojure를 웹과 모바일용 Dart 생태계로 가져오며, Squint, Jank, Cherry 같은 실험 프로젝트도 있습니다. 입문자에게 가장 어려운 부분은 여전히 매크로와 동형성(homoiconicity)을 이해하는 것입니다.

## [LinkedIn Integrates Protocol Buffers With Rest.li for Improved Microservices Performance](https://www.linkedin.com/blog/engineering/infrastructure/linkedin-integrates-protocol-buffers-with-rest-li-for-improved-m)

Karthik Ramgopal과 Aman Gupta는 LinkedIn이 오픈 소스 REST 프레임워크 Rest.li의 기본 직렬화 형식을 JSON에서 Protocol Buffers(Protobuf)로 바꾼 방법을 공유합니다. Rest.li는 운영 환경의 API 엔드포인트 5만 개 이상에서 사용됩니다. JSON은 읽기 쉽고 여러 언어에서 지원하지만, 텍스트 형식이라 크기가 크고 대역폭을 많이 쓰며 직렬화와 역직렬화도 느려 성능 병목이 됐습니다. 팀은 Flatbuffers, Cap'n'Proto, MessagePack, CBOR, Kryo 등을 검토한 뒤 메시지 크기, 직렬화 속도, LinkedIn이 쓰는 언어에 대한 지원을 가장 잘 충족한 Protobuf를 골랐습니다.

문제는 Rest.li의 PDL 데이터 모델에 Protobuf가 요구하는 필드 번호가 없었다는 점입니다. 팀은 필드 이름과 정수를 양방향으로 연결하는 심볼 테이블(symbol table)로 이를 해결했습니다. 서비스는 시작할 때 테이블을 자동으로 만들고, 클라이언트는 테이블을 가져와 캐시합니다. 웹과 모바일 애플리케이션에서는 컴파일할 때 테이블을 생성하며 기존 항목은 삭제하지 않고 새 항목만 추가합니다. 전환은 클라이언트 측 설정으로 점진적으로 활성화했습니다. 평균 처리량은 응답에서 6.25%, 요청에서 1.77% 늘었고, 메시지가 큰 서비스는 지연 시간이 최대 60% 줄었습니다. 눈에 띄게 느려진 서비스는 없었습니다. LinkedIn의 다음 단계는 Rest.li에서 gRPC로 점차 전환하는 것입니다.

## [Story: Redis and its creator antirez](https://blog.brachiosoft.com/en/posts/redis/)

Brachiosoft는 Redis를 만든 Salvatore Sanfilippo(antirez)의 여정을 이야기합니다. 시칠리아에서 자란 antirez는 여섯 살에 TI99/4A 컴퓨터를 접하고 아버지에게 BASIC을 배웠습니다. 십 대에 몇 년 동안 프로그래밍을 쉬다가 열여덟, 열아홉 살 무렵 돌아와 C를 독학하고 ping 프로그램에서 취약점을 발견했습니다. Bugtraq에 발표한 글을 계기로 밀라노의 보안 회사 SECLAB에서 일하게 됐습니다. 그곳에서 Idle Scan 기법을 고안하고 hping 도구를 만들었으며, 6개월 뒤 시칠리아로 돌아갔습니다.

Redis는 antirez가 2007년에 공개한 실시간 웹 방문 분석 도구 LLOOGG에서 출발했습니다. 모든 작업에 디스크 읽기와 쓰기가 필요했던 MySQL로는 처리 속도를 따라잡을 수 없었습니다. 그는 Tcl로 LMDB라는 인메모리 데이터베이스 프로토타입을 만든 뒤 C로 다시 작성해 2009년에 Redis를 공개했습니다. Hacker News의 초기 반응은 미지근했지만 곧 주요 사용자가 나타났습니다. GitHub는 Redis로 작업 큐 Resque를 만들었고, Instagram은 완전히 Redis에 기반한 시스템을 구축했으며, Twitter는 타임라인 솔루션을 만들기 위해 그를 본사에 여러 차례 초대했습니다. 이후 VMware가 Redis 개발에 전념할 수 있도록 지원했고, 그는 Pivotal과 Redis Labs로 옮겨 갔습니다. 10년 넘게 Redis를 맡은 그는 2020년에 유지보수에서 물러났습니다. 코드를 예술 작품처럼 아름답게 유지하려는 마음과 거대한 사용자 커뮤니티의 현실적인 요구 사이에서 계속 균형을 잡는 데 지쳤기 때문입니다.

## [Tracing: structured logging, but better in every way](https://andydote.co.uk/2023/09/19/tracing-is-better/)

Andy Dote는 트레이싱이 로깅보다 모든 면에서 낫다고 보는 이유와 로그에서 트레이스로 점진적으로 전환하는 방법을 설명합니다. 저자에 따르면 debug, info, warning 같은 로그 레벨은 의미가 없을 때가 많습니다. 텍스트 메시지는 느린 전문 검색을 해야 찾을 수 있고, 로그 출력은 화면에 찍히는 다른 내용과 섞이며, 로그 줄 사이에 인과관계가 없습니다. 시간 데이터도 직접 측정해야 하므로 일관되지 않습니다. 트레이스의 각 span에는 시작 시각, 종료 시각, 소요 시간이 있고 부모-자식 관계가 형성됩니다. 여러 서비스에 전파해 분산 추적을 할 수 있으며, 타임라인을 그리거나 "캐시에서 사용자를 찾지 못한 요청은 무엇인가?"처럼 부정형인 질문에도 쉽게 답할 수 있습니다.

실습에서는 OpenTelemetry를 사용하는 Go 예제로 세 단계를 보여 줍니다. 트레이서를 추가하고 함수마다 span을 열고, 오류를 감싸 span에 오류 상태와 이벤트를 기록하고, 로그 메시지를 필터링 가능한 속성으로 바꿉니다. 예를 들어 "found user in cache"는 `user_in_cache: true`가 됩니다. 바꾼 코드는 몇 줄 더 길지만 훨씬 많은 정보를 담습니다. 저자는 루프 본문을 별도 함수로 분리하거나 루프가 끝난 뒤 집계 정보를 기록해 속성 덮어쓰기를 피하라고 권합니다. 관측 가능성 주도 개발(Observability Driven Development)을 적용하고 Honeycomb이나 Lightstep으로 트레이스를 살펴보는 것도 권합니다.

## [Software engineering job openings hit five-year low?](https://newsletter.pragmaticengineer.com/p/software-engineering-job-openings)

Gergely Orosz가 분석한 Indeed 데이터에 따르면 미국 개발자 채용 공고는 현재 2020년 1월의 65%에 그치고, 2022년 중반 정점과 비교하면 1/3.5 수준이며, 1년 전보다 8% 줄었습니다. 캐나다, 영국, 프랑스, 독일에서도 비슷한 추세가 나타납니다. 호주만 아직 2020년 수준 아래로 떨어지지 않았습니다. Indeed 전체 채용 공고는 2020년보다 10% 늘었지만 소프트웨어 개발 분야는 34% 줄었습니다. 마케팅(-19%), 영업(-8%), 은행 및 금융(-7%)보다 감소 폭이 훨씬 큽니다.

저자는 몇 가지 가능한 원인을 제시합니다. 금리 상승으로 제로 금리 시대가 끝난 것이 주요 요인이고, 그에 따라 벤처 투자도 줄었습니다. 기업에는 2021~2022년 대규모 채용 이후에도 인력이 남아 있습니다. 추가 채용 전에 생성형 AI 도구의 효과를 "지켜보자"는 기업도 많습니다. Salesforce는 AI로 생산성이 30% 높아져 엔지니어 수를 유지한 사례입니다. 엔지니어 25명의 Linear나 13명의 Bluesky처럼 작은 팀도 효율적으로 일하고 있습니다. 다만 Indeed 데이터는 스타트업과 빅테크의 채용을 충분히 반영하지 못할 수 있습니다. 앞으로는 작은 팀의 생산성이 높아지고 스타트업이 더 많이 생기거나, 영어 설명을 작동하는 앱으로 바꿔 주는 서비스가 폭발적으로 늘어날 수 있습니다. 비전문가가 AI로 만든 소프트웨어를 발전시키고 유지보수해야 할 때 개발자에게 더 많은 기회가 열리는 시나리오도 있습니다.

## [We switched from Java to Go and don't regret it](https://glasskube.dev/blog/from-java-to-go/)

Glasskube의 Philip Miglinci는 팀이 Java와 Kotlin에서 Go로 전환한 과정을 이야기합니다. Java와 Spring을 오랫동안 써 왔지만 Kubernetes 도구를 만들며 대부분 Go로 작성된 다른 오퍼레이터는 리소스를 거의 쓰지 않는다는 사실을 발견했습니다. 팀이 Kotlin으로 작성한 오퍼레이터와 관련 도구는 유휴 상태에서도 RAM을 2GB 넘게 썼습니다. 그래서 패키지 관리자를 Go로 다시 작성했고, 오픈 소스 소프트웨어 배포 플랫폼이자 팀의 첫 Go 웹 애플리케이션인 Distr에도 Go를 택했습니다.

글은 두 생태계를 여러 면에서 비교합니다. Java는 JIT 컴파일러를 사용하고 증분 컴파일과 실행 중 코드 재로딩을 지원하지만 Gradle과 Maven은 메모리를 꽤 많이 씁니다. Go는 AOT 컴파일로 실행 파일 하나를 만듭니다. 가벼운 Spring Boot 애플리케이션의 시작에는 약 8.2초가 걸렸고, Go 서버는 100밀리초도 되기 전에 준비됐습니다. Java는 Spring이나 Quarkus 같은 종합 프레임워크를 주로 사용합니다. Go는 작고 유연하게 조합할 수 있으며 "흑마법"이 적은 라이브러리를 선호합니다. Spring 방식의 의존성 주입 없이 함수나 생성자로 의존성을 전달합니다(`context.Context`는 마감 시각, 취소 신호, 요청별 데이터에만 사용합니다). 디버깅과 IDE 지원은 비슷하지만 Java의 스택 트레이스는 따라가기 더 쉽습니다. 릴리스 도구로는 GoReleaser에 높은 평가를 내립니다. 저자는 Go가 클라우드 네이티브 애플리케이션과 Kubernetes 도구에 잘 맞으며, 일부 다른 프로젝트에는 여전히 Java가 좋은 선택이라고 결론짓습니다.

## [Secure Java applications: A deep look into 3 different issues](https://developers.redhat.com/articles/2024/11/18/secure-java-applications-deep-look-3-different-issues)

Red Hat의 Martin Balao Alonso는 Java 애플리케이션에서 데이터의 기밀성, 무결성, 가용성을 해칠 수 있는 문제 세 가지를 분석합니다. 첫 번째는 정수 오버플로입니다. `byte`, `short`, `int`, `long`은 부호 있는 2의 보수 표현을 사용합니다. `javac`는 명시적 캐스팅이 없을 때 범위를 벗어난 대입을 일부 감지합니다. 산술 연산에서는 언어 규칙에 따라 여전히 오버플로가 일어날 수 있습니다. `Math::xxxExact` 메서드로 오버플로를 감지하거나 `BigInteger`로 임의 정밀도의 정수 연산을 할 수 있습니다.

두 번째는 신뢰할 수 없는 입력에 따라 리소스를 할당하는 문제입니다. 서버가 메시지 헤더에 선언된 크기대로 버퍼를 바로 할당하면 공격자는 적은 비용으로 메모리를 고갈시킬 수 있습니다. 버퍼를 조금씩 할당하고 클라이언트별 연결 수를 제한하는 편이 좋습니다. 세 번째는 인터프리터 및 JIT 컴파일러와 관련된 타이밍 공격입니다. 실행 시간이 비밀 값에 따라 달라져서는 안 됩니다. 단순한 비교도 길이가 다른 실행 경로를 만들 수 있고, 공격자가 C2 컴파일러의 프로파일링 통계에 영향을 줘 최적화 해제(deoptimization)를 일으키면 비밀 값이 노출될 수도 있습니다. 저자는 XOR 같은 비트 연산으로 상수 시간 비교를 구현하고 JIT가 생성한 기계어를 면밀히 살펴보라고 권합니다.

## [Java Devs Rejoice! This Open-Source Secret Weapon Will Cut Your Coding Time in Half](https://www.indiehackers.com/post/java-devs-rejoice-this-open-source-secret-weapon-will-cut-your-coding-time-in-half-a7869a56de)

Brett Hoffman은 전부 Java로 작성된 오픈 소스 데이터 처리 언어 esProc SPL을 소개합니다. 글은 익숙한 딜레마로 시작합니다. Java로 데이터 처리 로직을 쓰면 코드가 길어집니다. 두 필드를 기준으로 그룹화하고 집계하는 데만 코드가 여러 줄 필요합니다. SQL은 간결하지만 데이터베이스에 단단히 묶여 확장과 이전이 어렵습니다. Java 8의 Stream과 Kotlin, Scala는 이 차이를 줄이려 하지만 간결성은 여전히 SQL에 한참 못 미칩니다. 게다가 Java는 컴파일 언어라 수정할 때마다 다시 컴파일하고 배포해야 합니다.

저자는 SPL이 두 문제를 모두 해결한다고 봅니다. 문법은 SQL만큼 간결하고, 한 종목의 최장 연속 주가 상승일 수를 한 줄로 구하는 등 복잡한 계산에서는 더 간결합니다. 데이터베이스와 독립적으로 계산할 수 있고, IDE는 단계별 디버깅과 결과를 시각적으로 확인하는 기능을 지원합니다. 메모리 안팎의 대용량 데이터를 처리하며 `@m` 옵션만으로 병렬화할 수 있습니다. SPL은 JDBC로 Java 애플리케이션에 내장할 수 있고, Android에서 실행하거나 마이크로서비스 아키텍처의 계산 엔진으로 사용하기에 충분히 가볍습니다. 데이터베이스, RESTful API, 파일, JSON 등 서로 다른 데이터 소스를 연결해 함께 계산할 수도 있습니다. 인터프리터 언어이므로 서비스를 재시작하지 않고 실행 중에 코드를 교체(hot-swapping)할 수 있습니다.

## Bonus: [Inside Java](https://inside.java/)의 흥미로운 동영상

[Garbage Collection in Java - The progress since JDK 8](https://inside.java/2025/02/15/devoxxbelgium-gc-progress/)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
