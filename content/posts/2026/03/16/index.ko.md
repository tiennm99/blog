---
title: "Newsletter #90"
date: 2026-03-16
tags: ["AI-Assisted", "Newsletter", "Compiler", "AI Agents", "Performance", "System Design", "Nghề nghiệp"]
categories: ["Newsletter"]
---

*Newsletter #90을 즐겨 주세요.*

## [Against Query Based Compilers](https://matklad.github.io/2026/02/25/against-query-based-compilers.html)

쿼리 기반 컴파일러가 널리 쓰이는 가운데, matklad는 그 방식에 숨어 있는 함정을 짚습니다. 컴파일러 실행을 함수 호출 그래프로 보고, 입력이 바뀌면 그 입력에서 루트 쿼리까지 경로에 있는 노드만 다시 계산한다는 발상입니다. 중간 결과가 같으면 조기 중단(early cutoff)으로 이후 계산을 생략합니다. 하지만 갱신해야 할 작업의 양이 출력의 변화량보다 작아질 수는 없습니다. 해시나 암호화처럼 눈사태 효과가 있는 계산에서는 문자 하나만 바꿔도 거의 모든 결과가 달라져 증분 계산의 이점이 사라집니다. 저자는 이 방식의 효과가 원본 언어의 의존 관계 구조에 의해 제한된다고 결론 내립니다.

Zig와 Rust를 비교하면 차이가 드러납니다. Zig는 모든 이름을 명시적으로 선언해야 하므로 파일마다 독립적으로, 병렬로 파싱하고 이름을 해석할 수 있습니다. Rust에서는 매크로가 코드를 생성하고 크레이트 전체에서 이름을 해석하므로, `a.rs`의 한 줄이 `b.rs`의 분석 결과를 바꿀 수 있습니다. 트레이트 시스템은 다른 파일에 충돌하는 `impl` 블록이 *없다는 사실*에도 의존합니다. 저자는 컴파일을 맵리듀스처럼 크고 독립적인 단위로 나눌 수 있도록 언어를 설계하고, 쿼리는 보완책으로만 쓰되 컴파일 후반으로 최대한 미루라고 권합니다.

## [The Great Developer Divide: How AI Is Reshaping the Software Job Market Into Three Tiers](https://itrevolution.com/articles/the-great-developer-divide-how-ai-is-reshaping-the-software-job-market-into-three-tiers/)

IT Revolution은 AI가 프로그래밍 직업을 없애기보다 일자리 시장을 세 층으로 나누고 있다고 봅니다. 그 와중에 연봉 15만 달러의 안정적인 ‘괜찮은 Java 개발자’ 자리는 줄고 있습니다. **상위층**(25만~50만 달러 이상)은 전략적 시스템 사고, AI 조율 능력, 아키텍처 판단력을 갖춘 사람에게 돌아갑니다. **융합형 중간층**(15만~30만 달러)은 기술을 제품, 디자인, 운영과 결합합니다. AI 에이전트 집단을 감독하는 플릿 슈퍼바이저나 에이전트 전문가 같은 새 역할도 포함됩니다. **자동화되기 쉬운 층**(8만~13만 달러, 축소 중)은 반복적인 프로그래밍 업무를 맡으며, AI와 전 세계 인력의 압박을 동시에 받습니다.

저자에 따르면 AI가 직접 일자리를 빼앗기보다, 반복 업무에 이전 수준의 임금을 지불하기 어려워지는 경제적 변화를 가속합니다. 제조업의 일자리 양극화와 비슷하지만 훨씬 빠릅니다. 엔지니어 채용 수요는 여전히 증가하되 요구하는 역량이 달라집니다. 프롬프트 작성, AI/ML 기초, 시스템 설계, 빠른 코드 독해, 어떤 일에 AI를 쓸지 판단하는 능력, AI 결과를 비판적으로 검토하는 태도가 중요합니다. 개발자에게는 목표로 할 층을 주도적으로 선택하고 특정 분야의 전문성을 경쟁력으로 키우라고 조언합니다.

## [Engineering Speed at Scale — Architectural Lessons from Sub-100-ms APIs](https://www.infoq.com/articles/engineering-speed-scale/)

