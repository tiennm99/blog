---
title: "Newsletter #2"
date: 2025-02-16
tags: ["AI-Assisted", "Newsletter", "Databases", "Redis", "Rate Limiting", "Cloudflare", "LLMs"]
categories: [ "Newsletter" ]
---

*안녕하세요, 여러분. 다시 찾아온 제 Newsletter #2예요. 이번 주말에는 쑤옌목(Xuyên Mộc)에 놀러 갔다가 오늘 막 돌아와서 이제야 글을 올려요.*

*길게 말할 것 없이 바로 MiTi의 Newsletter #2를 시작할게요.*

## [Some things to expect in 2025](https://lwn.net/Articles/1003780/)

연초마다 그렇듯 LWN.net의 Jonathan Corbet은 2025년 Linux와 자유 소프트웨어 커뮤니티에 어떤 일이 일어날지 전망합니다. 사용자 공간에서 CPU 스케줄러를 BPF 프로그램으로 로드하는 기능인 Sched-ext가 더 많은 배포판에 들어가면, 새로운 스케줄링 아이디어를 실제 시스템에서 빠르게 시험하는 사례가 늘어날 것입니다. Linux 커널에도 Rust 코드가 점점 더 많이 들어갑니다. 이번에는 사용자가 알아차리지 못해도 실제로 실행하는 부분에 들어갑니다. 저자는 XZ처럼 백도어를 심는 사건이 또 드러날 것이라고 봅니다. 유지보수자가 한 명뿐인 프로젝트는 보안과 번아웃 양쪽에서 위험하다는 인식이 커질 것으로 내다봅니다.

대형 프로젝트가 기여자도 이해하지 못하는 AI 생성 코드를 대량으로 병합한 사실을 뒤늦게 발견해 이를 되돌리는 일이 생길 수 있습니다. 이와 함께 진정한 자유 소프트웨어인 생성형 AI를 만들려는 노력도 이어질 것입니다. 자유 소프트웨어 재단들은 계속 어려움을 겪겠지만, 유지보수자 지원에 특화된 재단이 생길 수도 있습니다. 클라우드에 의존하는 많은 기기는 제조사가 파산하면 "벽돌"이 되어 Home Assistant 같은 자유 소프트웨어에 기회가 생깁니다. OpenWrt One 같은 개방형 하드웨어는 더 널리 쓰이고, 휴대전화용 대체 배포판도 다시 관심을 받을 것입니다. 마지막으로 저자는 세계적인 긴장이 커뮤니티에 미칠 영향을 우려하며, 모두를 위한 시스템을 만들고 누구의 기여든 환영하는 정신을 지키자고 당부합니다.

## [Why you should use compact table columns](https://vladmihalcea.com/compact-table-columns/)

Vlad Mihalcea는 데이터베이스 스키마를 설계할 때 크기가 작은 열 타입을 골라야 하는 이유를 설명합니다. 관계형 데이터베이스 관리 시스템은 디스크에서 읽은 데이터 페이지를 Buffer Pool(PostgreSQL의 shared buffers 등)에 보관합니다. RAM은 SSD보다 훨씬 빠릅니다. 열이 작을수록 한 페이지에 레코드와 인덱스 항목이 더 많이 들어가므로, 쿼리를 메모리에서 처리할 가능성도 커집니다. StackOverflow가 그 사례입니다. 2.8TB 데이터베이스에 RAM 1.5TB를 할당하고 공간을 절약하는 스키마를 사용해 단일 활성 SQL Server 노드로 초당 약 11,000건의 쿼리를 처리합니다. 기본 키와 외래 키에 16바이트 UUID를 쓰지 않고, 기본 키 대부분은 bigint보다 작은 int(4바이트)나 tinyint(1바이트)를 사용합니다. enum은 1바이트만 차지하고 VARCHAR 열에는 길이 제한을 둡니다.

