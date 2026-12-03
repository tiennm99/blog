---
title: "Newsletter #74"
date: 2025-12-27
tags: ["AI-Assisted", "Newsletter", "Software Architecture", "Databases", "Cloud Cost", "Performance", "API Design"]
categories: ["Newsletter"]
---

*Claude Code를 써 보려고 Claude를 구독한 뒤로 AI 관련해서 돈을 쓴 지 꽤 됐어요. 이번에는 [Z.ai](https://z.ai)의 [GLM Coding Plan](https://z.ai/subscribe)을 한번 써 보려고 결제했어요. 현재 이 요금제로 Z.ai의 최신 모델인 GLM-4.7을 사용할 수 있어요. 이제 [Claude Code](https://claude.com/product/claude-code)에 [Z.ai API](https://z.ai/model-api)를 연결해서 돈값을 할 만큼 부지런히 써 보려고요^^. Newsletter #74를 즐겨 주세요.*

## [Goodbye Microservices: From 100s of problem children to 1 superstar](https://www.twilio.com/en-us/blog/developers/best-practices/goodbye-microservices)

Twilio Segment는 이벤트를 서버 측 대상(destination)으로 전달하는 부분에서 마이크로서비스 아키텍처를 포기한 이유를 설명합니다. 처음에는 모든 이벤트가 하나의 큐를 거쳤습니다. 어느 한 대상이 느려지거나 오류를 내면 재시도가 시스템 전체를 막았습니다(head-of-line blocking). 팀은 장애를 격리하려고 대상마다 서비스와 큐를 하나씩 만들고 소스 코드도 별도 저장소로 분리했습니다. 처음에는 효과적이었지만 대상이 140개를 넘으면서 저장소별로 공용 라이브러리 버전이 달라졌습니다. 서비스마다 부하 패턴이 달라 오토스케일링을 설정하기 어려웠고, 엔지니어 세 명이 시스템을 운영하는 데만 업무 시간 대부분을 써야 했습니다.

해법은 모든 대상을 모노레포 안의 단일 서비스로 합치고, 의존 라이브러리 120개의 버전을 각각 하나로 통일하는 것이었습니다. 테스트 중 HTTP 트래픽을 기록하고 재생하는 Traffic Recorder도 만들었습니다. 덕분에 140개가 넘는 대상의 테스트를 몇 시간씩 기다릴 필요 없이 몇 밀리초 만에 끝낼 수 있었습니다. 개발 속도는 눈에 띄게 빨라졌습니다. 공용 라이브러리 개선 건수는 이전 32건에서 1년 동안 46건으로 늘었습니다. 확장도 쉬워졌고 갑작스러운 부하로 한밤중에 호출되는 일도 사라졌습니다. 그 대신 장애를 격리하기 어려워졌고 프로세스 내부 캐시의 효율이 떨어졌으며 라이브러리 하나를 업그레이드하면 여러 대상이 동시에 작동하지 않을 수 있게 됐습니다. 모놀리스로 돌아가려면 견고한 테스트 모음이 있어야 하고 이런 절충점을 분명히 받아들여야 합니다.

## [5 engineering dogmas it's time to retire](https://newsletter.manager.dev/p/5-engineering-dogmas-its-time-to)

Anton Zaides는 소프트웨어 업계에서 익숙한 다섯 가지 “정설”을 다시 살펴보자고 제안합니다. 첫째는 “바퀴를 다시 발명하지 말고 라이브러리를 찾아라”입니다. 의존 라이브러리를 남용하면 보안에 취약해지고 업데이트도 계속 따라가야 합니다. 약 11줄짜리 left-pad가 npm에서 삭제돼 Facebook, Spotify, Netflix의 빌드가 깨진 일이 대표적입니다. 둘째는 “모든 PR은 리뷰해야 한다”입니다. 리뷰는 가치가 크지만 획일적으로 의무화하면 팀의 속도가 느려집니다. Pylon에서는 엔지니어가 스스로 병합하고, 의견이 필요하거나 변경 위험이 크거나 팀에 새로 합류했을 때만 리뷰를 요청합니다. 페어 프로그래밍도 좋은 대안입니다. 셋째는 “2–4주 스프린트가 현대적인 업무 방식이다”입니다. Shape Up은 6주 주기에 1~2주의 예정된 프로젝트 휴지기를 두며, Scrum이나 Kanban 외에도 업무를 구성할 방법이 있음을 보여 줍니다.

넷째는 “모든 변경을 기능 플래그 뒤에 둬야 한다”입니다. 남용해 활성화된 플래그가 수백 개가 되면 코드가 복잡해지고 테스트하기 어려우며 안전하다는 착각도 생깁니다. 때로는 스테이징 환경에서 충분히 테스트한 뒤 배포하는 것으로도 충분합니다. 다섯째는 “주석이 필요하면 코드가 너무 복잡한 것이다”입니다. 어느 쪽으로든 극단적인 입장은 합리적이지 않습니다. 주석 한두 줄로 다음 사람이 몇 시간을 아낄 수 있기 때문입니다. 저자는 완전히 불합리한 주장은 하나도 없지만, 좋은 엔지니어링 관리자는 팀의 현실에 맞춰 균형을 잡아야 한다고 결론 내립니다.

## [What Does a Database for SSDs Look Like?](https://brooker.co.za/blog/2025/12/15/database-for-ssd.html)

Marc Brooker는 2025년에 SSD에 맞춰 관계형 데이터베이스를 처음부터 설계하면 어떤 모습일지 묻습니다. Postgres와 MySQL은 회전식 디스크 시대에 나왔지만 오늘날 NVMe SSD는 처리량과 지연 시간 양쪽에서 약 1,000배 빠릅니다. 현재 EC2 인스턴스 가격으로 Jim Gray의 “5분 규칙”을 다시 계산하면, 비용을 최적화하기 위해 약 30초 안에 다시 읽힐 것으로 예상되는 페이지를 캐시에 보관해야 합니다. SSD는 전송 블록이 약 32kB보다 크면 처리량, 작으면 IOPS의 제약을 받습니다. 따라서 평균 전송 크기를 32kB보다 훨씬 작게 잡지 않는 편이 좋습니다. 로컬 SSD에 쓴 데이터는 한 대의 장비에서만 내구성이 보장되므로 현대적인 데이터베이스는 다른 가용 영역(AZ)으로 동기 복제하고 커밋 시점에만 AZ 간 지연을 부담해야 합니다. 고품질 하드웨어 클록을 사용해 강한 일관성을 유지하면서 읽기를 확장할 수 있어야 합니다.

저자는 WAL을 단일 장비의 디스크에 쓰는 것은 필요조건도 충분조건도 아니라고 봅니다. 트랜잭션은 여러 장비와 AZ에 걸쳐 내구성을 보장하는 분산 로그에 커밋하고, 아무 복제본에서나 로그를 재생해 복구할 수 있어야 합니다. 결론적으로 관계형 모델, SQL, 원자성, 격리성(기본값은 SNAPSHOT 권장), 강한 일관성은 유지합니다. 내구성, 읽기·쓰기 확장, 고가용성은 분산 시스템의 문제로 다루고 로컬 내구성과 복구를 위한 최적화는 대부분 제거합니다.

## [The Economics of System Design: FinOps, Auto-Scaling, and Spot Instances](https://designgurus.substack.com/p/cloud-cost-optimization-101-5-strategies)

글은 리소스를 충분히 활용하지 않아 클라우드 지출의 약 30%가 낭비되는 것으로 추산되는데도 시스템 설계에서 비용을 자주 간과한다고 지적합니다. 불필요한 쿼리 하나나 놀고 있는 서버 한 대는 사용자가 100명일 때는 별일 아닐 수 있지만 수백만 명으로 늘면 큰 지출로 이어집니다. 이미 비용이 많이 드는 아키텍처를 나중에 고치기가 훨씬 어려우므로 처음부터 비용을 우선 고려해야 합니다.

저자는 다섯 가지 전략을 제시합니다. 먼저 처음부터 효율적으로 설계하고 마이크로서비스의 장단점을 따져 단순한 구조를 우선합니다. 둘째, 리소스 규모를 적절히 선택하고 자동 확장과 사용량 기반 과금 방식의 서버리스 서비스를 이용합니다. 셋째, Redis 같은 캐시를 활용하고 필요한 데이터만 가져오거나 적절한 인덱스를 만드는 등 쿼리를 최적화해 데이터베이스 부하를 줄입니다. 넷째, 잊고 있던 테스트 환경 같은 유휴 리소스를 꾸준히 찾아 종료하고 비프로덕션 시스템이 밤에 꺼지도록 예약합니다. 마지막으로 비용을 모니터링하고 알림을 설정하며 엔지니어가 비용을 성능 지표로 보는 FinOps 문화를 구축합니다. 잘 설계된 시스템은 확장 가능하고 빠르면서도 비용 효율적이어야 합니다.

## [The Big-O Complexity of Vibe Coders](https://www.shiveesh.com/thoughts-and-ideas/the-big-o-complexity-of-vibe-coders)

현재 바이브 코딩(LLM과 대화하며 프로그래밍하는 방식)은 주로 결과를 내는 속도로 평가됩니다. 하지만 저자는 기업에서 LLM 사용이 늘어나면 알고리즘의 Big-O 복잡도를 분석하듯 비용이 어떤 속도로 증가하는지가 중요해질 것으로 봅니다. 바이브 코딩을 쓰지 않는 팀은 느리고, 이를 남용하는 팀은 특히 한 번 입력하고 계속 다시 시도하는 방식으로 작업할 때 이유도 모른 채 큰 토큰 비용을 부담합니다. 프롬프트를 보낼 때마다, 그리고 수정할 때마다 토큰을 소비하므로 짧은 반복을 여러 차례 거치는 작업 흐름의 복잡도는 O(n)보다 O(n²)에 가까울 수 있습니다. 모호한 프롬프트는 해법의 범위를 넓혀 여러 차례 수정이 필요하지만, 처음부터 제약을 명확히 밝히는 정확한 프롬프트는 더 빠르게 답에 수렴합니다.

저자에 따르면 바이브 코딩을 가장 잘하는 사람은 가장 빠르게 반복하는 사람이 아니라 실제로 활용되는 결과물당 토큰 “Big-O”가 가장 낮은 사람입니다. 바이브 코딩은 개인의 작업 속도를 높이고, 토큰을 아끼는 바이브 코딩은 팀 전체가 규모를 키울 수 있게 합니다. 다만 브레인스토밍이나 결실이 없을 수도 있는 방향을 시험하는 등 창의적이고 탐색적인 작업에는 이 관점이 적합하지 않습니다. 이런 작업은 본래 토큰 효율이 떨어져도 가치가 있으므로 모든 일을 최적화 대상으로 삼을 필요는 없습니다.

## [Design is more than code](https://linear.app/now/design-is-more-than-code)

Linear 공동 창업자 Karri Saarinen은 “디자이너가 코드를 작성해야 하는가”라는 논쟁이 지나치게 협소하다고 봅니다. 더 큰 질문은 AI와 새로운 도구가 생겼을 때 디자이너의 역할이 어떻게 바뀌고, 코드로 곧바로 디자인하는 방식으로 몰아가면 무엇을 잃게 되는지입니다. 디자인은 분야, 고객, 사람에 따라 다양한 형태를 띱니다. 엔지니어도 아키텍처를 그리거나 절충점을 따져 보기 위해 코드에서 잠시 벗어날 때가 많습니다. 그가 말하는 첫 단계는 “문제를 설계하는 것”입니다. 문제를 당연한 전제로 받아들이기 전에 실제로 존재하는지, 누가 정의했는지 묻습니다. 디자인 프로젝트가 길어지거나 실패하는 가장 흔한 이유는 문제가 명확하지 않아 관계자마다 서로 다른 문제를 떠올리기 때문입니다.

다음은 개념과 구현 두 단계로 이루어진 “해법 설계”입니다. 개념 단계에서는 전체적인 형태를 찾습니다. 예를 들어 Linear에서 프로젝트는 이슈를 모으는 라벨을 넘어 독립된 개체로 다룹니다. 구현 단계에서는 아이디어를 화면에 옮기며, 코드와 실제 재료가 필수적입니다. 그는 그 전까지의 작업을 에이전트에게 줄 목표, 맥락, 프롬프트를 준비하는 일에 비유합니다. 그가 우려하는 것은 도구 자체가 아니라 제품에 직접 구현하는 작업이 기본이 되면서 충분히 숙고하는 일이 줄어드는 것입니다. 그에게 디자인이란 언제나 올바른 문제, 의도, 비전을 찾는 일입니다.

## [How we saved 70% CPU and 60% memory in Refinery](https://www.honeycomb.io/blog/how-we-saved-70-cpu-60-memory-refinery)

Honeycomb은 Go로 작성한 테일 기반 트레이스 샘플링 도구 Refinery 3.0이 내부 클러스터의 CPU 사용량을 70%, 메모리 사용량을 60% 줄여 노드 72개로 구성된 클러스터를 절반 규모로 줄인 과정을 공유합니다. 프로파일을 분석하니 모든 스팬을 필드 수백 개가 들어 있는 `map[string]any`로 완전히 역직렬화하는 것이 근본 원인이었습니다. CPU 시간의 약 50%가 메모리 할당에, 거의 4분의 1이 가비지 컬렉션에 쓰였습니다. 실제 샘플링 로직에는 약 12%만 쓰였고, 스팬 대부분은 나중에 버려졌습니다.

해법은 전체 역직렬화를 없애는 것이었습니다. Refinery는 MessagePack 데이터에서 필요한 필드 몇 개만 골라 읽고, 완전한 map보다 훨씬 작은 직렬화 상태를 그대로 유지합니다. 벤치마크에서 필요한 필드만 읽으면 약 17ns가 걸리고 메모리 할당은 없었습니다. map으로 읽으면 약 296ns가 걸리고 할당이 9번 발생했습니다. JSON과 OTLP 등 다른 입력 형식은 직접 MessagePack으로 변환합니다. 팀은 지표 수집도 최적화하고, 풀로 큰 버퍼를 재사용했으며, 샘플링 여부를 결정하는 루프를 병렬화했습니다. 코드는 길고 복잡해졌지만 고급 알고리즘이나 Rust로의 재작성은 필요하지 않았습니다. 프로세스가 실제로 해야 하는 일을 다시 정의하고 그 일만 하면 됐습니다.

## [From Junior to Senior: 7 API Design Patterns That Scale](https://designgurus.substack.com/p/from-junior-to-senior-7-api-design)

이 글은 API가 잘 확장되도록 돕는 아키텍처 결정 일곱 가지를 소개합니다. 이는 로직에 주로 집중하는 주니어와 시스템이 서로 통신하는 방식에 집중하는 시니어의 차이이기도 합니다. 첫째, 리소스 중심으로 설계합니다. `POST /updateUserEmail` 같은 RPC 스타일 엔드포인트 대신 `/users` 같은 명사를 쓰고 HTTP 메서드(GET, POST, PUT, PATCH, DELETE)로 동작을 표시하면 API의 동작을 예측하기 쉽습니다. 둘째, 오류를 응답 본문에 담아 항상 `200 OK`를 반환하는 대신 정확한 HTTP 상태 코드를 반환합니다. 모니터링과 로드 밸런싱, 캐시가 이 코드에 의존하기 때문입니다. 디버깅할 때도 4xx(클라이언트 오류)와 5xx(서버 오류)를 구분하는 것이 중요합니다. 셋째, 페이지네이션입니다. 오프셋 기반 방식은 데이터베이스가 건너뛰는 행까지 읽어야 하므로 데이터가 많아지면 느려집니다. 커서 기반 방식은 인덱스를 활용해 속도를 일정하게 유지합니다.

넷째, 멱등성 키는 요청이 중복 처리되는 것을 막습니다. 예를 들어 네트워크 문제로 응답이 없어 사용자가 다시 제출했을 때 두 번 결제되는 일을 방지합니다. 다섯째, 요청 속도 제한(rate limiting)은 과부하로부터 시스템을 보호합니다. 여섯째, API에 버전을 붙여 기존 클라이언트가 깨지지 않게 합니다. 일곱째, OpenAPI/Swagger로 빠짐없이 문서화합니다. 잘 설계한 API는 사업 성장을 뒷받침할 안정적인 토대가 되지만, 잘못 설계한 API는 병목이 됩니다.

## Bonus

### 이미지

![Evolution of HTTP](https://substackcdn.com/image/fetch/$s_!3GQA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F82f1e76a-8fbf-4e8f-b030-e20037c66f70_3000x3900.png)
![System Performance Metrics Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Zyn0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F063ae714-8714-4695-8b0e-16a765c5c1a8_2360x2960.png)
![Why Is Nginx So Popular?](https://substackcdn.com/image/fetch/$s_!ta7a!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fe42382d5-9be5-443a-9f75-56ecfa22569c_2360x2960.png)
![Network Debugging Commands Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!sXIK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa25e1401-cc6f-49f1-9ed1-6f093a01ac6c_2360x2664.png)
![Hub, Switch, & Router Explained](https://substackcdn.com/image/fetch/$s_!BXWB!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F09a8b52f-2b80-4762-92cd-c5d18d5a7a3c_2360x2960.png)

**평가:** *Z.ai가 URL 하나를 처리하는 속도는 제법 빨라요. 처음에는 꽤 괜찮았는데, URL을 더 넣을수록 요약이 길어지고 영어도 너무 많이 쓰는 것 같아요. 조금 더 간결하게 요약해 달라고 해야 했어요. 나중에 나아졌으면 좋겠어요(이미 결제했고 환불도 안 되거든요. 흑흑).*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
