---
title: "Newsletter #1"
date: 2025-02-08
tags: ["AI-Assisted", "Newsletter", "Databases", "Java", "JVM", "Performance", "Concurrency"]
categories: [ "Newsletter" ]
---

*안녕하세요, 여러분. 한동안 게으름을 피우다가 또 이렇게 블로그에 글을 쓰러 돌아왔어요 :D*

*문제인 줄 알면서도 게으름 때문에 고치지 못한 게 있어요. 블로그 글도 많이 읽고 여러 도구를 이것저것 써 보지만, 제대로 된 글을 쓸 만큼 진지하게 파고든 건 하나도 없더라고요. 마음에 와닿는 내용이 있어도 글로 정리하기는 너무 귀찮았어요.*

*그래서 이번에는 지난 한 주 동안 찾아 읽은 좋은 블로그 글을 모아 매주 뉴스레터로 정리하는 방식을 시도해 보려고 해요. 많은 응원 부탁드려요.*

*그럼 바로 제 첫 뉴스레터, Newsletter #1을 소개할게요.*

## [Seconds Since the Epoch](https://aphyr.com/posts/378-seconds-since-the-epoch)

많은 사람이 POSIX 시간(Unix time)을 1970년 1월 1일 00:00:00부터 경과한 초라고 알고 있습니다. 저자는 이 설명이 완전히 정확하지는 않다고 지적합니다. IEEE 1003.1 표준은 POSIX 시간을 UTC를 기준으로 정의하면서 하루의 길이를 정확히 86,400초로 가정합니다. 실제 하루의 길이는 시간이 지나면서 달라지므로, 천문학자들은 UTC가 태양일과 너무 크게 어긋나지 않도록 주기적으로 윤초를 더합니다. 그 결과 글이 작성된 2024년 말 기준으로 POSIX 시간 값은 실제 경과 시간보다 27초 작았습니다. 또 POSIX 시계는 몇 년에 한 번씩 뒤로 뛰며, 이 때문에 인터넷에서 여러 차례 심각한 장애가 발생했습니다.

글은 표준의 부록을 인용해 표준 작성진이 이 차이를 잘 알면서도 계산을 단순하게 유지하려고 의도적으로 무시했음을 보여 줍니다. 저자는 한 컴퓨터에서 시간 간격만 재면 `CLOCK_MONOTONIC`이나 `CLOCK_BOOTTIME`을 사용하고, 다른 시스템과 시각을 주고받을 필요가 없으면 TAI나 GPS를 사용하라고 권합니다. POSIX 시간을 쓰는 시스템과 호환성을 유지해야 할 때는 윤초를 더 긴 시간에 걸쳐 분산해 적용하는 방법을 제안합니다. 글 끝에서는 윤초를 완전히 없애려는 움직임도 언급합니다. 폐지는 2035년에 완료될 예정입니다.

## [B-Trees: More Than I Thought I'd Want to Know](https://benjamincongdon.me/blog/2021/08/17/B-Trees-More-Than-I-Thought-Id-Want-to-Know/)

저자는 Alex Petrov의 *Database Internals*를 바탕으로 강의실에서 접하는 딱딱한 공식 대신 실용적인 관점에서 B 트리(B-Tree)를 설명합니다. 출발점은 분명합니다. 키-값 집합이 더 이상 메모리에 다 들어가지 않으면 디스크에 적합한 자료 구조를 어떻게 설계할 수 있을까요? 디스크 읽기와 쓰기는 RAM보다 훨씬 느리고 항상 페이지 단위로 이루어집니다. 그래서 디스크에 저장한 이진 탐색 트리(BST)는 키를 비교할 때마다 거의 한 번씩 디스크에 접근해야 합니다. B 트리는 한 노드에 수백 개의 키를 모아 분기수를 높이고, 디스크를 한 번 읽을 때 더 많은 키를 비교할 수 있게 합니다.

