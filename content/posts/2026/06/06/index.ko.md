---
title: "Newsletter #109"
date: 2026-06-06
tags: ["AI-Assisted", "AI", "DevOps", "Distributed Systems", "Developer Experience", "Database", "Software Engineering"]
categories: ["Newsletter"]
---

*Newsletter #109를 즐겨 주세요.*

## [A History of IDEs at Google](https://laurent.le-brun.eu/blog/a-history-of-ides-at-google)

Google의 개발 도구 분야에서 12년간 일한 Laurent Le Brun은 파편화된 편집기 생태계가 전사 공통에 가까운 IDE로 바뀌기까지의 과정을 들려줍니다. 2011년에 IDE를 하나로 통일하자는 질문이 나왔을 때는 거의 모두가 “아니요”라고 답했습니다. Jeff Dean은 팀 전체에 같은 편집기를 강요하면 모두가 불행해진다고 봤습니다. 자유에는 비용이 따랐습니다. Bazel 연동, 코드 검색, 포매터처럼 유용한 기능을 IDE별로 다시 구현해야 했습니다. 2013년 무렵 웹 편집기 Cider가 등장했습니다. 처음에는 문서를 빠르게 수정하는 용도였지만 거대한 모노레포 전체를 인덱싱할 수 있는 백엔드 덕분에 Go 개발자에 이어 Java 개발자도 점차 끌어들였습니다.

2020년 팀은 Google의 자체 백엔드를 유지하면서 Cider 인터페이스를 VSCode 코어로 교체하기로 했습니다. 2021년에 엔지니어 5,000명에게 Cider V의 시험 사용을 열었고, 2023년에는 Cider V가 주 저장소에서 이루어지는 개발 활동의 약 80%를 차지했습니다. 엔지니어 대부분이 공통 플랫폼을 쓰자 팀들이 직접 확장 기능을 만들 동기가 생겼습니다. 불과 2년 만에 내부 확장 기능이 약 100개에 이르렀습니다. 코드 제안이나 리뷰 코멘트 자동 처리 같은 AI 기능도 모두에게 훨씬 더 빨리 제공할 수 있었습니다. 저자는 도구 표준화가 큰 효과를 내지만 초기 비용이 높아 모든 기업이 추진할 수 있는 것은 아니라고 봅니다.

## [Finding zombies in our systems: A real-world story of CPU bottlenecks](https://medium.com/pinterest-engineering/finding-zombies-in-our-systems-a-real-world-story-of-cpu-bottlenecks-ea4722e552eb)

2025년 초 Pinterest의 Ray 기반 머신러닝 학습 작업이 불안정한 네트워크 연결 때문에 계속 중단됐고, Kubernetes 플랫폼 팀은 원인을 찾는 데 3개월 넘게 걸렸습니다. 첫 단서는 EC2의 ENA 네트워크 드라이버가 송신 큐가 5초 넘게 멈출 때마다 스스로 리셋된다는 점이었습니다. CPU가 다른 작업에 점유됐을 때의 징후입니다. 더 이상한 것은 클러스터 구성이 같아 보이는데도 가용 영역 하나에서만 문제가 발생했고, 컴퓨터를 재부팅해도 약 일주일만 효과가 있었다는 점입니다. vCPU 96개를 갖춘 GPU 머신에서 전체를 대상으로 한 `perf` 측정은 이상을 보여 주지 않았습니다. `mpstat`로 코어별로 매초 확인한 뒤에야 리셋이 일어날 때 코어 하나에서 시스템 CPU 사용률이 수 초 동안 100%에 이른다는 것을 발견했습니다. 팀은 `perf record`를 2분마다 자동 실행하고 Netflix의 Flamescope로 문제가 발생한 순간을 찾아갔습니다.

리셋 직전마다 kubelet은 전체 CPU의 약 6.5%까지 치솟았습니다. 평소에는 1% 미만이었으며, 사용량 대부분이 `mem_cgroup_nr_lru_pages` 시스템 호출에서 발생했습니다. 커널이 실제로는 240개만 사용되는 메모리 cgroup을 70,000개 가까이 추적하는 “좀비 memcg” 현상이었습니다. 목록을 순회하는 작업이 코어 하나를 통째로 차지해 같은 코어의 네트워크 스레드가 CPU를 얻지 못했습니다. 원인은 기본 이미지 AWS Deep Learning AMI(Ubuntu 20.04)에서 Amazon ECS 에이전트가 기본으로 켜져 있다는 점이었습니다. 에이전트는 ECS 클러스터에 참가하지 못해 계속 중단됐고, 그때마다 회수되지 않는 cgroup 하나를 남겼습니다. 해결책은 매우 간단했습니다. 에이전트의 systemd 유닛을 끄고 모든 머신을 재부팅하면 됐습니다. 멀쩡했던 가용 영역은 알고 보니 또 다른 버그 때문에 에이전트가 애초에 실행되지 않았던 것입니다.

