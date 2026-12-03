---
title: "Newsletter #6"
date: 2025-03-08
tags: ["AI-Assisted", "Newsletter", "LLMs", "Java", "Redis", "Rate Limiting", "Problem Solving"]
categories: [ "Newsletter" ]
---

*3월 8일 세계 여성의 날을 맞아 모든 여성 독자 여러분께 좋은 하루가 되길, 늘 밝고 행복하시길 바라요!*
*여자들은 사랑받기 위해 태어났어요 :>*
*Newsletter #6에 오신 걸 환영해요.*

## [How I use LLMs as a staff engineer](https://www.seangoedecke.com/how-i-use-llms/)

GitHub의 스태프 엔지니어 Sean Goedecke는 일상 업무에서 대규모 언어 모델(LLM)을 실제로 어떻게 쓰는지 정리합니다. 운영 환경에서 실행되는 코드를 작성할 때는 Copilot을 주로 성능 좋은 코드 자동 완성 도구로 활용합니다. 함수 매개변수나 데이터 타입처럼 반복되는 내용을 채우는 데 주로 쓰고, Ruby on Rails처럼 익숙한 분야에서는 여전히 직접 쓰는 편이 낫다고 합니다. Go 서비스나 C 라이브러리처럼 덜 익숙한 영역에서 작은 수정을 할 때는 LLM에 더 많이 의지합니다. "이 코드가 이 언어의 관례에 맞나요?"라고 직접 묻되, 그 분야 전문가에게 항상 검토받습니다. 개인 컴퓨터에서만 실행하는 연구용 코드처럼 한 번 쓰고 버릴 코드는 거의 전부 LLM에 맡기며, 속도가 2~4배 빨라진다고 추산합니다.

저자가 가장 가치 있게 여기는 용도는 낯선 분야를 공부할 때 필요에 따라 개인 교사처럼 쓰는 것입니다. 질문을 이어 가고, 방금 배운 내용을 직접 정리한 뒤 잘못 이해한 부분을 짚어 달라고 합니다. 디버깅의 마지막 수단으로도 활용하되 한 번만 묻고 오래 매달리지 않으며, 긴 문서의 맞춤법이나 논리 오류를 확인하는 데도 씁니다. 자신이 잘 아는 분야의 pull request 전체를 LLM에 맡기지는 않습니다. ADR이나 중요한 기술 문서도 맡기지 않으며, 대규모 코드 저장소를 파악하는 데는 아직 쓰지 않았습니다.

## [Software development topics I've changed my mind on after 10 years in the industry](https://chriskiehl.com/article/thoughts-after-10-years)

Amazon 소프트웨어 엔지니어 Chris Kiehl은 4년 전에 같은 주제로 쓴 글에 이어, 업계에서 일한 10년을 세 개의 짧은 목록으로 돌아봅니다. 먼저 생각이 바뀐 것들입니다. 단순함은 저절로 생기지 않으므로 꾸준히 가꿔야 하며, 복잡성을 잘 관리했다는 데 자부심을 느낄 이유도 없다고 봅니다. 숙련도가 고르지 않은 팀에는 정적 타입 언어가 필수적이고, Java는 지루하기 때문에 좋다고 말합니다. 프로그래밍의 대부분은 코드 첫 줄을 쓰기 전에 이루어져야 하고, "우아함"은 실질적인 척도가 아니라고 봅니다. 유능한 관리자는 값을 매길 수 없을 만큼 중요하며, 워크로드가 DynamoDB의 특성과 정확히 맞으면 DynamoDB는 좋은 선택입니다.