InfoQ의 글은 짧은 지연 시간이 코드 몇 줄을 다듬어 얻는 결과가 아니라, 의도적인 설계의 결과라고 주장합니다. 보안이나 신뢰성과 마찬가지로 제품 기능으로 다뤄야 합니다. 대규모 시스템에서는 서비스마다 수십 밀리초가 쌓여 전환율이 떨어집니다. 핵심 도구는 **지연 시간 예산**입니다. 목표인 100 ms를 엣지, 게이트웨이, 서비스 로직, 데이터 접근, 네트워크에 나눠 새 기능이 추가될 때마다 ‘어느 계층에서 시간을 줄일 것인가?’를 묻습니다. 지연은 코드 자체보다 네트워크 홉, JSON 직렬화, 콜드 캐시, 인덱스가 없는 쿼리, 느린 의존 서비스에서 비롯되는 경우가 많습니다.

주요 패턴에는 `CompletableFuture`와 신중하게 크기를 정한 스레드 풀을 이용하는 비동기 병렬 호출, 로컬 Caffeine에서 Redis를 거쳐 데이터베이스로 내려가는 2단계 캐시, 그에 맞는 캐시 무효화와 민감 데이터 분류가 있습니다. 회로 차단기와 타임아웃도 지연 시간 예산에 맞춰 오래 기다리기 전에 실패하도록 합니다. 관측 가능성도 필수입니다. p50·p95·p99 백분위수, 분산 추적, 오류 예산 소진율에 따른 SLO 경보로 성능 저하를 일찍 발견합니다. 장기적으로 속도를 지키는 것은 문화입니다. 팀 전체가 지연 시간에 책임을 지고 설계 검토와 릴리스 절차에 성능에 관한 질문을 넣어야 합니다.

## [Can AI Agents Build Real Stripe Integrations?](https://stripe.com/blog/can-ai-agents-build-real-stripe-integrations)

Stripe는 AI 에이전트가 결제 연동을 처음부터 끝까지 구축할 수 있는지 알아보려 했습니다. 결제에서 ‘거의 맞는’ 연동은 실패이기 때문입니다. 실제 프로젝트를 모사한 환경 11개에 소스 코드, 데이터베이스, 스크립트, 테스트 API 키를 제공하고, API와 사용자 인터페이스를 대상으로 자동 테스트해 점수를 매겼습니다. 과제는 데이터 이전과 API 버전 업그레이드 같은 백엔드 전용, 브라우저로 제출해야 하는 풀스택, Checkout이나 구독의 한 기능에 집중하는 ‘gym’ 세 가지로 나눴습니다. 모든 모델은 goose 기반 하네스에서 실행했으며 MCP 서버가 터미널, 브라우저, 문서 검색 도구를 제공했습니다.

결과는 기대를 넘었습니다. Claude Opus 4.5는 풀스택 과제 네 개에서 평균 92%를 기록했고, GPT-5.2는 gym 과제 두 개에서 73%로 앞섰습니다. 에이전트는 기존 Card Element 연동을 Checkout으로 이전하고, Stripe Link로 테스트 결제를 직접 완료했으며, 기존 Checkout 화면에서 API 매개변수의 80% 이상을 정확히 역추론했습니다. 그래도 모호한 상황에는 약했습니다. 가짜 데이터 때문에 발생한 400 오류를 엔드포인트가 잘 동작한 증거로 본 경우가 있었고, 브라우저 동작이 막혔을 때 새로고침만 하면 되는데도 포기하기도 했습니다. Stripe는 커뮤니티가 에이전트 도구를 개선할 수 있도록 AI 툴킷에 벤치마크를 공개했습니다. 벤치마크를 만드는 과정에서도 문서 오류를 찾아 고칠 수 있었습니다.

### Bonus

**이미지:**
![CPU vs GPU vs TPU](https://substackcdn.com/image/fetch/$s_!SFnp!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdf0d363e-62b7-4b3f-940d-d19f7a55c610_3000x3900.png)
![How OAuth 2 Works](https://substackcdn.com/image/fetch/$s_!ipY-!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2931d40e-cce8-4ecd-a520-b5f80679c315_2528x3626.png)
![How Distributed Tracing Works at the High Level?](https://substackcdn.com/image/fetch/$s_!Ehq9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4f417b56-c66c-45fd-8308-dab9af381ced_2252x2752.png)
![Top 4 API Gateway Use Cases](https://substackcdn.com/image/fetch/$s_!4UUW!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0357d808-5db9-4e18-8262-8dee58fd697d_2508x3000.jpeg)

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
