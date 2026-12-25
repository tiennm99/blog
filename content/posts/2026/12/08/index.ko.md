---
title: "Newsletter #140"
date: 2026-12-08
tags: ["AI-Assisted", "AI", "Software Architecture", "Go", "PostgreSQL", "Performance", "Data Engineering"]
categories: ["Newsletter"]
---

*Newsletter #140을 즐겨 주세요.*

## [Building Gin: Simple Over Easy](https://manualmeida.dev/articles/gin-simple-over-easy/)

2014년, Manuel Martínez-Almeida는 Go로 소셜 네트워크 Fyve를 만들면서 서버 부분을 위해 Gin을 만들었습니다. Fyve는 성공하지 못했지만 Gin은 12년 넘게 계속 발전해 왔습니다. 당시 Martini는 간결한 첫 예제 덕분에 큰 인기를 끌었지만, 요청마다 리플렉션으로 의존성을 주입했기 때문에 처리 흐름이 가려지고 오류가 났을 때 추적하기 어려웠습니다. Rob Pike의 강연 *Simplicity is Complicated*에서 영감을 받은 저자는 처음에 쓰기 쉬운 것보다 단순함을 우선했습니다. 처리 흐름을 명시적으로 유지하고 리플렉션을 쓰지 않으면서, 매개변수 읽기, 검증, 응답 반환처럼 `net/http`에서 반복되는 작업을 하나의 `*gin.Context` 객체에 모았습니다. 2년 뒤 Go에 `context.Context`가 추가되자 `gin.Context`도 이 인터페이스를 충족하도록 하여 기존 프로그램이 그대로 컴파일되게 했습니다.

라우팅 계층에서 Gin은 정규 표현식 목록을 순회하는 대신 문법을 줄여 `httprouter`와 비슷한 radix 트리를 사용합니다. 덕분에 조회 비용은 라우트 수가 아니라 경로 길이에만 좌우됩니다. 여기에 매개변수용 메모리를 미리 할당하고 `sync.Pool`로 `Context`를 재사용하여 가비지 컬렉터의 부담을 줄이고 지연 시간을 안정적으로 유지합니다. 또한 공개 API의 하위 호환성을 깨지 않겠다는 약속 덕분에 초기에 작성된 많은 코드가 10년이 넘은 지금도 잘 동작합니다. 현재 Gin은 약 8만 8천 개의 GitHub 스타와 29만 개가 넘는 의존 프로젝트를 보유하고 있으며, 메인테이너 커뮤니티에 넘겨져 계속 발전하고 있습니다.

## [Postgres Is Enough](https://postgresisenough.dev/)

**Postgres Is Enough**는 데이터 인프라를 단순화한다는 철학을 중심으로 PostgreSQL 확장과 도구를 모아 놓은 목록입니다. 캐시용 Redis, 전문 검색용 Elasticsearch, 문서용 MongoDB, 이벤트용 Kafka 같은 전문 시스템을 처음부터 서둘러 잔뜩 추가하는 것에 대해, 이 사이트는 대부분의 팀이 너무 일찍 최적화하고 있다고 주장합니다. 데이터베이스를 하나 추가할 때마다 배포, 백업, 모니터링, 보안 패치, 버전 업그레이드, 구성 요소 간 연결이 끊겼을 때의 장애 처리 등 별도의 운영 부담이 따라옵니다. 대다수 스타트업 프로젝트는 초대형 규모의 문턱에 이르는 일이 드물기 때문에, 하나의 PostgreSQL 시스템으로 모으면 유지보수 비용을 크게 줄이고 제품 문제에 집중할 수 있습니다.

사이트는 흔한 요구 사항을 PostgreSQL에서 쓸 수 있는 해법과 직접 대응시킵니다. 캐시 대신 `UNLOGGED` 테이블과 구체화된 뷰, 작업 큐에는 `SKIP LOCKED`, `pgmq`, `pgflow`, 전문 검색에는 `tsvector`, `pg_trgm`, ParadeDB, 문서에는 `JSONB`, AI 벡터 검색에는 `pgvector`, 시계열에는 TimescaleDB, 분석에는 `pg_analytics`와 DuckDB, 그래프에는 Apache AGE, 공간 데이터에는 PostGIS를 제시합니다. 그렇지만 저자는 이것이 극단적인 관점이 아니라고 강조합니다. PostgreSQL을 한계까지 밀어붙이고, 충족하지 못하는 점을 입증하고, 장기적인 운영 비용을 받아들인 뒤에만 전문 인프라를 추가하라는 것입니다.

