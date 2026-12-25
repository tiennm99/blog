---
title: "Newsletter #157"
date: 2026-12-25
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "SaaS", "Testing", "Security", "SRE"]
categories: ["Newsletter"]
---

*Newsletter #157을 즐겨 주세요.*

## [AI handles incidents, engineers lose touch with their systems](https://www.sylvainkalache.com/blog/ai-handles-incidents-engineers-lose-touch-with-their-systems)

Rootly의 AI Labs 리드이자 전 LinkedIn SRE 엔지니어인 Sylvain Kalache는 AI 장애 대응 도구가 보편화되면서 나타나는 우려스러운 역설을 경고합니다. 이러한 도구는 알림을 점검하고 가설을 세우며 모니터링 데이터를 조회하고 최근 배포 내역을 대조해 오류를 스스로 복구할 수 있습니다. 하지만 일상적인 장애를 모두 AI에 맡기면 엔지니어는 시스템이 어떻게 동작하고 고장 나는지에 대한 직관을 기를 기회를 잃게 됩니다. Lisanne Bainbridge의 1983년 논문 *The Ironies of Automation*을 바탕으로 저자는 일반 장애의 평균 복구 시간은 줄어들지만, AI가 해결하지 못하는 복잡한 장애의 처리 시간은 사람이 시스템과 멀어지면서 급증할 것이라고 전망합니다.

이러한 이해의 공백을 메우기 위해 저자는 항공 업계의 사례에서 교훈을 얻습니다. 자동 조종 장치가 비행의 대부분을 처리하더라도 조종사는 여전히 6개월마다 시뮬레이터에서 정기 훈련을 받습니다. 소프트웨어 업계 역시 온콜 대비 절차에 장애 시뮬레이션을 도입해야 하며, Rootly Academy가 Uptime Labs와 협력한 프로그램에서는 엔지니어가 모의 장애의 지휘관을 맡아 Slack에서 LLM이 연기하는 이해관계자들과 협업합니다. 저자는 AI의 진단 설명을 듣는 것만으로는 부족하며, 중대 장애 대응 역량을 유지하려면 압박 속에서 직접 실습해야 한다고 강조합니다.

## [The bitter lesson for agent memory](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory)

Hatchery의 Arjun Kumar는 Richard Sutton의 *The Bitter Lesson*을 AI 에이전트 메모리 문제에 적용합니다. Mem0, Supermemory, Mastra처럼 정보를 사전에 추출하거나 압축하는 복잡한 전용 메모리 시스템을 구축하는 대신, 저자는 SQLite에 불변 이벤트 로그를 그대로 보관하고 질의 시점에 에이전트가 SQL과 FTS5로 직접 검색하는 단순한 아키텍처를 실험했습니다. DolphinBench, LongMemEval V1, LongMemEval V2, BEAM, Continual Learning Bench 등 5개 주요 벤치마크에서 원본 로그 조회 방식은 훨씬 낮은 비용으로 최고 수준에 도달하거나 이를 넘어섰으며, DolphinBench에서는 4.73달러로 85.7%를 기록해 96.21달러에 70.7%를 기록한 Mem0를 앞섰습니다.

연구는 또한 원본 로그 검색 성능이 모델 지능에 비례해 향상되며, 특히 이력이 1,000만 토큰까지 커질수록 그 격차가 뚜렷해진다는 점을 보여줍니다. 주목할 점은 유휴 시간의 성찰 및 위키 통합이 중소형 모델에는 뚜렷한 효과를 주지만, Opus 5.5나 GPT-6.1 Terra 같은 최상위 모델에는 원본 로그에서 직접 맥락을 재구성하는 편이 더 정확해 개선 효과가 거의 없다는 것입니다. 정보 이론과 능동 추론 관점에서 저자는 자주 쓰는 데이터를 위한 L0 핫 캐시, 빠른 탐색 단서를 제공하는 L1 인덱스, 완전한 진실의 원천인 불변 L2 이벤트 로그의 3계층 메모리 구조를 제안합니다.

## [Has evaluating engineering performance changed in 2026?](https://lethain.com/eval-eng-perf-2026/)

Will Larson은 2026년 소프트웨어 엔지니어 성과 평가 방식에 관한 Imprint 기술 리더십 팀의 논의 내용을 공유하면서, AI가 기존 업무를 많이 대신하는 상황에서 주니어 엔지니어가 독립적인 기술 판단력을 어떻게 기를 수 있는지 답합니다. AI 덕분에 실행 속도가 급증하고 성과 평가 자체도 AI가 작성한 공허한 문구로 흐르기 쉬워지면서 뛰어난 엔지니어에 대한 기대치가 모호해졌습니다. 그의 팀은 정렬, 판단력, 그리고 규모 확장이라는 세 가지 핵심 축으로 평가 기준을 정리했습니다.