이어서 저자는 구현 세부 사항을 살펴봅니다. 슬롯 페이지(slotted page)는 페이지 헤더, 데이터 셀, 포인터 배열로 구성되어 데이터를 옮기지 않고도 키의 순서를 바꿀 수 있습니다. 내부 노드의 구분 키를 줄이면 더 많은 키를 담을 수 있습니다. 오버플로 페이지를 사용하더라도 긴 키의 접두부는 기본 페이지에 남겨 두므로 대부분의 쿼리는 추가 읽기 없이 처리됩니다. 형제 노드 포인터를 사용하면 부모 노드로 돌아가지 않고도 범위 스캔을 할 수 있습니다. 글은 지연 B 트리, FD-Tree, Bw-Tree 등의 변형을 소개하며 마무리합니다. 이런 구현 최적화는 Big-O 복잡도를 그대로 유지하면서도 실제 데이터베이스 성능에 큰 영향을 줍니다.

## [SQL NULLs are Weird!](http://raymondtukpe.com/sql-nulls-are-weird.html)

저자는 Convoy와 LiteQueue를 다루다가 발견한 의외의 동작을 소개합니다. SQL에서 NULL은 알 수 없는 값을 나타내므로 `NULL = NULL`의 결과는 참이 아닌 NULL입니다. 따라서 UNIQUE 제약 조건에서는 각각의 NULL을 서로 다른 값으로 취급합니다. 이 때문에 열 하나나 `UNIQUE(email, deleted_at)`과 같은 열 조합에 NULL이 있으면 "중복" 행이 여러 개 생길 수 있습니다. 저자는 SQLite, PostgreSQL, MySQL에서 이 동작을 확인했습니다. SQLite 문서에서도 이 동작이 일관되지 않다고 인정합니다. UNIQUE에서는 NULL을 서로 다른 값으로, SELECT DISTINCT와 UNION에서는 같은 값으로 취급합니다.

글에서는 유일성을 보장하는 두 가지 방법을 제시합니다. 첫 번째는 `COALESCE`로 NULL을 고정된 값으로 바꾸는 생성 열을 추가하는 방법입니다. 이 방법은 테이블의 열을 늘리며, 두 행의 이메일과 삭제 시각이 같으면 여전히 충돌합니다. 저자가 권하는 두 번째 방법은 `email` 열에 `deleted_at IS NULL` 조건을 적용해 부분 고유 인덱스를 만드는 것입니다. 삭제되지 않은 행에만 제약을 적용하므로 저장 공간을 덜 쓰고 오류도 줄어듭니다. 또한 최신 데이터베이스 관리 시스템은 NULL 값을 명시적으로 비교할 수 있는 `IS [NOT] DISTINCT FROM`을 지원합니다.

## [Understanding JVM Garbage Collector Performance](https://mill-build.org/blog/6-garbage-collector-perf.html)

Mill 블로그에 실린 Li Haoyi의 글은 JVM의 가비지 컬렉터(GC)를 이론적 기초부터 실제 측정 결과까지 설명합니다. 저자는 간단한 복사 방식의 GC부터 살펴봅니다. 루트에서 참조를 따라가며 살아 있는 객체의 집합(live-set)을 찾아 비어 있는 힙의 나머지 절반으로 복사한 뒤, 기존 절반을 통째로 비웁니다. 이 방식과 달리 참조 카운팅은 힙을 압축할 수 없고 순환 참조를 회수할 수도 없습니다. 이 모델에서 몇 가지 결론을 얻을 수 있습니다. 메모리 할당 비용은 아주 낮습니다. 일시 정지 시간은 live-set의 크기에 비례하며 가비지의 양과는 무관합니다. live-set에 비해 힙이 클수록 GC 비용은 점차 줄어듭니다.