새로 갖게 된 생각도 덧붙입니다. 소프트웨어 엔지니어링의 대부분은 소통입니다. 일이 쉬워 보인다면 아직 제대로 이해하지 못했다는 신호일 때가 많습니다. 주니어 개발자에게는 시도하고 실수할 여지를 줘야 합니다. ORM을 피하고 SQL을 직접 작성하는 편이 좋습니다. Serverless Functions 위에 시스템을 만들면 장기적으로 후회합니다. 분산 락은 여전히 납득하기 어려울 만큼 어렵고, 테스트 코드에는 주석이 아무리 많아도 지나치지 않습니다. 그대로인 생각도 있습니다. 테스트 커버리지는 코드 품질을 반영하지 않고, 모놀리스 아키텍처는 여전히 괜찮습니다. 마이크로서비스를 선택하려면 근거가 필요하며 기본값으로 삼을 필요는 없습니다. 대부분의 프로젝트는 사람들이 생각하는 만큼 "규모를 확장"할 필요가 없습니다.

## [Looking Under the Lamppost (On Problem-Solving)](https://edbatista.com/2025/01/looking-under-the-lamppost-on-problem-solving.html)

Ed Batista는 오래된 농담으로 글을 시작합니다. 어떤 사람이 마당에 열쇠를 떨어뜨리고도 "이쪽이 더 밝아서" 가로등 아래에서 찾습니다. 저자는 우리가 종종 이런 식으로 문제를 푼다고 말합니다. 풀어야 하는 문제를 다루기보다 풀고 싶은 문제를 고릅니다. 이유는 이해하기 어렵지 않습니다. 실제 문제가 전문 분야 밖에 있거나, 시간이 너무 많이 들어 작은 일들을 지우며 "생산적"이라는 기분을 느끼고 싶을 때가 있습니다. 답이 없을 수 있다는 생각에 실패하고 체면을 잃을까 두렵기도 합니다.

저자는 자책하라고 권하지 않습니다. 다만 쉽고 작으며 풀 수 있다고 확신하는 문제만 고르면 다른 능력은 기를 수 없다고 강조합니다. 익숙하고 안전한 영역에서 한 걸음 벗어나야 그 영역이 넓어집니다. 자신감은 성공 가능성을 가늠하는 것이고, 용기는 시도하지 않는 대가가 실패하는 대가보다 크다는 점을 깨닫는 것입니다. 실패를 배움의 기회이자 Peter Attia의 표현대로 "가능성을 하나씩 배제하는 일"로 보면, 가로등 아래만 맴도는 것이야말로 위험하다는 사실이 드러납니다. 의미 있는 문제의 답은 저 바깥 어둠 속에 있기 때문입니다.

## [Sliding Window Log Rate Limiter (Redis & Java)](https://foojay.io/today/sliding-window-log-rate-limiter-redis-java/)

Raphael De Lio는 Redis와 Java로 Sliding Window Log 알고리즘을 사용하는 요청 속도 제한기를 구현하는 방법을 소개합니다. 시간을 고정 구간으로 나누는 Fixed Window Counter와 달리, 이 알고리즘은 요청마다 타임스탬프를 기록하고 최근 1초나 최근 1분처럼 계속 움직이는 윈도 안의 요청만 셉니다. 각 구간이 끝날 때 갑자기 카운터가 초기화되지 않아 한도가 매끄럽게 적용됩니다. Redis 7.4부터 `HEXPIRE`로 해시의 개별 필드에 만료 시간을 지정할 수 있어 구현이 간결합니다. 클라이언트마다 해시 하나를 두고, 허용된 요청마다 윈도 길이가 지나면 만료되는 필드를 만듭니다. `HLEN`으로 현재 요청 수를 확인하고 한도에 도달했으면 새 요청을 거부합니다.

구현에는 Jedis를 사용합니다. `HSET`과 `HEXPIRE`를 하나의 트랜잭션에 넣어 함께 실행하고 네트워크 왕복 횟수를 줄입니다. 다만 `HLEN`을 읽고 한도를 확인하는 단계는 트랜잭션 밖에 있어, 여러 요청이 동시에 들어오면 모두 검사를 통과할 수 있습니다. 같은 밀리초에 여러 요청이 들어와도 필드가 겹치지 않도록 각각 임의의 UUID를 사용합니다. 글 끝에서는 Redis TestContainers, JUnit 5, AssertJ로 한도 이내와 한도 초과, 윈도가 지난 뒤의 동작, 여러 클라이언트의 동시 접근 등을 테스트합니다.

