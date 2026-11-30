---
title: "Newsletter #12"
date: 2025-04-20
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Distributed Systems", "Java", "Networking", "System Design"]
categories: [ "Newsletter" ]
---

*Newsletter \#12를 즐겨 주세요.*

## [Fundamental Techniques for Software Architects](https://www.workingsoftware.dev/fundamental-techniques-for-software-architects/)

Patrick Roos는 소프트웨어 아키텍트가 알아 두면 좋은 기본 기법 30가지가량을 프로젝트 단계별로 정리합니다. 전략 단계에서는 Impact Mapping과 Wardley Mapping으로 업무를 비즈니스 목표에 연결합니다. 아이디어를 구체화하고 팀의 생각을 맞추는 단계에서는 Domain Storytelling, Event Storming, Ubiquitous Language, Context Mapping, Bounded Context Canvas와 arc42 Q42, Quality Storming 같은 품질 모델을 다룹니다. 의사결정에는 아키텍처 원칙과 Architecture Decision Records(ADR), 기술 관리에는 Tech Stack Canvas와 Technology Radar, 위험 관리에는 Risk Storming, Technical Debt Records, Threat Modeling을 소개합니다.

마지막에는 시각화와 문서화(C4 Model, arc42, Documentation as Code), 측정과 개선(DORA Metrics, aim42, Residuality Theory)을 다룹니다. 항목마다 짧은 설명과 사례 또는 참고할 발표를 덧붙여 필요할 때 꺼내 보기 좋습니다. 모든 기법을 적용할 필요는 없습니다. 업무를 이해하는 일부터 이해관계자와 소통하는 일까지, 당면한 문제에 맞는 도구를 고르면 됩니다.

## [The End of Programming as We Know It](https://www.oreilly.com/radar/the-end-of-programming-as-we-know-it/)

Tim O’Reilly는 AI 때문에 개발자가 일자리를 잃을 것이라는 주장에 반박합니다. 물리적으로 회로를 연결하던 시절부터 어셈블리어, 컴파일 언어, 운영체제, 웹, 클라우드 컴퓨팅에 이르기까지, 새 도구가 기존 프로그래밍 방식에 “종지부”를 찍을 때마다 개발자 수는 오히려 늘었습니다. 소프트웨어가 저렴해지면 수요가 늘기 때문입니다. James Bessen의 산업혁명 연구를 바탕으로, 노동자가 직접 해 보며 새 기술을 익힐 때 가장 큰 이익을 얻는다고 말합니다. AI 도구를 능숙하게 다루는 젊은 개발자가 변화를 거부하는 숙련자를 앞지를 수도 있습니다.

Sam Schillace, Bret Taylor, Addy Osmani 등 여러 전문가의 의견을 인용하며 AI를 중심으로 새로운 프로그래밍 방식을 만들고 있다고 설명합니다. 사람은 계속 맥락을 제공하고, 업무 흐름을 깊이 이해하고, 시제품을 실제 운영 환경에 올려야 합니다. AI 에이전트끼리 일을 조율하는 기술은 아직 초보 단계입니다. 저자는 AI로 생산성이 몇 배 오르면 프로그래밍할 수 있는 범위와 사용자의 기대도 함께 커진다고 봅니다. 프로그래밍이라는 직업은 끝나는 대신 새롭게 태어나는 중이라는 결론입니다.

## [In defense of simple architectures](https://danluu.com/simple-architectures/)

Dan Luu는 기업 가치가 17억 달러이고 엔지니어가 약 70명인 Wave에서의 경험을 공유합니다. 이 회사는 PostgreSQL 위에서 동작하는 단일 Python 애플리케이션이라는 단순한 아키텍처로 운영됩니다. Stack Overflow가 모놀리스를 트래픽 상위 100위권 웹사이트 규모까지 확장한 사례도 듭니다. Wave는 버그가 많은 비동기 프레임워크 대신 동기 Python을 쓰고 오래 걸리는 작업은 큐로 보냅니다. 데이터베이스 트랜잭션 경계를 느슨하게 잡은 것과 RabbitMQ, Celery, SQLAlchemy의 도입은 최선의 선택이 아니었다고 인정합니다. 반면 국가마다 데이터 센터를 두어야 한다는 등의 구체적인 이유로 GraphQL과 Kubernetes에는 만족합니다.