## [RDEL #150: How is AI adoption affecting team motivation?](https://rdel.substack.com/p/rdel-150-how-is-ai-adoption-affecting)

대부분의 엔지니어링 리더는 AI 도입을 생산성으로 측정하지만, 속도와 품질, 인재 유지를 좌우하는 요소인 동기에 미치는 영향에는 관심을 덜 기울입니다. AI는 일을 더 빠르게 해 줄 뿐 아니라 프로그래밍이라는 직업의 본질도 바꿉니다. 중심이 직접 해결책을 설계하고 만드는 일에서 모델이 생성한 코드를 검토하고 고치는 일로 옮겨 가고 있습니다. 전 세계 엔지니어링 리더 600명을 조사한 LeadDev의 2026년 보고서에 따르면, 41%가 팀의 동기가 1년 전보다 낮다고 답했습니다(2025년의 44%보다는 소폭 감소). 가장 흔한 원인은 창의적인 일이 AI 코드를 검수하고 "돌보는" 일로 대체되었다는 점입니다. 압박은 고위직에서도 뚜렷합니다. 매주 한 번 이상 정신적으로 소진되었다고 느끼는 CTO의 비율이 불과 1년 만에 24%에서 54%로 급증했습니다.

글은 근본 원인이 AI 도구가 아니라 방향성의 공백에 있다고 봅니다. 개발자가 의미 있는 일을 잃었지만 새로운 가치는 아직 분명하지 않다는 것입니다. 저자는 세 가지 대처법을 제안합니다. 검토가 한 주를 가득 채우게 두지 말고 설계와 실험을 위한 시간을 적극적으로 확보할 것, 토큰 순위표나 해고 위협처럼 AI 도입을 두려움과 연결하지 말고 공동의 결과를 측정할 것, AI 결과물을 조율하고 평가하는 능력을 진정한 경력 개발 경로로 분명히 자리매김할 것입니다.

## [Software Design in the Agentic Age: Place Your Bets](https://verraes.net/2026/07/software-design-in-the-agentic-age/)

Thoughtworks와 Martin Fowler가 약 60명의 전문가와 함께 연 워크숍 *Future of Software Engineering*을 바탕으로, Mathias Verraes는 AI 에이전트로 개발하는 시대에 소프트웨어 설계가 맡을 새로운 역할을 정리합니다. 코드 품질 수준에서는 AI가 변경 비용을 줄여 주므로 깔끔한 구조가 더는 필요 없다는 의견도 있지만, 많은 엔지니어는 반대로 주장합니다. 대규모 언어 모델에도 여전히 명확함이 필요하고, 컨텍스트 제한 때문에 뒤엉킨 코드는 토큰을 더 소모하며, AI는 이미 있는 나쁜 습관을 쉽게 따라 하고, 가장 복잡한 장애는 여전히 사람이 디버깅해야 한다는 것입니다. 효과적인 방법은 코드 생성 과정과 나란히 정적 분석 도구로 품질 관리를 자동화하는 것입니다.

더 높은 설계 수준에서는 중심이 코드에서 비즈니스 도메인 모델, 보편 언어, 명세로 옮겨 가고 있으며, 실행 가능한 명세야말로 유일한 진실 공급원이라고 보는 흐름까지 있습니다. 그러나 Verraes는 기능, 보안, 성능을 검증하는 비용이 매우 크기 때문에 코드를 지우고 마음대로 다시 생성한다는 생각을 아직 믿지 않습니다. 완전히 자동화된 파이프라인조차 탄탄한 기술 기반과 테스트 문화를 요구합니다. 마지막으로 그는 AI의 비용이나 규제가 강화될 위험에 대비해 테스트 커버리지가 높고 경계가 분명하며 코드 품질이 좋은 시스템에 베팅합니다. 그래야 팀이 필요할 때 언제든 수작업 개발로 돌아갈 수 있습니다.

## [Cost Attribution in Discord’s API](https://discord.com/blog/cost-attribution-in-discords-api)