## [Project Loom: Structured Concurrency – Java](https://foojay.io/today/project-loom-structured-concurrency-java/)

Mahendra Rao B는 Project Loom의 기능인 구조적 동시성(Structured Concurrency)을 소개합니다. Java 19(JEP 428)에서 인큐베이터 기능으로 처음 나왔으며, Java 21(JEP 453)과 Java 23(JEP 480)에서는 프리뷰 기능이 됐습니다. 핵심은 하나의 상위 작업을 여러 하위 작업으로 나누어 동시에 실행할 때, 하위 작업이 모두 끝난 뒤에 상위 작업이 계속된다는 것입니다. 덕분에 작업 간의 부모-자식 관계가 유지되고 작업 취소나 종료와 관련한 오류가 줄어듭니다. API에 들어가기 전에는 프로세스, 스레드, 동기화, 데드락, 세마포어 같은 기본 개념을 복습합니다.

API의 중심은 `java.util.concurrent` 패키지의 `StructuredTaskScope` 클래스입니다. try-with-resources로 스코프를 만들고 `fork`로 각각의 하위 작업을 시작한 뒤 `join`으로 기다렸다가 결과를 처리합니다. 기본 제공 하위 클래스는 두 가지입니다. `ShutdownOnSuccess`는 작업 하나가 성공하면 나머지를 취소하므로 첫 결과만 필요할 때 적합합니다. `ShutdownOnFailure`는 한 작업이 실패하면 모두 취소합니다. 클래스를 상속해 직접 정책을 정의할 수도 있습니다. 디버깅할 때는 `jcmd <PID> Thread.dump_to_file -format=json <file>` 명령으로 스레드 정보를 JSON 형식으로 내보낼 수 있습니다. 작업 관리가 간단해지고 오류를 일관되게 처리할 수 있으며, 리소스가 자동으로 정리되어 백그라운드에 잊힌 채 실행되는 작업도 없어진다는 것이 주요 이점입니다.

## [Taking Out the Trash in Java](https://medium.com/@benweidig/taking-out-the-trash-in-java-19bcc0c7bd0c)

Ben Weidig는 JVM의 가비지 컬렉션(garbage collection, GC)을 개괄합니다. C/C++처럼 메모리를 직접 할당하고 해제할 필요 없이 JVM이 참조가 끊긴 객체를 찾아 회수합니다. 이런 자동 처리에도 비용이 들며 성능에 영향을 줄 수 있습니다. 객체가 저장되는 힙은 세대 가설에 따라 Young Generation(Eden과 두 개의 Survivor 영역)과 Old Generation으로 나뉩니다. Java 8부터 PermGen을 대체한 Metaspace도 따로 있습니다. 스택은 스레드마다 있는 별도 공간이며 메서드 호출 프레임을 저장합니다. Minor GC는 빠르고 알아차리기 어렵지만 major GC는 상당한 "stop-the-world" 일시 정지를 일으킬 수 있습니다.

이어서 저자는 가비지 컬렉터를 비교합니다. Serial은 단일 스레드 애플리케이션이나 리소스가 제한된 환경에 맞고, Parallel은 처리량을 우선합니다. G1은 힙을 여러 영역으로 나누며 많은 JDK 버전에서 기본 GC입니다. ZGC와 Shenandoah는 CPU를 더 쓰는 대신 지연 시간을 극도로 낮추는 데 초점을 맞춥니다. Epsilon은 수집을 전혀 하지 않으며 주로 측정에 쓰입니다. 글 끝에서는 불필요한 객체 생성을 줄이고, 적절한 자료 구조를 선택하고, try-with-resources를 사용하라고 권합니다. 힙 크기와 JVM 매개변수를 조정하기에 앞서 GC 로그를 활성화하고 VisualVM이나 JDK Mission Control 같은 도구로 분석하라고도 합니다.

