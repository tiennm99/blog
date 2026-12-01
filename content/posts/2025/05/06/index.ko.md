---
title: "Newsletter #19"
date: 2025-05-06
tags: [ "AI-Assisted", "Java", "Kubernetes", "CI/CD", "Kafka", "AI Coding", "Writing" ]
categories: [ "Newsletter" ]
---

*Newsletter #19를 즐겨 주세요.*

## [A love letter to the CSV format](https://github.com/medialab/xan/blob/master/docs/LOVE_LETTER.md)

medialab이 개발한 CSV 처리용 명령줄 도구 xan의 저자는 Parquet, 줄 단위 JSON, MessagePack이 등장해 CSV가 구식이 됐다는 주장에 반박하는 "연애편지"를 썼습니다. 저자는 CSV가 만능은 아니지만 흔히 간과되는 장점이 많다고 봅니다. 사양은 몇 초면 설명할 수 있을 만큼 간단합니다. 쉼표로 값을, 줄바꿈으로 행을 구분하고, 특별한 처리가 필요한 값은 큰따옴표로 감쌉니다. 누구의 소유도 아니며 일반 텍스트라 사람이 바로 읽고 수정할 수 있습니다. 메모리를 거의 쓰지 않고 행 단위로 스트리밍해서 읽을 수 있고 파일 끝에 행을 효율적으로 덧붙일 수도 있습니다. Parquet 같은 열 지향 포맷은 이런 작업에는 훨씬 약하지만 몇 개의 열만 읽을 때는 더 뛰어납니다.

CSV는 데이터 타입이 동적이어서 값을 해석하는 법을 언어마다 정할 수 있습니다. 유연하지만 부주의하면 오류가 나기 쉽습니다. JSON이나 XML처럼 키를 반복하지 않고 열 이름을 한 번만 쓰므로 간결합니다. 특히 큰따옴표를 두 번 써서 이스케이프하는 규칙이 대칭이라, 파일을 바이트 단위로 뒤집어도 유효한 CSV입니다. 그러면 큰 파일의 마지막 몇 행을 빠르게 읽을 수 있어 중단된 작업을 이어갈 때 유용합니다. 저자는 Excel이 CSV를 싫어한다는 사실이 어쩌면 CSV가 제대로 하고 있다는 증거일지 모른다고 농담하며 글을 맺습니다. 초보 개발자에게는 유행에 따라가기보다 문제에 맞는 데이터 포맷을 골라야 한다는 교훈을 줍니다.

## [The role of developer skills in agentic coding](https://martinfowler.com/articles/exploring-gen-ai/13-role-of-developer-skills.html)

Thoughtworks의 Birgitta Böckeler는 Cursor, Windsurf, Cline의 에이전트 모드로 기존 프로젝트를 수정한 여러 달의 경험을 정리합니다. 도구가 테스트를 스스로 실행하고 컴파일 오류를 고치고 웹을 검색한다는 점을 높이 평가합니다. 가장 성공적인 세션에서도 계속 개입해 방향을 잡아 줘야 했습니다. AI의 실수는 세 가지 "영향 반경"으로 나뉩니다. 첫째는 커밋 하나를 완료하는 데 시간이 더 드는 경우입니다. 코드가 실행되지 않거나, 실제 원인은 `node_modules`가 잘못된 아키텍처용으로 빌드된 것인데 Docker의 아키텍처 설정을 탓하는 식으로 진단을 잘못합니다. 둘째는 개발 과정에서 팀 전체의 작업을 방해하는 경우입니다. 작은 단위로 나누지 않고 한꺼번에 너무 많은 일을 하거나, 근본 원인을 찾는 대신 메모리를 늘려 증상만 해결하거나, 개발 절차를 복잡하게 만듭니다. 가장 위험한 셋째는 중복 테스트, 부족한 재사용, 불필요하게 장황한 코드로 장기 유지보수성을 떨어뜨리는 경우입니다. 영향 반경이 클수록 문제를 발견하기까지 피드백이 돌아오는 데 오래 걸립니다.

저자는 AI가 1년 안에 코드의 90%를 스스로 작성하는 수준과는 거리가 멀다고 봅니다. 현재는 약 1만 5,000줄짜리 작은 프로젝트에서 작업의 약 80%에 AI의 도움을 받습니다. 위험을 줄이려면 개발자 각자가 AI가 생성한 코드를 꼼꼼히 검토하고, 감당하기 어렵다고 느끼면 세션을 중단하고, 너무 빨리 나온 "이 정도면 된다"는 해법을 경계하며, 페어 프로그래밍을 실천해야 합니다. 팀 차원에서는 SonarQube나 CodeScene 같은 코드 품질 도구를 유지하고 pre-commit hook 단계부터 검사합니다. AI 도우미를 위한 자체 규칙도 만들고, 빨리 납품해야 한다는 압박에 누구도 "편법"을 쓰지 않도록 신뢰하고 열린 문화를 가꿉니다. 초보 개발자가 AI 시대에도 계속 길러야 할 역량을 짚어 주는 글입니다.