저자는 실제 측정값을 제시합니다. MySQL에서 레코드 500만 개가 있는 customer 테이블의 인덱스가 있는 외래 키 하나를 smallint에서 tinyint로 바꾸면 약 71.59MB를 절약할 수 있습니다. 레코드가 1억 개이고 이런 열이 10개라면 차이는 약 14.3GB에 달합니다. PostgreSQL에는 tinyint가 없고 데이터의 메모리 정렬(data alignment)도 적용하므로, 불필요한 패딩을 피하려면 "Column Tetris" 방식으로 열 순서를 배치해야 합니다. 이렇게 배치한 상태에서 int 대신 smallint를 쓰면 customer 테이블이 38MB 작아집니다. 필요한 크기에 맞는 데이터 타입을 고르는 성능 최적화 전략은 StackOverflow가 15년 넘게 효과를 입증해 왔습니다.

## [Rate limiting with Redis: An essential guide](https://foojay.io/today/rate-limiting-with-redis-an-essential-guide/)

Raphael De Lio는 "429 Too Many Requests" 오류나 유료 요금제의 요청 한도처럼 요청 속도 제한(rate limiting)을 접하는 익숙한 사례로 글을 시작합니다. 이 기능은 남용을 막고, 공정한 접근을 보장하고, 부하를 조절하고, 비용을 줄이고, 서비스 중단을 예방합니다. Figma는 Redis 기반 제한기로 초대 메일을 대량 발송하는 공격을 막은 적이 있습니다. Stripe는 잘못된 설정이나 악의적인 사용자가 리소스를 독점하는 일을 막기 위해 이 기능이 필요합니다. Redis는 속도, 신뢰성, 원자적 연산, 영속성, Lua 스크립팅 덕분에 널리 쓰입니다. GitHub도 클라이언트 측 샤딩을 적용한 Redis 기반 솔루션으로 전환했습니다.

글은 널리 쓰이는 알고리즘 다섯 가지를 비교합니다. Leaky Bucket은 일정한 속도로 요청을 처리하므로 꾸준한 트래픽에 적합하지만 급증에는 취약합니다. Token Bucket은 토큰이 남아 있으면 짧은 트래픽 급증을 허용합니다. Fixed Window Counter는 단순하지만 두 시간 창의 경계에 요청을 몰면 제한을 피하기 쉽습니다. Sliding Window Log는 가장 정확하지만 규모가 커지면 메모리와 CPU를 많이 씁니다. Sliding Window Counter는 정확성과 효율성 사이에서 균형을 잡습니다. 적합한 알고리즘을 선택하려면 트래픽 특성, 필요한 정확도, 리소스 한도, 사용자 경험을 고려해야 합니다. 저자는 요청 속도 제한이 단순히 임계값을 정하는 일이 아니라 효율적이고 공정하며 사용하기 쉬운 시스템을 설계하는 일이라고 봅니다. 각 알고리즘을 Java와 Redis로 구현하는 글은 매주 공개될 예정입니다.

## [Why does Cloudflare Pages have such a generous Free tier?](https://mattsayar.com/why-does-cloudflare-pages-have-such-a-generous-free-tier/)

Cloudflare Pages에서 개인 사이트를 운영하는 Matt Sayar는 요즘 왜 품질 좋은 무료 호스팅 서비스가 이렇게 많은지 궁금해합니다. 가장 우려되는 한도는 대역폭입니다. 글 하나가 갑자기 널리 퍼지면 큰 요금이 나오거나 사이트가 다운될 수 있기 때문입니다. 비교해 보면 GitHub Pages는 월 100GB의 소프트 한도를 두고, Netlify와 AWS S3는 약 100GB를 제공하며, GitLab Pages는 분당 요청 수를 제한합니다. Cloudflare Pages는 대역폭에 제한을 두지 않습니다.

저자는 현실적인 이유 세 가지를 제시합니다. 첫째, 정적 사이트는 가볍습니다. 저자의 사이트는 약 2.2MB밖에 되지 않아 넓은 네트워크, 캐시, 여러 최적화 기법을 갖춘 Cloudflare가 콘텐츠를 제공하는 데 드는 비용은 거의 무시할 수준입니다. 둘째, 빠르고 안전한 인터넷은 Cloudflare에 이익이 됩니다. 인터넷 사용자가 늘면 온라인 서비스를 제공하는 기업도 많아지고, Cloudflare가 판매하는 보안 제품의 수요도 늘어납니다. 1.1.1.1 DNS 서비스나 무료 DDoS 방어 기능도 같은 취지입니다. 셋째, 부분 유료화(freemium) 모델입니다. 무료로 써 본 사용자가 좋은 인상을 받으면, 나중에 회사에서 필요할 때 유료 제품을 소개하거나 도입을 제안할 수 있습니다. 저자는 처음에 대역폭에 관한 공식 발표를 찾지 못했지만, 이후 Hacker News 커뮤니티가 무료 요금제 유지 약속을 다룬 Cloudflare 글을 알려 주었습니다. 저자는 정책 변경에 대비해 사이트의 일부를 여전히 GitHub에 두고 있습니다.