## [How Precision Time Protocol handles leap seconds](https://engineering.fb.com/2025/02/03/production-engineering/how-precision-time-protocol-ptp-handles-leap-seconds/)

Meta는 데이터센터 시간 동기화에서 Precision Time Protocol(PTP)의 역할이 커짐에 따라 윤초를 어떻게 처리하는지 설명합니다. 밀리초 단위로 동기화하는 NTP에서는 "smearing"이라는 기법을 써서 선형 또는 이차 공식에 따라 시계 속도를 서서히 조절하고 윤초를 흡수했습니다. PTP는 나노초 단위까지 정확하므로 선형 smearing만 적용해도 서버 간 오차가 너무 커집니다.

Meta는 fbclock 라이브러리에서 직접 smearing을 구현했습니다. smearing 기간에 호출되면 라이브러리가 상태를 저장하지 않고 같은 결과를 재현할 수 있는 알고리즘으로 반환할 시간 구간을 옮깁니다. 서비스는 내부적으로 TAI를 쓰면서 클라이언트에는 UTC를 반환할 수 있습니다. 이 방식도 서버 간 차이를 상당히 만듭니다. 이차 smearing을 쓰는 NTP 소스와 비교해 100마이크로초 넘게 차이가 날 수 있고, smearing 기간에 60초가 지나면 주기적 작업의 일정이 거의 1밀리초 어긋날 수 있습니다. 이에 Meta는 가능하면 UTC 대신 TAI를 쓰라고 권합니다. 물론 UTC로의 변환은 대개 어딘가에서 여전히 필요합니다. 업계 전체가 UTC에 의존해 인프라를 단순화할 수 있도록 2035년 이후 윤초를 더하지 않겠다는 제안도 지지합니다.

## [Developer philosophy](https://qntm.org/devphilo)

SF 작가이자 프로그래머인 qntm은 초보 개발자 대상 강연에서 소개한 소프트웨어 개발 철학을 정리합니다. 가장 중요한 것은 처음부터 다시 쓰는 일이 매력적으로 보이는 상황에 프로젝트가 빠지지 않게 하는 것입니다. 그 정도라면 실수는 이미 오래전에 일어났습니다. 쌓여 가는 기술 부채, 갈수록 힘들어지는 단순한 수정, 어려워지는 신규 인력 온보딩, 아무도 이해하지 못하는 버그가 그 신호입니다. 전체 시간의 50% 안에 작업의 90%를 끝내는 것을 목표로 하라고도 권합니다. 동작하는 코드를 쓰면 겨우 절반을 온 것이며, 나머지는 다듬기, 경계 사례 처리, 테스트, 성능 최적화에 쓰입니다.

또한 좋은 습관은 매번 말로 상기시키기보다 테스트나 자동 수정 도구로 자동화하라고 합니다. 끝없이 대기하는 요청, 10억 행짜리 테이블, 빈 문자열 같은 "병적인" 데이터를 항상 고려해야 합니다. 경계 사례를 다루는 것이 프로그래머의 일이기 때문입니다. 시간 여유가 있으면 더 단순하게 쓸 방법을 찾고, 인터페이스가 명확하고 부작용이 적어 테스트하기 쉬운 코드를 작성합니다. 마이크로서비스와 모놀리스 사이의 균형을 잡고 뚜렷한 이점이 있을 때만 서비스를 나눕니다. 마지막으로 코드는 이론적으로 맞는 데 그치지 않고, 맞다는 사실을 쉽게 알아볼 수 있어야 합니다. 그래야 나중에 주변 코드를 바꾸는 일이 위험해지지 않습니다.

## Bonus

### Bonus 1: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[System Design: Why Is Docker Important?](https://www.youtube.com/watch?v=QEzbZKtLi-g)

### Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![JWT 101: Key to Stateless Authentication](https://substack-post-media.s3.amazonaws.com/public/images/fc4c9cac-3046-4b45-9dd8-7dccc79b4e2c_1280x1608.gif)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