## [CI/CD DevOps Pipeline Project: Deployment of Java Application on Kubernetes](https://dev.to/prodevopsguytech/cicd-devops-pipeline-project-deployment-of-java-application-on-kubernetes-4fi2)

DEV 커뮤니티의 이 튜토리얼은 Java 애플리케이션을 Kubernetes에 배포하는 CI/CD 파이프라인을 처음부터 구축합니다. 목표는 소프트웨어 배포 주기 전반을 자동화하고 수작업을 최대한 줄이는 것입니다. 인프라에는 Kubernetes 마스터와 워커 노드, Jenkins, SonarQube, Nexus, 모니터링 서버용 AWS EC2 인스턴스가 들어갑니다. 저자는 Kubeadm으로 클러스터를 구축하는 과정(스왑 끄기, CRI-O 런타임과 Kubernetes 패키지 설치, 마스터 초기화, 워커 연결)을 상세히 안내합니다. Jenkins, Docker, Nexus를 설치한 다음 소스 코드를 보관할 비공개 Git 저장소를 만들고 개인 액세스 토큰으로 접근합니다.

글의 중심은 Jenkinsfile입니다. 파이프라인은 코드를 가져와 Maven으로 컴파일하고 테스트를 실행합니다. Trivy로 취약점을 스캔하고 SonarQube로 코드 품질을 분석한 뒤, 빌드 산출물을 패키징해 Nexus에 올립니다. 이어서 Docker 이미지를 빌드해 푸시하고 Kubernetes에 배포한 뒤 실행 상태를 알립니다. 마지막에는 Prometheus, Blackbox Exporter, Grafana를 설정해 시스템을 실시간으로 모니터링합니다. 널리 쓰이는 DevOps 도구들이 어떻게 연결되어 하나의 작업 흐름을 이루는지 배우고 싶은 개발자에게 좋은 실습입니다.

## [Road to JDK 25: Over-Engineering Tic-Tac-Toe (Java 24)](https://briancorbinxyz.medium.com/road-to-jdk-25-over-engineering-tic-tac-toe-java-24-565c7f9b06d0)

Brian Corbin은 "Road to JDK 25" 연재에서 간단한 틱택토 게임을 일부러 "과하게 설계"하면서 Java의 새 기능을 살펴봅니다. 이번 글은 JEP 24개가 포함된 JDK 24를 다루며 프리뷰를 벗어나 정식 기능이 된 것들에 집중합니다. 가장 눈에 띄는 것은 Stream Gatherers입니다. `Stream::gather(Gatherer)`로 Stream API의 일대일, 일대다, 다대일, 다대다 중간 연산을 직접 정의하고 상태를 유지할 수 있으며, `fold`, `scan`, `windowFixed`, `windowSliding` 같은 기본 제공 gatherer도 있습니다. ZGC 가비지 컬렉터는 이제 세대별 모드만 제공해 수명이 짧은 객체를 더 자주, 효율적으로 수집합니다.

클래스 파일을 읽고 생성하고 변환하는 표준 Class-File API도 있으며, 바이트코드 분석 도구의 기반이 됩니다. 실행 전에 클래스를 로드하고 링크하는 Ahead-of-Time Class Loading & Linking은 시작 시간을 줄입니다. 키 교환과 디지털 서명에 쓰는, 양자 컴퓨터에 내성이 있는 격자 기반 암호 알고리즘 두 가지도 소개합니다. 게임 소스 코드에는 기능별 예제가 들어 있습니다. 다음 LTS 버전인 JDK 25가 2025년 9월에 출시될 예정이라고도 언급합니다.

## [Oracle reveals five new features coming to Java](https://www.infoworld.com/article/3848288/oracle-reveals-five-new-features-coming-to-java.html)