## [How I program with LLMs](https://crawshaw.io/blog/programming-with-llms)

David Crawshaw는 프로그래밍에 대규모 언어 모델(LLM)을 적극적으로 활용한 1년을 돌아보고, 생산성이 뚜렷하게 높아졌다고 결론짓습니다. LLM은 코드 자동 완성, 검색 엔진 대용, 채팅 인터페이스를 통한 프로그래밍이라는 세 가지 방식으로 사용합니다. 채팅이 가장 어렵지만 가장 가치 있습니다. 무엇을 만들어야 할지는 알지만 새 파일을 만들고 라이브러리를 찾아볼 기운이 없을 때 채팅이 유용합니다. LLM이 내놓는 첫 초안에는 좋은 아이디어와 필요한 의존 라이브러리, 몇 가지 오류가 들어 있습니다. 오류를 고치는 편이 처음부터 시작하는 것보다 쉽습니다. 시험 문제를 내듯이 구체적인 목표와 충분한 맥락을 주고, 검증하기 쉬운 작업을 맡기라고 권합니다. 코드를 꼼꼼히 읽기 전에 항상 컴파일하고 테스트를 실행합니다.

예시는 Go로 사분위수를 추정하는 reservoir 샘플러를 작성하는 작업입니다. LLM이 만든 패키지는 구조와 인터페이스가 좋았습니다. 초기 코드는 사용하지 않는 변수 하나 때문에 컴파일되지 않았고, 테스트의 기댓값은 LLM이 지어낸 것이었습니다. 요청하자 결과를 비교할 참조 구현과 매개변수 타입이 잘못된 퍼즈 테스트를 추가했습니다. 오류 메시지를 붙여 넣는 것만으로도 LLM이 직접 고쳤습니다. 저자에 따르면 도구가 보고한 오류의 80% 이상을 LLM이 스스로 처리합니다. 저자는 LLM이 익숙한 선택의 기준을 바꾼다고 봅니다. 패키지를 더 작게 나누고, 테스트를 더 충실히 작성하며, DRY 원칙도 유연하게 적용할 수 있습니다. 예를 들어 규모가 큰 공식 라이브러리를 쓰는 대신 필요한 API만 감싸는 200줄짜리 래퍼를 직접 만들 수 있습니다. 저자는 이 경험에서 얻은 방식을 sketch.dev에서 자동화하고 있습니다.

## Bonus

이번 주에는 여러 곳에서 가져온 Bonus가 꽤 많습니다.

### Bonus #1: 제가 찾은 전자책 몇 권

- [Designing Distributed Systems](https://info.microsoft.com/rs/157-GQE-382/images/EN-CNTNT-eBook-DesigningDistributedSystems.pdf)
- [Quastor Summaries](https://drive.google.com/file/d/1U7EchvgzCjTtF5JzGVVCFgjXC-qw7lIG/view)

### Bonus #2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Cookies Vs Sessions Vs JWT Vs PASETO](https://substack-post-media.s3.amazonaws.com/public/images/11b53f30-8dba-4520-9b1a-425b54b9b84a_1280x1585.gif)
![Algorithms you should know before taking System Design Interviews](https://substack-post-media.s3.amazonaws.com/public/images/fdbcc119-8f5d-4d27-9a4b-2c8bde82b537_4026x8030.jpeg)
![Top 6 Load Balancing Algorithms](https://substack-post-media.s3.amazonaws.com/public/images/12dffcce-f231-48cc-915f-d53c0f8bce0c_3735x3573.jpeg)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다.*