요지는 오늘날 컴퓨터가 충분히 빨라 트래픽이 큰 경우에도 대부분의 애플리케이션이 비용이 적게 들고 유지보수가 쉬운 단순한 아키텍처에서 잘 돌아간다는 것입니다. 애플리케이션 아키텍처를 최대한 단순하게 유지하면 통신사 연동처럼 실제 비즈니스 가치를 만드는 영역에 “복잡성 예산”을 쓸 수 있습니다. 저자는 콘퍼런스에서 복잡한 마이크로서비스 아키텍처만 주로 다루다 보니 소규모 업체까지 필요 없는 방식을 따라 한다고 비판합니다.

## [The trouble with "good enough"](https://newsletter.weskao.com/p/the-trouble-with-good-enough)

Wes Kao는 화가 Josef Albers의 말로 시작합니다. 50명이 “빨강”이라는 단어를 들으면 머릿속에는 서로 다른 빨강이 50가지 생깁니다. “충분히 좋다”는 기준도 사람마다 다릅니다. 더 노력해도 추가로 얻는 이익이 줄어드는 시점에는 멈춰야 한다는 사실을 모두 압니다. 문제는 아직 그 시점까지 한참 남았는데도 이미 도달했다고 생각하는 사람이 많고, 자기 기준이 낮다는 사실조차 알아차리지 못한다는 것입니다.

예를 들어 기능은 관리자가 출시를 승인했을 때보다 실제 고객에게 가치를 제공할 때 “충분히 좋습니다”. 이메일도 전송 버튼을 눌렀는지가 아니라 설득력 있는 내용인지가 중요합니다. 품질을 높인다고 모든 일에 30시간씩 들일 필요는 없습니다. 효과가 가장 큰 일의 기준을 조금 더 올리면 됩니다. 마지막에는 너무 일찍 “충분히 좋다”고 판단하는 부분과 기준을 높여야 할 부분을 찾는 데 도움이 되는 질문을 제시합니다.

## [Should managers still code?](https://theengineeringmanager.substack.com/p/should-managers-still-code)

James Stanier는 독자의 질문에 답합니다. 엔지니어링 매니저는 일상 업무에서 계속 코드를 작성해야 할까요? 저자는 “코드에 관여하는 것”과 “코드를 작성하는 것”을 구분합니다. 모든 매니저는 시스템이 어떻게 만들어졌는지 이해하고, 코드와 설계 문서를 검토하며, 운영 환경의 장애를 디버깅하고, 팀원과 페어 프로그래밍을 하며, 팀의 코드 품질을 책임져야 합니다. 반면 주요 구현을 직접 맡을지는 상황에 따라 다릅니다. 회의로 자주 일이 끊기는 매니저가 병목이 되기 쉽기 때문입니다. 저금리 시대가 끝난 뒤 조직을 평탄화하면서 많은 매니저가 기술 역량을 증명해야 한다는 압박을 받는 상황도 짚습니다.

여전히 코드를 쓰고 싶은 매니저에게는 방해받지 않는 시간을 따로 마련하기, 페어 프로그래밍 하기, 브랜치를 로컬에서 실행해 보며 꼼꼼하게 리뷰하기, 시제품 제작이나 장애 대응 단계에 적극 참여하기, 새 기술을 실험해 팀에 배운 것을 공유하기를 권합니다.

## [What is Saga Pattern in Distributed Systems?](https://newsletter.scalablethread.com/p/what-is-saga-pattern-in-distributed)

마이크로서비스에서는 주문 하나가 재고, 결제, 배송 등 여러 서비스를 거칠 수 있습니다. 서비스마다 데이터베이스가 따로 있어 기존의 ACID 트랜잭션을 그대로 적용할 수 없습니다. Saga Pattern은 큰 트랜잭션을 여러 작은 로컬 트랜잭션으로 나눕니다. 한 단계가 실패하면 보상 트랜잭션을 실행해 이미 처리한 단계의 결과를 업무 관점에서 보상합니다.

글은 두 가지 구현 방식을 비교합니다. Orchestration에서는 중앙 조정자가 흐름 전체를 파악하므로 오류 처리와 모니터링이 쉽지만 결합도가 높아지기 쉽습니다. Choreography에서는 중앙 조정자 없이 서비스끼리 이벤트로 소통하지만, 오류 처리 로직이 여러 곳에 흩어져 더 복잡해집니다. 저자는 데이터 일관성, 확장성, 유연성이라는 장점과 복잡성, 까다로운 오류 처리, 추가 성능 비용이라는 단점도 정리합니다.