Discord의 API는 1,700개가 넘는 엔드포인트와 약 700개의 백그라운드 작업을 담은 통합 Python 코드베이스에서 실행되며, 수백 개의 Kubernetes deployment에 배포됩니다. GKE나 EKS의 상세 청구서로 deployment별 비용을 나눌 수는 있지만, 팀은 배포 아키텍처를 다시 잘게 나누지 않고도 각 기능이나 엔드포인트에 비용이 얼마나 드는지 정확히 알아야 했습니다. 자원 소비량의 차이가 크기 때문에 요청 수로 똑같이 나누는 방식은 정확하지 않습니다. 지연 시간으로 측정하는 방식도 하위 서비스를 기다리는 시간과, CPU를 많이 쓰는 작업 하나가 같은 프로세스의 다른 요청을 느리게 할 수 있는 gevent 동시성 모델 때문에 왜곡됩니다.

Discord는 Python 애플리케이션 안의 성능 샘플러를 확장해 이 문제를 해결했습니다. 모든 엔드포인트와 백그라운드 작업은 기능, 기능 그룹, 우선순위 정보와 함께 선언되고, 요청을 처리할 때 이 정보가 `ContextVar`에 저장됩니다. 샘플러는 CPU 시간 타이머(`ITIMER_VIRTUAL`)를 10Hz로 실행해 실제로 CPU에서 실행 중인 스택을 기록하고, `ContextVar`를 읽어 기능과 엔드포인트 레이블을 붙인 뒤 5초마다 Pyroscope로 보냅니다. 시스템은 매시간 Pyroscope를 조회해 각 deployment에서 기능별로 차지하는 CPU 비율을 계산하고, 데이터 웨어하우스에 있는 클라우드 청구서와 결합해 DataDog으로 보냅니다. 덕분에 각 팀은 새 기능을 확장할 때 드는 비용을 추정하고 더 일찍 최적화할 수 있습니다.

## [Obfuscated, self-evaluating bash script by CDN Akamai being supplied to consumers via retail stores](https://tris.sherliker.net/blog/obfuscated-self-evaluating-bash-script-by-cdn-akamai-being-supplied-to-consumers-via-retail-stores/)

글의 제목은 보안 사고처럼 들리지만, 실제로는 Akamai가 *Peace for All* 캠페인에서 디자인한 Uniqlo 티셔츠에 담긴 재미있는 "이스터 에그"입니다. 초창기 컴퓨터 케이스를 떠올리게 하는 베이지색 티셔츠의 앞면에는 꺾쇠괄호 안에 하트가 인쇄되어 있고, 뒷면에는 빽빽한 문자 덩어리가 있습니다. 이 문자는 shebang 줄 `#!/bin/bash`로 시작하고, `base64 --decode` 명령을 거쳐 `eval`에 곧바로 전달되는 Base64 문자열이 이어집니다. "악성 코드를 퍼뜨리는 방식과 똑같은" 코드가 매장에서 팔리는 것을 보고 호기심이 커진 저자 Tris Sherliker는 티셔츠를 사서 스크립트 전체를 해독하기로 했습니다.

가장 큰 난관은 Base64에 자체 오류 정정 기능이 없어 한 글자만 잘못 인식해도 실패한다는 점이었습니다. 같은 컬렉션의 다른 티셔츠는 코드가 잘려 실행할 수 없지만, 이 티셔츠의 문자열은 끝의 패딩 문자까지 온전했습니다. 저자는 세 가지 문자 인식 도구(Android의 서클 투 서치, Tesseract, Claude)를 함께 쓰고 차이를 하나하나 대조해 완벽하게 정확히 옮겨 적어야 했습니다. 해독 결과는 영어와 일본어로 주석이 달린 Bash 스크립트였으며, `tput`과 `bc`로 256색 사인파 효과를 만들어 터미널 창에 `♥PEACE♥FOR♥ALL♥` 문구를 계속 표시합니다. 저자는 티셔츠에 쓰인 Roboto Mono 글꼴에 관한 흥미로운 세부 사항과 Linux에 감사를 전하는 Akamai의 메시지도 소개합니다.

## [Why AI hasn’t replaced software engineers, and won’t](https://www.normaltech.ai/p/why-ai-hasnt-replaced-software-engineers)