정렬 측면에서는 방향이 어긋난 빠른 실행이 팀 전체에 해를 끼치므로, 주니어 엔지니어는 수동적으로 묻기보다 우선순위 목록을 직접 제안하고 피드백을 구하는 연습을 해야 합니다. 판단력을 기르기 위해 저자는 솔직한 피드백을 받기 위한 초안 RFC 문서 작성, 현실의 엣지 케이스를 익히기 위한 특정 영역의 장기간 심화 탐구, 운영의 어려움을 통해 배우는 장기 개인 프로젝트 유지 등 세 가지를 권합니다. 마지막으로 규모 확장은 더 오래 일하는 것이 아니라 자동화 메커니즘 구축이나 레버리지가 큰 문제 선택을 뜻하지만, 주니어는 앞선 두 축을 다지기 전에 이 단계로 건너뛰어서는 안 됩니다.

## [LLMs Won’t Kill SaaS. Or Developers](https://blog.luap.info/llms-wont-kill-saas-or-developers.html)

한 SaaS 스타트업의 CTO인 Paul은 LLM이 SaaS 소프트웨어와 개발자를 없앨 것이라는 통념에 반박합니다. 그의 관점에서 LLM은 사람이 소프트웨어를 사용하는 방식만 바꿀 뿐, 기업이 비용을 지불하는 이유는 바꾸지 않습니다. 코드 작성은 본래 핵심 가치가 아니었으며, 개발자의 가치는 아키텍처 판단과 맥락 이해, 책임에 있고 SaaS의 가치는 권한, 보안, 비즈니스 규칙, 감사 로그 같은 일관된 구조에 있습니다. 최근의 감원은 팬데믹 시기 과잉 채용에 대한 조정일 뿐이며, 미국 소프트웨어 채용 증가분의 71%는 여전히 시니어 엔지니어 직군이 차지합니다.

SaaS 측면에서 대화형 인터페이스가 기존 화면을 대체할 수는 있어도 백엔드 처리 계층은 대체하지 못합니다. 기업은 요청마다 LLM이 새로운 업무 절차를 임의로 만들어 내는 것을 원하지 않기 때문입니다. 대신 MCP Apps나 ChatGPT 내 Salesforce 앱처럼 공급업체가 소유한 비즈니스 위젯이 대화창 안에 표시되는 형태가 미래가 될 것입니다. 사용자당 과금 모델도 기업이 각 사용자의 신원과 권한에 비용을 내기 때문에 유지됩니다. 저자는 Duolingo의 사용자 성장을 근거로 들며 자신이 틀렸음을 입증할 네 가지 구체적 조건을 제시하지만, 아직 그런 징후는 나타나지 않았다고 말합니다.

## [Testing for coding agents](https://addyo.substack.com/p/testing-for-coding-agents)

Addy Osmani는 AI 코딩 에이전트의 역량을 높이는 가장 효과적인 방법은 결과물을 스스로 검증할 수단을 제공하는 것이라고 강조합니다. 자동 검증 루프가 있으면 에이전트가 실패 메시지를 통해 오류를 스스로 찾고 사람이 개입하기 전에 수정할 수 있어, 개발자는 변경 사항을 일일이 검토하는 대신 여러 에이전트를 동시에 운영할 수 있습니다. 에이전트를 위한 좋은 검증은 단일 명령으로 실행되고 통과 여부를 명확히 알리며 유용한 오류 메시지를 제공하고, 불안정하지 않은 결정론적 동작과 반복 실행 가능한 빠른 속도를 갖춰야 하며 타입 검사기, 정적 분석, 빌드부터 시작해야 합니다.

글은 각 테스트 계층의 상호 보완적 역할을 분석합니다. 단위 테스트는 빠르지만 구체적인 입출력을 주지 않으면 에이전트가 코드와 테스트를 같은 방향으로 잘못 작성하기 쉽습니다. 통합 테스트는 상호작용 오류를 잡기 위해 모킹 대신 컨테이너의 실제 PostgreSQL 같은 서비스를 쓰는 것이 좋습니다. E2E 테스트는 에이전트가 속이기 가장 어려운 계약이지만, 불안정성을 막으려면 시드 데이터, 안정적인 선택자, 격리된 환경에 투자해야 합니다. 더 복잡한 문제를 위해 저자는 속성 기반 테스트와 동시성 시스템을 위한 TLA+ 형식 명세를 소개하며, Claude Code로 E2E 테스트 스위트를 구축하고 테스트 파일을 보호하는 자동 훅을 결합하는 절차도 안내합니다.

