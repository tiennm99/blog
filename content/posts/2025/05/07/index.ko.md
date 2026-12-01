---
title: "Newsletter #20"
date: 2025-05-07
tags: [ "AI-Assisted", "Java", "JDK 24", "Memory Management", "Git", "Vibe Coding", "Algorithms" ]
categories: [ "Newsletter" ]
---

*Newsletter #20을 즐겨 주세요.*

## [Performance Improvements in JDK 24](https://inside.java/2025/03/19/performance-improvements-in-jdk24/)

Inside.java의 이 글은 JDK 23과 비교해 JDK 24에서 눈여겨볼 성능 개선을 JDK 이슈 트래커 항목별로 정리합니다. 코어 라이브러리에서 Foreign Function & Memory API의 `MemorySegment::fill`, `copy`, `mismatch` 같은 일괄 작업은 메모리 영역이 충분히 작을 때 순수 Java 코드로 처리됩니다. 덕분에 Unsafe를 거쳐 네이티브 코드로 전환하는 비용을 피합니다. 문자열 연결에는 여러 중간 `MethodHandle`을 만드는 대신 캐시하고 재사용할 수 있는 숨은 클래스(hidden class)를 사용합니다. SHA3 알고리즘은 byte 배열과 long 배열 사이의 변환을 줄여 최대 27% 빨라졌고, ClassFile API로 옮겨 가는 과정도 시작 시간에 주는 영향을 줄이도록 최적화했습니다.

런타임에서는 JEP 491 덕분에 `synchronized` 블록에서 블로킹되는 가상 스레드가 캐리어 스레드에 고정되지 않고 이를 놓아줄 수 있으므로, `synchronized`를 쓰는 코드의 확장성이 좋아집니다. AVX2를 지원하는 x64 플랫폼에서 `String::indexOf`는 약 1.3배 빨라졌습니다. Project Leyden의 첫 결과물인 JEP 483(Ahead-of-Time Class Loading & Linking)은 AOT 캐시를 사용해 글에 나온 예에서 시작 시간을 약 42% 줄였습니다. JEP 450은 8바이트 객체 헤더를 실험해 일반적인 워크로드에서 메모리 사용량을 10~20% 줄입니다. RISC-V에도 CRC32와 Adler32 등의 내장 함수가 추가됐고, 문자열 비교와 바이트 순서 뒤집기가 최적화됐습니다.

## [Clean your Memory: From Finalize to Cleaner](https://blog.frankel.ch/java-cleaner/)

Stefano Fago는 Java의 가비지 컬렉터(GC)가 메모리를 관리하며 소켓이나 파일 핸들 같은 외부 리소스는 자동으로 해제하지 않는다고 설명합니다. 관리를 잘못하면 리소스가 누수되어 애플리케이션이 점점 느려지거나 중단될 수 있습니다. 예전에는 `finalize()`를 재정의했지만, 이 메서드는 실행 시점을 예측하기 어렵고 객체를 회수하려면 GC 주기를 한 차례 더 거쳐야 하므로 사용 중단 대상으로 지정됐습니다. 객체에 대한 참조가 의도치 않게 남아 누수가 생길 수 있고, 별도의 Finalizer 스레드에서는 경합이 일어나기 쉽습니다. 대안인 Cleaner API는 Java 9부터 쓸 수 있습니다. 내부에서 `PhantomReference`와 데몬 스레드를 사용하지만 Reference 클래스의 복잡한 부분을 감춰 줍니다. 객체와 정리 작업을 등록하면, 객체에 더 이상 도달할 수 없을 때 작업이 큐에 들어가 백그라운드 스레드에서 실행됩니다.

Cleaner를 `AutoCloseable`과 조합할 수 있습니다. `close()`에서 `clean()`을 호출해 필요할 때 바로 정리하고, Cleaner는 안전망으로 둡니다. 다만 비동기로 정리하고 백그라운드 스레드도 필요해 비용이 더 들기 때문에, try-with-resources나 명시적인 `close()` 호출로 리소스를 해제할 수 없을 때에만 Cleaner를 쓰라고 강조합니다. 정리할 객체의 필드에 접근하는 람다는 피해야 합니다. 객체 자체를 의도치 않게 참조해 회수되지 않게 할 수 있기 때문입니다. 같은 Cleaner에서 여러 작업이 동시에 실행될 수 있으므로 정리 작업은 짧게 작성하고 블로킹하지 않도록 해야 합니다.