이 글은 노동 시장 데이터와 소프트웨어 공학 연구를 바탕으로, AI가 소프트웨어 엔지니어의 대량 해고 물결을 일으킬 것이라는 시나리오를 반박합니다. AI를 내세운 많은 감원은 사실 재정적 압박을 가리기 위한 "AI 워싱"입니다. 미국 고용주의 59%는 주주를 만족시키려고 AI 요소를 강조한다고 인정했고, 뉴욕의 의무 해고 신고 자료에는 AI의 영향을 직접 받은 노동자가 약 0.2%로만 기록되었습니다. AI가 생성하는 코드의 양은 크게 늘었지만 소프트웨어 업계의 고용은 여전히 증가하고 있으며, AI가 없는 시나리오보다 해마다 약 3퍼센트포인트 느릴 뿐입니다.

핵심 이유는 "결정 – 실행 – 인도 샌드위치" 모델에 있습니다. 코드 작성이 가장 큰 병목이었던 적은 없습니다. AI 에이전트는 가운데의 실행 층을 크게 압축합니다(GitHub 개발자 100,000명을 대상으로 한 연구에서 코드 줄 수는 8배로 늘었지만 릴리스 수는 30%만 증가했습니다). 반면 요구 사항 정의, 검증, 인도에 대한 책임, 시스템에 대한 깊은 이해라는 양 끝은 여전히 사람의 몫입니다. 글은 감독이 부족한 "vibe coding"(SWE-chat 데이터에 따르면 보안 취약점이 9배)과, 엔지니어가 크레인 기사처럼 일하는 통제된 "에이전트 엔지니어링"을 분명히 구분합니다. 아울러 소프트웨어 제작 비용이 낮아지면 잘 적응하는 엔지니어에 대한 수요가 계속 늘어날 것으로 예측합니다.

## [On Data Quality](https://pivotal.substack.com/p/on-data-quality-1-basics)

데이터 품질 연재의 첫 글에서 Abraham Thomas는 데이터에 "타고난 품질"은 없으며, 품질은 사용 목적과 그것이 가져오는 가치에 연결될 때만 존재한다고 단언합니다. ISO 8000이나 ISO 25012 같은 표준은 지나치게 일반적이거나 맥락 없이 속성만 나열하는 경우가 많습니다. 대신 저자는 서로 의존하는 네 단계로 이루어진 "품질 사다리"를 제안합니다. 개별 레코드의 품질(정확성, 최신성, 일관성), 데이터셋의 품질(커버리지, 중복 제거, 대표성, 안정성), 목적 적합성(충분한 정보, 운영 준비 상태, 적시성), 그리고 실제 비즈니스 가치입니다.

이 사다리에서 아래 단계는 위 단계의 토대가 되고, 위 단계는 아래 단계에 의미의 방향을 제시합니다. 회사 안의 많은 논쟁은 사실 데이터 엔지니어와 리더가 서로 다른 단계를 보고 있는 데서 비롯됩니다. 예를 들어 감사에는 정확한 매출 수치라도 리더가 그달 안에 결정을 내리기에는 너무 늦거나, 너무 세세해서 다른 부서가 쓰지 못할 수 있습니다. 이런 접근은 흔한 두 가지 실수를 피하는 데 도움이 됩니다. 비즈니스 가치를 만들지 못한 채 측정하기 쉬운 기술 지표를 다듬는 데 빠지는 것과, 깨끗한 데이터 토대를 건너뛰고 결과 목표로 곧장 달려가는 것입니다. 유일한 지름길은 검증된 신뢰할 만한 데이터 출처에 의지하는 것이지만, 최종 가치는 여전히 그 데이터로 행동을 어떻게 조직하느냐에 달려 있습니다.

## [Five studies that are changing how I think about AI in software engineering](https://newsletter.getdx.com/p/five-studies-that-are-changing-how)

이 글은 하나의 공통된 결론을 가리키는 다섯 건의 독립적인 연구를 정리합니다. 우리는 코드를 이해하고 검증하고 안전하게 릴리스하는 체계를 세우는 속도보다 더 빠르게 코드를 만들어 내고 있다는 것입니다. 개발자 16,223명을 43주 동안 추적한 결과, GitHub Copilot을 가장 많이 쓴 주에는 코딩 시간당 완료한 PR이 약 40% 더 많았고, 큰 PR에서 가장 뚜렷했습니다. 그러나 100,000명이 넘는 GitHub 개발자를 대상으로 한 Demirer의 분석에 따르면, 코딩 단계의 급증(자율 에이전트 사용 시 commit 최대 +180%)은 릴리스 단계에 이르면 크게 줄어 +30%에 그쳤습니다. 이는 AI와 사람이 여전히 서로를 보완한다는 점을 보여 줍니다.