## [Programming Still Sucks.](https://www.stvn.sh/writing/programming-still-sucks-fqffhyp)

Steven Langbroek는 “AI가 프로그래머 일자리를 빼앗을까요?”라는 익숙한 질문에 답하기 위해 이 글을 썼습니다. 그의 답은 아니요입니다. 원인은 “자동화”라는 새 옷을 입은 탐욕입니다. 생일 파티에서 나온 가벼운 질문으로 시작해, 저자는 프로그래밍 일을 불타는 배에 비유합니다. 지도도 선원도 없고, 돛은 거꾸로 달렸으며, 항법 장치는 쓸모없고, 전임자는 끝내지 못한 “혁신 과제”를 남기고 배를 떠났습니다. 그에 따르면 감원에 서명하는 사람들은 결과를 잘 알면서도 스프레드시트와 분기 목표의 압박에 밀립니다. 그들은 늘 “나중에 돌아와 고치자”고 스스로를 달래지만 그 “나중”은 오지 않습니다.

가장 뼈아픈 질문은 주니어 개발자가 어디로 가느냐입니다. 이들의 가치는 오늘 작성하는 코드가 아니라 언젠가 시스템 구석구석을 이해하는 시니어가 된다는 데 있습니다. 산출량을 최적화하려고 수습 과정을 없애면 몇 년 뒤에는 뒤를 이을 사람이 없습니다. 글의 정서적 중심에는 Ben에게 지식을 물려받은 연륜 있는 인프라 전문가 Sara가 있습니다. 다른 누구도 이해하지 못하는 의문의 cron 작업으로 회사를 계속 돌아가게 합니다. Sara가 떠나면 대신할 사람이 필요하지만 회사에는 더 이상 그런 사람을 키울 방법이 없습니다. 저자가 보는 재앙은 기술이 아니라 조직이 스스로를 망가뜨리는 데 있습니다.

## [How Container Filesystem Works: Building a Docker-like Container From Scratch](https://labs.iximiuz.com/tutorials/container-filesystem-from-scratch)

iximiuz Labs의 Ivan Velichko는 `unshare`, `mount`, `pivot_root` 같은 Linux 기본 도구만으로 컨테이너를 직접 만듭니다. Docker를 대체하려는 것이 아니라 `docker run` 아래에서 어떤 일이 일어나는지 명확한 멘털 모델을 갖도록 돕는 것이 목적입니다. 기본은 마운트 네임스페이스입니다. 물리적 파일 시스템 자체가 아니라 프로세스가 볼 수 있는 마운트 목록인 마운트 테이블을 격리합니다. 서로 다른 두 네임스페이스에서 `findmnt`로 확인할 수 있습니다. 저자는 마운트 이벤트의 전파 방식인 private, shared, slave를 강조합니다. 이를 간과하면 컨테이너 안에서 만든 마운트가 호스트로 “새어 나올” 수 있습니다. `chroot`보다 안전한 방식인 `pivot_root`는 상위 마운트가 shared 모드에 있지 않아야 합니다.

실습은 `runc`의 실제 동작을 따라갑니다. Alpine 이미지로 rootfs 디렉터리를 준비하고 mount, pid, cgroup, uts, net 네임스페이스를 만듭니다. 적절한 제약을 걸어 가상 파일 시스템 `/proc`, `/dev`, `/sys`를 마운트하고 컨테이너 전용 `/etc/hosts`, `/etc/hostname`, `/etc/resolv.conf`를 바인드 마운트합니다. `pivot_root`로 루트를 바꾼 뒤 `/proc`의 일부 경로를 읽기 전용으로 만들고 민감한 경로는 tmpfs나 `/dev/null`로 가려 보호를 강화합니다. 보안 측면에서, 신뢰할 수 없는 rootfs에는 외부를 가리키는 심볼릭 링크가 들어 있을 수 있습니다. 실제 런타임은 TOCTTOU 취약점을 피하기 위해 `RESOLVE_NO_SYMLINKS` 플래그와 함께 `openat2()`를 쓰고 파일 디스크립터로 작업합니다. 마지막으로, 호스트의 볼륨을 컨테이너와 공유하는 `-v` 플래그 뒤에서도 바인드 마운트가 동작합니다.