JDK 24 정식 출시 직후 Oracle은 향후 Java 버전에 들어갈 기능 다섯 가지를 미리 공개했습니다. 모두 JEP가 있지만 아직 출시된 기능은 아닙니다. 예를 들어 JEP 402는 Draft, JEP 468은 Candidate 상태입니다. Enhanced primitive boxing은 기본 타입을 참조 타입과 더 비슷하게 다룰 수 있도록 합니다. 기본 타입 값에서 바로 메서드를 호출하거나 기본 타입을 타입 매개변수로 사용할 수 있습니다. Value classes and objects를 사용하면 `final` 필드만 갖고 객체 식별성(identity)이 없으며 오직 필드 값으로 구분되는 객체를 만들 수 있습니다. JVM은 이 특성을 활용해 메모리, 지역성, 가비지 컬렉션 효율을 최적화할 수 있습니다. 함께 소개된 null-restricted value class types를 사용하면 `null`을 허용하지 않는 값 타입 변수를 선언해 더 촘촘히 저장할 수 있습니다.

Derived record creation을 사용하면 setter의 불변 버전인 "wither" 메서드를 직접 작성하지 않고도 기존 record에서 새 record를 간결하게 만들 수 있습니다. 마지막으로 2025년 9월 출시되는 JDK 25에 프리뷰로 포함될 것이 확정된 Stable Values는 JVM이 상수처럼 취급하는 불변 데이터를 담는 객체입니다. `final` 필드와 비슷한 성능 최적화 효과를 내면서 초기화 시점은 더 유연해 애플리케이션 시작 시간을 개선할 수 있습니다. 이 제안들은 Java가 객체 모델과 성능을 계속 현대화하고 있음을 보여 줍니다.

## [Java bytecode hacking for fun and profit](https://cory.li/bytecode-hacking/)

저자는 가상 로봇을 AI로 제어하는 프로그래밍 대회 Battlecode에서 배운 Java 바이트코드 최적화 기법을 공유합니다. 이 대회에서는 CPU 시간 대신 턴마다 실행할 수 있는 바이트코드 명령 수를 약 6,000~10,000개로 제한합니다. JVM에 JIT 컴파일러가 도입된 이후에는 흔하지 않은 기술이지만, 대회에서는 승패를 가를 수 있습니다. JVM은 스택 기반 가상 머신이고 바이트코드 명령 하나하나는 어셈블리 명령처럼 더 쪼개지지 않는 단위입니다. Battlecode는 명령의 크기와 상관없이 개수만 세므로 `iload_0`과 `iload #5` 모두 명령 하나로 계산됩니다.

저자는 역컴파일한 코드를 분석하고 구체적인 요령을 소개합니다. for-each 루프를 직접 풀어 쓰면 반복마다 바이트코드 명령을 몇 개 줄일 수 있습니다. 필드에 접근할 때마다 명령이 더 들기 때문에 멤버 변수를 지역 변수에 복사합니다. JVM에 전용 명령이 있으므로 0과 비교하는 방식을 우선합니다. `break`/`continue`와 라벨을 사용해 컴파일러가 `goto`를 생성하게 하면 불필요한 루프 본문을 건너뛸 수 있습니다. 저자는 정확하고 알고리즘 효율이 좋은 코드가 언제나 더 중요하므로, AI의 틀과 핵심 알고리즘을 완성한 뒤에야 이런 수준의 최적화를 하라고 강조합니다. 일상 업무에 바로 적용할 기회는 드물지만 Java가 내부에서 실제로 어떻게 실행되는지 이해하는 재미있는 방법입니다.

## [How to Write Blog Posts that Developers Read](https://refactoringenglish.com/chapters/write-blog-posts-developers-read/)

9년 동안 소프트웨어 블로그를 운영하며 매년 30만~50만 명의 독자를 모은 Michael Lynch는 개발자가 실제로 읽을 기술 블로그 글을 쓰는 원칙을 공유합니다. 이 글은 저자가 집필 중인 개발자 글쓰기 책의 한 장입니다. 첫째는 바로 본론으로 들어가는 것입니다. 제목과 첫 몇 문장에서 누구를 위한 글이며 독자가 무엇을 얻는지 곧바로 알려야 합니다. 다음은 "한 단계 더 넓게 생각하기"입니다. 개념 설명을 몇 문장 덧붙이거나 전문 용어를 쉬운 말로 바꾸기만 해도 훨씬 넓은 독자층에 닿을 수 있습니다. 좋은 글을 쓰고 기다리는 데 그치지 않고 Hacker News, Reddit, Google 검색처럼 글이 독자에게 닿을 실제 경로가 있어야 한다고 강조합니다.

나머지 두 원칙은 글을 보여 주는 방식에 관한 것입니다. 이미지를 추가하는 것이 가장 효과적인 변화입니다. 스크린샷이나 차트, 다이어그램을 넣을 수 있으며, MS Paint로 서툴게 그린 그림조차 AI로 생성한 이미지보다 매력적입니다. 마지막으로 훑어보는 독자도 고려해야 합니다. 많은 독자가 제목과 이미지만 살핀 뒤 끝까지 읽을지 결정합니다. 저자는 자신의 글이 그런 독자에게 어떻게 보이는지 확인하는 북마클릿도 제공합니다. 원칙마다 저자가 쓴 글의 예시를 들며, 업무용 기술 문서나 이메일에도 적용할 수 있습니다.