## [How to influence your coworker’s agents](https://sitong.dev/writing/how-to-influence-your-coworkers-agents)

저자 Sitong은 엔지니어링 팀이 겪는 현실적인 문제를 제기합니다. 자신의 AI 에이전트는 프롬프트나 수동 리뷰로 쉽게 바로잡을 수 있지만, 팀원 모두의 에이전트가 매일 같은 코드 저장소에 기여하는 상황에서 동료의 AI 에이전트를 어떻게 올바른 방향으로 이끌 수 있을까요? 저자에 따르면 `AGENTS.md` 파일의 규칙은 비효율적인 마이크로매니지먼트나 컨텍스트만 비대해지다 효력을 잃는 양극단에 빠지기 쉽습니다. 프롬프트로 강제하는 대신 확장 가능한 해법은 올바른 선택을 에이전트에게 가장 쉬운 선택으로 만드는 것입니다.

Lauren Tan의 발표에서 영감을 받은 저자는 코드베이스의 아키텍처 패턴과 CI의 정적 분석을 결합합니다. AI 에이전트는 작업을 빨리 끝내기 위해 주변의 기존 패턴을 복사하는 경향이 있으므로, 코드베이스에 좋은 예시를 풍부하게 두고 나쁜 예시는 완전히 없애야 합니다. 동시에 맞춤형 정적 분석 규칙은 빠르고 결정론적으로 실행되며 위반 시 권장 대안을 명확히 안내합니다. 저자는 매달 3,000건씩 늘어나던 TypeScript 테스트의 타입 단언 24,000건을 정리한 프로젝트 사례를 들며, 정교한 타입의 목 라이브러리를 만들고 기준선 파일로 기존 위반을 동결한 뒤 정적 규칙으로 에이전트를 새 라이브러리로 유도해 일주일 만에 기존 부채를 모두 청산했다고 설명합니다.

## [FreshBooks Incident](https://status.freshbooks.com/incidents/dt5v35rvyq3f)

FreshBooks 상태 페이지는 소규모 사업자들의 연말 성수기인 2026년 12월 중순에 수일간 이어진 심각한 서비스 중단 사태의 전말을 기록하고 있습니다. 처음에는 긴급 점검으로 공지되었으나 FreshBooks 플랫폼, 자동 비용 가져오기, FreshBooks Payments, Android 및 iOS 앱, 무료 인보이스 생성기, 급여, 결제 및 업그레이드, 고객 지원 등 핵심 서비스가 일제히 중단되었습니다. 갑작스러운 접속 불가로 많은 사업자가 중요한 시기에 인보이스를 발행하거나 대금을 수금하고 현금 흐름을 파악할 수 없었습니다.

초기 조사 공지 이후 FreshBooks는 2026년 12월 17일에 자사 시스템을 노린 보안 위협을 탐지했다고 밝혔습니다. 회사는 안전 예방 조치로 전체 시스템을 선제 격리하기로 결정했고, 엔지니어링 팀이 복구 단계를 하나씩 검증하며 24시간 작업하는 동안 12월 18일과 19일 내내 서비스가 완전히 중단되었습니다. 주말이 되어 FreshBooks는 핵심 서비스를 정상 복구하고 고객용 FAQ 페이지를 제공했으며, 공지 시점까지 확인한 결과 사용자 계정 데이터가 영향을 받았다는 징후는 없지만 조사는 계속 진행 중이라고 밝혔습니다.

## [Google's Workspace MCP now lets AI agents kick people out of Chat spaces](https://maccus.fr/en/workspace-mcp-chat-tasks/)

Marc Winer는 Google이 2026년 12월 18일 Workspace MCP 서버를 업데이트해 Claude Desktop이나 Google Antigravity 같은 서드파티 AI 에이전트가 사용자를 대신해 Google Chat과 Google Tasks에서 다양한 쓰기 작업을 수행할 수 있게 되었다고 전합니다. Google Chat의 새 도구 5종은 대화 생성, 멤버 추가 및 제거, 역할 변경, 이모지 반응 추가를 지원하며, Google Tasks의 새 도구 3종은 목록 생성과 이름 변경, 작업 이동을 지원합니다. 모든 새 작업은 읽기·쓰기 구분 라벨과 함께 Workspace CLI에도 반영되었습니다. 이 MCP 서버는 표준 등급에서 하루 5,000건까지 무료로 제공되며, 확장 등급은 2027년 4월부터 과금이 시작됩니다.