## [Using AI to write better code more slowly](https://nolanlawson.com/2026/05/25/using-ai-to-write-better-code-more-slowly/)

“바이브 코딩” 열풍 속에서 Nolan Lawson은 반대로 묻습니다. 많은 사람이 LLM으로 품질 낮은 코드를 빠르게 만든다면, 같은 도구로 더 좋은 코드를 더 천천히 쓸 수 있을까요? 그의 답은 그렇다는 것입니다. 작업 흐름의 중심에는 여러 모델을 이용한 리뷰가 있습니다. Claude, Codex, Cursor Bugbot이 풀 리퀘스트를 독립적으로 검토하고 오류를 critical, high, medium, low로 분류하게 합니다. 그런 다음 직접 결과를 모아 검증하고 잘못된 경고를 걸러냅니다. 여러 모델을 쓰고 리뷰 사이에 컨텍스트를 비우면 모두가 똑같이 존재하지 않는 오류를 만들어 낼 가능성이 줄어듭니다. 이후 critical과 high 오류는 없어질 때까지 에이전트에 고치도록 하고, 나머지는 고칠 가치가 있는지 판단합니다. 아키텍처 자체에 문제가 드러나면 풀 리퀘스트를 아예 폐기합니다.

흥미롭게도 저자의 작업 속도는 전혀 늘지 않았습니다. 리뷰에서 기존 오류가 자주 드러나 새 기능을 만들 때마다 테스트를 쓰고 예전 코드를 정리하는 “부가 작업”이 생겼기 때문입니다. 에이전트가 수백 줄짜리 풀 리퀘스트를 열 때 내용을 다 이해하지 못한다면 속도를 늦추라고 권합니다. 코드가 어떻게 동작하고 어디서 실패할 수 있는지 에이전트에게 묻고, Mermaid 다이어그램이 포함된 문서를 요청하거나, 완전히 이해할 때까지 Matt Pocock의 `/grill-me` 스킬을 사용합니다. 토큰은 더 많이 들지만 실패할 수 있는 상황을 명확히 파악하고 코드베이스를 더 탄탄하게 만들 수 있습니다.

## [How CockroachDB Built Vector Indexing at Scale](https://blog.bytebytego.com/p/how-cockroachdb-built-vector-indexing)

ByteByteGo는 CockroachDB가 자체 설계한 벡터 인덱싱 알고리즘 C-SPANN을 분석합니다. 트랜잭션을 지원하는 분산 데이터베이스에 적합한 기존의 일반적인 해법이 없었기 때문입니다. 벡터에는 자연스러운 순서가 없어 B-tree를 쓸 수 없습니다. 모든 벡터 인덱스는 속도를 위해 근사 최근접 이웃 검색(ANN)을 받아들입니다. CockroachDB는 여섯 가지 제약을 뒀습니다. 중앙 조정 노드가 없고, 메모리의 대규모 자료 구조에 의존하지 않으며, 네트워크 왕복이 적고, 샤딩이 가능하고, 핫스폿이 생기지 않으며, 실시간 증분 갱신을 지원해야 합니다. 이 조건을 적용하면 기존 HNSW와 IVF는 제외됩니다. C-SPANN은 넓고 얕은 계층형 K-means 트리를 사용합니다. 분기 계수가 약 100일 때 벡터 100만 개에는 세 계층, 100억 개에는 다섯 계층이 필요합니다.

핵심 결정은 각 파티션을 CockroachDB의 일반 키-값 행으로 저장한 것입니다. 별도 인프라 없이 인덱스가 범위 분할, 부하 분산, 복제, 멀티 리전 기능을 그대로 물려받습니다. 공간을 아끼려고 RaBitQ로 1,536차원 벡터를 약 3KB에서 200바이트로 압축합니다(94% 감소). 그런 다음 작은 후보 집합을 원본 벡터로 다시 정렬합니다. 멀티테넌트 환경에서는 `(user_id, embedding)`처럼 앞에 오는 열을 기준으로 사용자별 트리를 만듭니다. `REGIONAL BY ROW`와 함께 쓰면 리전별 데이터 보관 요건도 충족할 수 있습니다. 절충점도 명확합니다. C-SPANN은 지연 시간만 비교하면 벡터 전용 데이터베이스에 뒤지고 현재 프리뷰에서는 유클리드 거리만 지원하지만, 벡터와 트랜잭션 데이터를 함께 다뤄야 하는 워크로드에 매우 잘 맞습니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