## [The New Look and Feel of Apache Kafka 4.0](https://thenewstack.io/the-new-look-and-feel-of-apache-kafka-4-0/)

Apache Kafka 4.0은 분산 이벤트 스트리밍 플랫폼의 거의 모든 구성 요소를 개선합니다. 가장 큰 변화는 Raft 기반 KRaft 모드만 지원하고 ZooKeeper 모드를 완전히 제거한 것입니다. Confluent의 Sandon Jacobs에 따르면 여러 버전에 걸쳐 이 전환을 준비해 왔습니다. 운영팀은 이제 ZooKeeper 클러스터를 따로 구축하고 관리하거나, 두 시스템 사이에 TLS를 설정하거나, 별도 컴퓨팅 리소스를 할당할 필요가 없습니다. 구성 요소가 하나 줄어 장애 지점도 하나 줄었습니다. 이번 릴리스에는 Queues for Kafka(KIP-932)의 얼리 액세스 버전도 있습니다. Amazon SQS 같은 전통적인 큐처럼 한 토픽의 파티션 수보다 많은 컨슈머를 둘 수 있습니다. 처리 순서는 보장되지 않으므로 순서가 중요하면 기존 컨슈머 그룹을 쓰는 편이 좋습니다.

KIP-848은 리밸런싱 과정에서 그룹 전체가 멈추지 않도록 새 컨슈머 그룹 프로토콜을 제공합니다. Kafka 4.0에서는 컨슈머 측에서 `group.protocol=consumer`로 사용을 선택해야 합니다. KIP-1112를 사용하면 감사 로그 기록처럼 같은 로직을 곳곳에 복사하는 대신 Kafka Streams 토폴로지의 모든 프로세서에 적용할 프로세서 래퍼를 선언할 수 있습니다. 마지막으로 KIP-1076과 KIP-1091은 클라이언트와 브로커의 지표를 추가해 OpenTelemetry를 거쳐 Datadog처럼 이미 사용하는 도구로 지표를 보낼 수 있게 합니다. 스트리밍 데이터를 다루는 개발자에게 Kafka 운영을 한층 단순하게 해 주는 버전입니다.

## [Five Things AI Will Not Change](https://metastable.org/five/)

Jeff Bezos는 인터넷의 미래를 예측하려 하기보다 고객이 언제나 원하는 낮은 가격, 빠른 배송, 다양한 선택지를 바탕으로 Amazon을 키웠습니다. 저자는 여기서 영감을 얻어 강력한 AI가 생겨도 바뀌지 않을 다섯 가지를 제시합니다. 첫째, 하나의 초지능 AI만 등장하는 것이 아니라 수많은 AI가 생길 것입니다. 경쟁이 치열해 누구도 선두를 오래 지키기 어렵습니다. 둘째, 악의적이거나 통제되지 않는 AI는 늘 존재할 것입니다. 2016년 미국 대선의 소셜 미디어 조작 캠페인처럼 사람이 의도적으로 또는 무심코 만들기 때문입니다. 셋째, 풍요는 고르게 나뉘지 않을 것입니다. AI로 토지나 희소 자원을 더 만들어 낼 수는 없으므로 이를 배분할 돈은 계속 필요합니다. 넷째, 정치는 여전히 깊이 분열될 것입니다. 의견 충돌은 정보 부족보다 가치관의 차이에서 비롯되는 경우가 많습니다. 다섯째, AI의 눈에 인간이 "개미"가 되지는 않을 것입니다. AI는 인간의 문화를 학습하고 우리와 모든 주제를 놓고 직접 대화할 것이기 때문입니다.

끝으로 저자는 2023년에 제기된 대규모 AI 실험 일시 중단 요구가 실현되지 않을 이유를 설명합니다. 인류는 여전히 암, 알츠하이머병, 감염병 유행, 빈곤을 겪으며 AI가 이런 문제를 해결하는 데 도움이 될 가능성이 있기 때문입니다. 저자는 AI에 지나치게 비관적인 쪽도 지나치게 낙관적인 쪽도 틀렸다고 봅니다. 미래는 어수선하고 때로는 어둡지만 아름답고 영감을 주기도 할 것입니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Object Oriented Programming Fundamentals](https://substack-post-media.s3.amazonaws.com/public/images/5321bec2-0079-47e2-92e9-1cd9950227c8_2250x2624.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