실제 경험과 관련해 Vella의 6개월 연구는 "생산성 – 경험 역설"을 발견했습니다. 엔지니어의 84%가 생산성이 높아졌다고 느꼈지만, 업무 경험이 나빠진 비율은 거의 두 배로 늘었으며(14%에서 27%로), 특히 집중도와 인지 부하에서 두드러졌습니다. Microsoft 엔지니어 860명을 대상으로 한 Choudhuri의 설문에서는 병목이 PR 리뷰, 디버깅, 문서로 몰리고 있는 것으로 나타났습니다. 이들은 AI가 검증을 도와주기를 바라면서도, 사람이 아키텍처와 핵심 결정을 쥐는 "제한된 위임"을 유지하고자 합니다. 마지막으로 Margaret-Anne Storey는 AI가 기술 부채는 줄이지만 "인지 부채"와 "의도 부채"는 늘린다고 경고합니다. 병목은 이미 하류로 옮겨 갔는데 도구와 지표, 팀 구성 방식은 아직 적응하지 못했으므로, 팀은 공동의 이해를 정식 산출물로 다루어야 합니다.

## [A software architecture reading list](https://www.bcs.org/articles-opinion-and-research/a-software-architecture-reading-list)

소프트웨어 아키텍트로 일한 25년과 학술 논문 113편을 인용한 학위 논문을 돌아보며, Andrew Leigh 박사는 네 가지 실용적인 교훈을 중심으로 읽을거리 목록을 추렸습니다. 첫째, 도구는 현실에 맞을 때만 받아들여집니다. UML에 관한 설문에서 개발자의 70%는 UML을 쓰지 않았고 나머지도 소통을 위해 몇 가지 다이어그램만 골라 썼는데, 이는 Simon Brown의 4단계 C4 모델이 더 적용하기 쉬운 이유를 설명해 줍니다. 둘째, 불안정한 인터페이스나 순환 의존성 같은 "아키텍처 스멜"은 실제로 존재하는 문제입니다. 대형 Java 프로젝트 10개를 연구한 결과 이런 문제가 결함 비율을 높이는 것으로 나타났고, 기술 부채는 업무 시간의 25% 가까이를 잡아먹을 수 있습니다. 따라서 책 *Sustainable Software Architecture*의 지침에 따라 적극적으로 리팩터링하고 관리해야 합니다.

셋째, 과장된 유행과 상관없이 모든 아키텍처에는 트레이드오프가 있습니다. 마이크로서비스에 관한 글 51편을 분석한 결과 34가지 이점과 함께 29가지 단점이 기록되었으며, Istio가 마이크로서비스에서 모놀리스로 돌아간 일이 이를 잘 보여 줍니다. 넷째, 소프트웨어 시스템 발전의 다섯 시기를 거치는 동안 아키텍처는 언제나 사람과 기술이 결합된 일이었으므로, 그 책임은 팀 전체가 나누어야 합니다. 글의 끝에서 저자는 AI를 위한 소프트웨어 아키텍처, 에너지 소비, 지속 가능한 기술, 아키텍처 전술의 체계화에 관한 2021년 이후의 연구 네 편을 추가로 추천합니다.

### Bonus

**이미지:**
![How Docker Works Under the Hood](https://substackcdn.com/image/fetch/$s_!7Ide!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fea8d5fa1-18fc-4c6f-9fea-f6bf68792757_2484x3034.png)
![git merge vs git rebase](https://substackcdn.com/image/fetch/$s_!M8Hg!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9e009a74-0c8d-4a53-8ae8-0ac4bd22cf48_1280x1547.png)
![Pagination Strategies for Large Systems](https://substackcdn.com/image/fetch/$s_!7icl!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60813ae1-b030-4f14-8a11-523848707008_2484x3002.png)

---

-- *2026년 12월 9일에 Antigravity (Gemini 4 Neon)로 작성* --