Java 23에서 G1(기본 GC)과 ZGC로 진행한 측정은 이러한 결론을 뒷받침합니다. 메모리를 늘리면 처리량이 높아지며 일시 정지 시간은 그대로입니다. 세대별 최적화 덕분에 수명이 짧은 객체는 훨씬 빠르게 수집됩니다. ZGC는 메모리를 약 두 배로 늘릴 수 있다면 정지 시간을 몇 밀리초로 줄일 수 있습니다(힙 크기가 live-set의 네 배 이상이면 정지 시간이 몇 밀리초에 불과합니다). 글은 큰 데이터를 SQLite, Redis, Memcached 등으로 프로세스 밖에 옮겨 live-set을 줄이고, 프로세스 내부의 LRU 캐시에는 주의하라고 권합니다. 작은 프로세스 여러 개를 큰 프로세스 하나로 합치면 정지 시간이 더 길어질 수 있다는 점도 짚습니다.

## [A Deep Dive into JVM Start-Up](https://www.youtube.com/watch?v=ED1oc7gn5uY)

익숙한 `System.out.println("Hello World")` 한 줄이 실행되기까지 JVM은 내부에서 많은 일을 합니다. Java 공식 YouTube 채널의 이 발표는 매개변수 분석, 시스템 리소스 확인, 환경 설정부터 클래스의 로딩, 링킹, 초기화까지 JVM 시작 과정 전체를 따라갑니다. JVM이 애플리케이션을 위해 "세계를 만드는" 데 필요한 작업들입니다.

영상 후반부에서는 시작 시간과 성능을 크게 개선할 것으로 기대되는 Project Leyden의 향후 변경 사항을 소개합니다. 매일 사용하는 핵심 플랫폼을 더 깊이 이해하고 싶은 Java 개발자에게 유용한 참고 자료입니다.

## [Parallel processing with Virtual Threads - A comparative analysis](https://www.dhaval-shah.com/parallel-processing-virtual-threads-reactor-vs-jdk/)

Spring Core Reactor와 JDK 21의 병렬 처리를 비교한 이전 글에 이어, 저자는 이번에 두 방식이 가상 스레드(virtual thread)에서 동작할 때를 비교합니다. 운영체제 스레드는 리소스를 많이 쓰고 동시에 실행할 수 있는 스레드 수에 한계가 있습니다. 블로킹 작업은 확장성을 떨어뜨리고 컨텍스트 전환 비용도 높습니다. Project Loom의 가상 스레드는 JVM이 관리하므로 생성과 블로킹 비용이 매우 낮고 수백만 개까지 만들 수 있습니다. 특히 I/O 작업이 많은 경우에 적합합니다. 저자는 두 버전의 소스 코드를 모두 보여 줍니다. 하나는 `CompletableFuture`와 JDK의 가상 스레드 실행기를 사용하고, 다른 하나는 같은 실행기에서 Reactor의 `Flux`와 `Mono`를 사용합니다.

객체 100,000개, 250,000개, 500,000개가 담긴 목록으로 측정한 결과, JDK 버전이 Reactor보다 훨씬 빨랐으며 객체 수가 늘어날수록 격차도 커졌습니다. JDK 버전은 Old Gen 영역에서 메모리를 훨씬 더 많이 차지했고, GC 정지 시간과 GC에 쓰인 CPU 시간도 더 길었습니다. 저자는 이러한 차이가 애플리케이션 지연 시간에는 큰 영향을 주지 않았다고 봅니다. 글은 가상 스레드에서는 JDK가 확실한 선택이며, 기존 플랫폼 스레드에서는 Spring Core Reactor가 조금 더 빠르다고 결론짓습니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![A Cheatsheet On Message Queues](https://substack-post-media.s3.amazonaws.com/public/images/2ae8b491-b794-446b-8ca5-25ac552161be_1417x1600.png)
![From Monolith to Microservices: Key Transition Patterns](https://substack-post-media.s3.amazonaws.com/public/images/015e9750-7334-424b-b0c4-9c39bc5dd2d2_1600x1596.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