## [5 Hidden Git Tips for Java Developers](https://www.azul.com/blog/5-hidden-git-tips-for-java-developers/)

Luqman Saeed는 Azul 블로그에서 익숙한 commit, push, pull을 넘어, 눈여겨볼 만한 Git 기능 다섯 가지를 Java 프로젝트 예제와 함께 소개합니다. 첫 번째는 `git bisect`입니다. 어느 커밋이 버그를 만들었는지 모를 때 현재 커밋은 `git bisect bad`, 정상 작동하던 이전 커밋은 `git bisect good <commit-hash>`로 표시합니다. Git은 이진 탐색으로 중간 커밋을 차례로 체크아웃하고, 사용자가 문제의 커밋을 찾아낼 때까지 테스트합니다. 끝나면 `git bisect reset`으로 정리합니다. `git blame <tên-tệp>`는 각 줄을 누가 마지막으로 언제 수정했는지 보여 줍니다. `-L 50,60`으로 범위를 제한할 수 있어 디버깅이나 리팩터링에 앞서 맥락을 파악하는 데 도움이 됩니다. 중간에 다른 작업으로 전환할 때는 `git stash`로 커밋하지 않은 변경 사항을 임시 보관하고 `git stash pop`으로 되돌립니다. `git stash list`와 `git stash apply <stash-id>`로 여러 보관 항목을 관리할 수 있습니다.

Maven이나 Gradle이 생성한 `.class` 파일이나 `target/` 디렉터리 같은 임시 결과물은 `git clean -n`으로 삭제 대상을 미리 확인할 수 있습니다. `-f`는 추적하지 않는 파일을, `-fd`는 디렉터리까지, `-x`는 `.idea/`처럼 무시되는 파일도 삭제합니다. Git 훅은 commit, push, merge 같은 이벤트의 전후에 자동 실행하는 스크립트입니다. 예를 들어 `.git/hooks`에 둔 `pre-commit` 훅에서 `mvn test`를 실행하고 테스트가 실패하면 커밋을 중단할 수 있습니다. 추가 팁으로, `git checkout -`를 사용하면 브랜치 이름을 다시 입력하지 않고 직전에 작업한 브랜치로 돌아가 시간을 아끼고 오타를 피할 수 있습니다.

## [Simplify Your System by Challenging the Status-Quo and Learning from Other Ecosystems](https://www.infoq.com/podcasts/simplify-system-learning-ecosystems/)

InfoQ 팟캐스트에서 Red Hat의 Distinguished Engineer이자 JBang을 만든 Max Rydahl Andersen은 Java를 1년간 떠났다가 돌아와 커뮤니티에 복잡성이 너무 많이 쌓였음을 깨달았다고 말합니다. “종이에 천 번 베이는 것”(thousand paper cuts)처럼 기능 하나하나는 유용하지만 합쳐지면 부담이 됩니다. 그가 참여한 Quarkus는 대부분의 처리를 런타임에서 빌드 시점으로 옮겨 기존 접근법을 뒤집었고, 덕분에 애플리케이션이 매우 빠르게 시작됩니다. 이 속도는 개발 경험도 개선합니다. 핫 리로드와 지속적인 테스트가 가능하고, Dev Services가 PostgreSQL이나 Kafka 같은 서비스를 자동으로 구성하며, Dev UI의 채팅 화면에서 LangChain4J를 통해 AI 서비스를 시험할 수 있습니다.

JBang은 Python과 Node.js에서 영감을 받아 파일 하나만으로 Java를 실행합니다. JDK가 설치돼 있지 않으면 자동으로 다운로드할 수도 있습니다. 그는 더 쉽게 설치할 수 있는 개발 환경이 있다면 그것은 JBang의 버그라고 말합니다. 또한 AI는 소프트웨어 공학의 기초와 시스템 사고를 대신할 수 없다고 봅니다. AI가 취약점(CVE) 악용을 더 빠르게 할 수 있으므로 오래된 시스템을 더 자주 업데이트해야 한다고 지적합니다. 대화 전반의 메시지는 현 상태에 의문을 제기하고 다른 생태계에서 배워 시스템을 단순하게 유지하자는 것입니다.