이제 에이전트가 사내 채팅 공간의 멤버 구성을 바꿀 수 있게 되면서, Google은 사용자가 승인 이력을 확인하고 90일 후 자동 만료되는 ‘항상 허용’ 권한을 조기에 철회할 수 있는 관리 페이지 2곳을 Workspace Studio에 추가했습니다. 기본적으로 Chat 쓰기 명령은 대화형 승인 창이 뜨는 `/mcp/v1` 엔드포인트에서만 실행되며, 관리자는 권한 저장을 꺼 매 호출마다 확인을 강제할 수 있습니다. 글은 Google 계정에서 앱 연결을 끊어도 Studio에 저장된 권한이 삭제되지 않고, 반대로 Studio에서 권한을 지워도 OAuth 2.0 토큰이 철회되지 않으며, 승인 창은 에이전트를 실행하는 앱이 신뢰할 수 있을 때만 안전하다는 보안 유의점도 짚습니다.

## [Meta launches Muse Network, letting users' personal AI agents work together](https://www.engadget.com/2353546/meta-launches-muse-network-letting-users-personal-ai-agents-work-together/)

Engadget은 Meta가 서로 신뢰하는 사용자들의 개인 AI 에이전트 Muse가 주인을 대신해 직접 소통하고 업무를 조율할 수 있는 새 기능 Muse Network를 출시했다고 보도했습니다. 사람들이 일정을 맞추기 위해 직접 메시지를 주고받는 대신, Muse 에이전트가 가족, 친구 모임, 업무 팀을 대신해 일정 비교, 자녀 픽업 계획 변경, 여행 일정 조정 같은 행정 작업을 처리합니다. 권한을 부여받으면 지인이 공유한 데이터 공간에 접근해 필요한 추가 정보를 교환할 수도 있습니다.

이번 출시는 Muse를 스마트 글래스에 탑재하고 사용자 관심사를 광고 개인화에 활용하는 등 연말에 잇따라 발표된 Muse 생태계 업데이트의 연장선에 있습니다. 그러나 두 AI 에이전트가 자율적으로 데이터를 주고받게 되면서 개인정보 보호와 정보 보안에 대한 새로운 우려가 즉시 제기되었습니다. 앞서 10월에는 연구자들이 사용자 사생활 정보를 노출하는 취약점을 발견해 Meta가 Muse 채팅 공유 기능을 일시 중단한 바 있습니다. Meta는 시스템 내부의 제어 및 보호 장치를 설명하는 기술 글을 공개했다고 밝혔으며, Muse Network는 현재 Muse 앱에서 사용할 수 있고 구체적 일정은 미정이지만 WhatsApp에도 곧 확대될 예정입니다.

## [Security Saves SaaS?](https://tomtunguz.com/security-saves-saas)

Tomasz Tunguz는 AI 시대 보안 비용이 미치는 경제적 파장을 분석하며, 새로운 취약점을 찾을 만큼 강력한 모델을 출시하는 AI 연구소는 방어용 사이버 보안 모델을 무이윤 컴퓨팅 원가로 제공해야 한다는 Satya Nadella의 제안으로 논의를 시작합니다. AI 보안 비용은 이미 급등하고 있습니다. Goldman Sachs가 조사한 한 대형 금융기관은 1년 만에 AI 보안 예산을 10배 늘렸고, 주로 토큰 비용 때문에 전체 AI 지출의 50%를 보안이 차지합니다. 2026년 공개 시장에서 보안 기업 가치는 4,670억 달러 증가한 반면 애플리케이션 소프트웨어는 3,920억 달러 하락했습니다. 미국 사이버 보험 청구도 급증했으며, AI 연루 정황이 포착된 Principal Financial Group 공격으로 8,400만 고객을 지원하는 시스템이 12일간 중단되었습니다.

저자에 따르면 이러한 방어 비용 압박이 오히려 2027년에 패키지형 SaaS를 구할 수 있습니다. 저렴한 컴퓨팅 비용은 단기적으로 Microsoft와 보안 스타트업에 유리하지만, 더 큰 과제는 소프트웨어 구매 기업 쪽에 있습니다. 수많은 맞춤형 사내 앱을 자체 보호하는 비용은 대부분 중소·중견기업에 지나치게 비쌉니다. 사내 소프트웨어용 전담 보안 팀을 유지할 예산을 갖춘 곳은 초대형 기업뿐이며, 나머지 대다수 기업은 공급업체가 단일 코드베이스를 보호하고 수만 고객에게 비용을 분산하는 패키지형 AI SaaS로 돌아올 것이라고 전망합니다.

### Bonus

**이미지:**
![Top AI Lab Model Families](https://substackcdn.com/image/fetch/$s_!9V7f!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F23d067f7-c459-4425-9604-94c19b699991_1198x1536.jpeg)
![How Do Companies Ship Agents to Production?](https://substackcdn.com/image/fetch/$s_!TPIm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa212f67b-6f4c-48de-b63f-5b43a751df94_1270x1536.jpeg)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