## [What would happen if we didn't use TCP or UDP?](https://github.com/Hawzen/hdp)

저자는 TCP, UDP, ICMP 대신 직접 만든 전송 계층 프로토콜로 패킷을 보내면 어떻게 되는지 궁금해합니다. HDP라는 프로토콜을 설계하고, Rust로 raw socket을 사용하는 클라이언트와 서버를 만든 뒤 macOS의 루프백 인터페이스에서 IP 패킷의 Protocol 필드 값을 바꿔 가며 시험했습니다. 대부분 성공했지만 1, 2, 6은 서버에 도달하기 전에 운영체제가 막았고, IPSec에 해당하는 50과 51은 송신이 거부됐으며, 256은 8비트 범위를 벗어났습니다. Linux에서 다시 실행하니 결과가 크게 달라 운영체제마다 raw socket 처리 방식이 다르다는 점을 확인했습니다.

인터넷을 통한 실험에서는 결과가 더 기묘했습니다. Digital Ocean 서버로 전송할 때 딱 한 패킷만 통과하고 나머지는 전부 사라졌습니다. 저자는 그 업체가 비표준 IP 프로토콜을 지원하지 않고, NAT 장비는 포트 번호에 의존한다고 봅니다. Mac에서 AWS 서버로 보낼 때도 한 패킷만 통과했습니다. 반면 가까이 있는 AWS 인스턴스 두 대 사이에서는 HDP가 동작했고 UDP와의 지연 차이도 미미했습니다. 2025년 3월 1일 업데이트에 따르면 NAT를 거치지 않는 IPv6에서도 성공했습니다. 일부 환경에서는 기술적으로 가능하지만 저자는 TCP 또는 UDP 사용을 권합니다. QUIC 같은 새 프로토콜이 UDP 위에서 동작하는 이유이기도 합니다.

## [Scoped Values in Java 24 - Inside Java Newscast #86](https://www.youtube.com/watch?v=7tfUJLUbZiM)

Inside Java Newscast 86회는 Java 24에서 네 번째 프리뷰에 들어간 Scoped Values API를 소개합니다. 정해진 실행 범위에 불변 값을 연결해 메서드 사이에서 안전하고 간결하며 효율적으로 데이터를 공유할 수 있습니다. 영상에서는 ThreadLocal과 비교하고, StructuredTaskScope로 만든 자식 스레드가 바인딩을 상속하므로 전역 변수 없이 코드를 더 쉽게 유지보수할 수 있다고 설명합니다.

## [Java 24 - Better Language, Better APIs, Better Runtime](https://www.youtube.com/watch?v=2NTyzL-9Bfo)

Java 22부터 24까지 언어, API, 런타임의 주요 개선 사항을 정리한 영상입니다. unnamed patterns, module imports, Foreign Function & Memory API와 함께 Java를 더 강력하고 편리하며 효율적으로 만든 여러 최적화를 소개합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![30 Free APIs for Developers](https://substack-post-media.s3.amazonaws.com/public/images/f112df94-df52-4140-98ec-873e5b74d988_1280x1601.gif)
![The Generative AI Learning Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/c3bf4776-744b-4e87-85f8-6dddd6d85597_1280x1566.gif)
![HTTP/1 -> HTTP/2 -> HTTP/3](https://substack-post-media.s3.amazonaws.com/public/images/c1dbb32e-8d1b-4c13-ae48-fe485ad92191_1280x1601.gif)
![Structure of URL](https://substack-post-media.s3.amazonaws.com/public/images/d864f35c-537c-4571-8644-ce20d1a0caa5_1280x1427.gif)

## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[8 Most Important Tips for Designing Fault-Tolerant System](https://www.youtube.com/watch?v=3Lis4w4_bBc)

## Bonus 3: [Redis.io](https://redis.io/)의 흥미로운 문서

[Cache and Message Broker for Microservices](https://redis.io/resources/cache-and-message-broker-for-microservices-solution-brief.pdf)

[Caching at Scale With Redis](https://redis.io/wp-content/uploads/2021/12/caching-at-scale-with-redis-updated-2021-12-04.pdf)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