## [About "vibe coding"](https://tryingthings.wordpress.com/2025/03/24/about-vibe-coding/)

Sorin Costea는 AI에 코드 작성을 맡기는 “vibe coding” 유행을 짧게 다룹니다. 「Vibe coding vs Reality」를 읽고 자신의 회의적인 시각이 혼자만의 것은 아니라고 느꼈습니다. 실제로 Java Maven 프로젝트에 Cursor를 써 보니 클래스 하나의 이름조차 제대로 바꾸지 못했습니다. 클래스 이름은 바꾸면서 파일 이름은 그대로 두었고, 다시 요청하자 새 이름의 빈 파일을 만들었습니다. 같은 일이 두 번 반복됐습니다.

이 경험을 Hacker News에 공유했지만 “하하, Java라니” 같은 반응만 돌아왔습니다. Cursor가 인기 있는 프런트엔드 프레임워크에 대해서만 학습했는지, 아니면 지지자들이 실제 애플리케이션에는 관심이 없는 것인지 의문을 품었습니다. 결국 Cursor를 삭제했고 “마법 같은” AI 솔루션에 더 회의적이 됐습니다. 그래도 생각이 바뀔 가능성은 열어 둡니다. “하지만 내년은요? 내년이면 알겠죠.”

## [Visual-Focused Algorithms Cheat Sheet](https://photonlines.substack.com/p/visual-focused-algorithms-cheat-sheet)

Nick M은 이전에 정리한 자료구조 요약표에 이어, 실무에서 쓰는 주요 알고리즘을 그림 중심의 요약표로 모았습니다. 각 알고리즘은 일상적인 예와 그림으로 설명합니다. 정렬 부분은 단순하지만 O(n²)인 선택 정렬과 삽입 정렬부터, O(n log n)인 힙 정렬과 합병 정렬, 평균 O(n log n)이고 최악 O(n²)인 퀵 정렬까지 다룹니다. Python과 Java에서 사용하는 삽입 정렬과 합병 정렬의 혼합인 Tim Sort도 소개합니다. 탐색 부분에는 O(log n)인 이진 탐색과 그래프를 깊이와 너비 우선으로 순회하는 DFS와 BFS가 나옵니다. 그래프 부분에는 최소 신장 트리를 찾는 Prim과 Kruskal, 최단 경로를 찾는 Dijkstra와 Bellman-Ford(음수 가중치도 처리합니다), 휴리스틱을 쓰는 A*, 그리고 Union-Find와 Ford-Fulkerson이 나옵니다.

이어 문자열 검색, 데이터 압축과 인코딩(Huffman, LZ, 푸리에 변환, JPEG 이미지 압축), 최적화(Simplex, Simulated Annealing), 머신러닝과 데이터 과학, 보안 및 암호 알고리즘을 다룹니다. 끝에는 「14 Patterns to Ace Any Coding Interview」와 「5 Simple Steps for Solving Dynamic Programming Problems」 같은 면접 준비 자료가 있어, 면접을 준비하는 초보 개발자에게 유용합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![3 Steps to Master Your Software](https://substack-post-media.s3.amazonaws.com/public/images/81074d22-5821-4aec-bb2d-0a099d06b6ac_1600x840.png)
![The Ultimate Software Architect Roadmap](https://substack-post-media.s3.amazonaws.com/public/images/67c39b9a-9a91-4e57-9e24-7714b4f806dd_1280x1349.gif)
![How Two-factor Authentication (2FA) Works?](https://substack-post-media.s3.amazonaws.com/public/images/fb1b1cd1-eac3-4b66-a391-9ec73f6c37f3_1280x1502.gif)
![How Amazon S3 Works?](https://substack-post-media.s3.amazonaws.com/public/images/3efae3ad-8c45-4fb2-a79f-6b3387b0751e_1280x1601.gif)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
