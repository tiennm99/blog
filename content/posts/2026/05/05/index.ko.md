---
title: "Newsletter #102"
date: 2026-05-05
tags: ["AI-Assisted", "AI Agents", "GitHub Actions", "Software Engineering", "Database", "System Design", "Productivity"]
categories: ["Newsletter"]
---

*Newsletter #102를 즐겨 주세요.*

## [A GitHub agentic workflow](https://blog.frankel.ch/agentic-github-workflows/)

Nicolas Fränkel은 AI 에이전트가 내부에서 실행되는 GitHub 에이전틱 워크플로를 실제로 써 본 경험을 공유합니다. 저자는 여러 버전이 있는 오래된 제품과, 업그레이드할 때 생길 문제를 고객이 미리 확인할 수 있는 분석 도구를 관리합니다. 이 도구의 설정 파일은 동료가 릴리스 노트를 보고 수작업으로 정리해 왔습니다. 지원 중단 정보의 일부는 `@Deprecated` 같은 애너테이션으로 소스 코드에 남지만, 플러그인의 지원 중단은 릴리스 노트에만 적혀 있습니다. 정해진 형식이 없는 텍스트라 전통적인 결정론적 자동화로는 처리하기 어렵습니다. 에이전트의 강점이 드러나는 지점입니다.

과정은 네 단계입니다. `gh aw init`이나 GitHub 화면에서 초기화한 뒤, Markdown으로 워크플로를 작성합니다. 저자는 Copilot CLI의 도움을 받았습니다. 이어 `gh aw compile`로 YAML로 ‘컴파일’하고, ‘Copilot requests’ 권한이 있는 세분화된 토큰 `GITHUB_COPILOT_TOKEN`을 써서 일반 워크플로처럼 실행합니다. 저자는 컴파일을 깜빡하고 Markdown 파일만 푸시하기도 했습니다. 자동 컴파일 워크플로를 만들려다 권한 문제에 막혔고, 보안상 위험한 발상이라는 점도 깨달았습니다. 결국 워크플로에서는 검증용으로 다시 컴파일해 기존 YAML 파일과 다르면 오류를 내도록 하고, Windows와 Ubuntu의 줄바꿈 차이는 `.gitattributes`로 처리했습니다. 저자의 환경에서는 에이전틱 워크플로에서 GitHub Marketplace의 액션도 사용할 수 없었습니다. 기존의 결정론적 워크플로를 대체하는 기능은 아니지만, 정규식으로 처리하기 어려운 릴리스 노트 분석처럼 새로운 용도를 열어 줍니다.

## [The 20 Software Engineering Laws](https://newsletter.techworld-with-milan.com/p/the-20-software-engineering-laws)

Milan Milanović 박사는 자신이 자주 인용하는 소프트웨어 엔지니어링 법칙 20가지를 모았습니다. 프로젝트가 실패하고, 시스템이 노후화하고, 팀의 속도가 떨어지는 이유를 이해하는 데 도움이 됩니다. 수십 년이 지난 원칙도 여전히 쓸 만한 이유는 특정 기술보다 시간에 쫓기며 함께 제품을 만드는 사람을 다루기 때문입니다. 반드시 따라야 할 규칙이 아니라 일어나는 일을 설명하는 법칙이며, 결정은 맡은 엔지니어가 내려야 합니다.

법칙은 여러 주제로 나뉩니다. 시스템 구축에는 Gall의 법칙, KISS, Conway의 법칙, Hyrum의 법칙, CAP 정리, Zawinski의 법칙이 있습니다. 팀 역학에는 Brooks의 법칙, Ringelmann 효과, Price의 법칙이, 계획과 추정에는 Dunning-Kruger 효과, Hofstadter의 법칙, Parkinson의 법칙이 있습니다. 측정에는 Goodhart의 법칙과 Gilb의 법칙을, 성능과 신뢰성에는 Knuth의 최적화 원칙, Amdahl의 법칙, Murphy의 법칙을, 설계 철학에는 Postel의 법칙, Sturgeon의 법칙, Cunningham의 법칙을 묶었습니다. Burbn을 사진 공유 기능만 남기고 덜어 내 성공한 Instagram과, 기능을 너무 많이 담아 15개월 만에 사라진 Google Wave가 예로 나옵니다. 2024년 CrowdStrike 장애로 Windows 기기 850만 대가 영향을 받은 일은 Murphy의 법칙의 예입니다. 문제가 생기기 전에 법칙을 알아 두면 값비싼 실수를 줄일 수 있습니다. 법칙끼리 충돌할 때도 있으므로 상황에 맞는 법칙을 판단하고, 직접 관찰한 패턴도 정리해 두는 편이 좋습니다.

## [Databases Were Not Designed For This](https://arpitbhayani.me/blogs/defensive-databases/)

Arpit Bhayani는 데이터베이스 설계가 ‘암묵적인 계약’에 기대고 있다고 지적합니다. 호출자는 사람이 작성한 애플리케이션이고, 동작은 결정론적이며, 쿼리는 배포 전에 검토되고, 쓰기에는 명확한 의도가 있으며, 연결은 짧게 유지된다는 가정입니다. 이 계약은 40년 동안 통했으나 AI 에이전트는 모든 층에서 이를 깨뜨립니다. 이전에 없던 쿼리를 즉석에서 만들어 내고, 자동으로 쓰고, 재시도 때 같은 쓰기를 반복하고, LLM의 추론을 기다리면서도 연결을 유지하며, 여러 하위 에이전트로 나뉘어 병렬로 실행됩니다. 한 사례에서는 내부 연결 풀이 고갈됐는데 API가 빈 결과를 담아 HTTP 200을 반환했습니다. 에이전트는 ‘데이터가 없음’을 ‘문제가 없음’으로 받아들여 경보 하나 없이 거래 500건의 심사를 계속했습니다.

해법은 데이터베이스를 방어적으로 설계하는 것입니다. 역할별로 문장 실행 시간 제한을 둡니다(예를 들어 5초). `deleted_by` 열을 둔 소프트 삭제로 어느 에이전트가 무엇을 지웠는지 추적하고, 민감한 데이터에는 추가만 가능한 이벤트 로그 테이블을 씁니다. 작업 ID, 연산 종류, 대상을 조합해 멱등성 키를 만들고 필수로 요구하면 재시도로 레코드가 중복 생성되는 일을 막을 수 있습니다. 에이전트 전용 연결 풀을 분리하고 대기 시간을 짧게 잡아 빠르게 실패하게 합니다. 글은 PgBouncer의 트랜잭션 풀링, 모니터링을 위해 에이전트와 작업 ID를 쿼리 주석에 붙이는 방법, 에이전트 유형별로 최소 권한의 역할을 두는 방법도 다룹니다. 모두 기존 모범 사례지만 에이전트가 데이터베이스를 호출하는 환경에서는 필수 인프라가 됩니다.

## [Finishing Things](https://ratfactor.com/finishing-things)

ratfactor 블로그의 저자가 삶의 변화 속에서 개인 프로젝트를 끝내는 일에 관해 쓴 글입니다. 저자는 2023년의 ‘The Year of the Microcontroller’, 2024년의 ‘The Year of Try It’처럼 해마다 큰 계획을 세웠지만, 개인적인 어려움과 외부 사정으로 무산되자 그런 계획을 그만두었습니다. 대신 효과가 있었던 것은 ‘프로젝트 스택’입니다. 아이디어를 작은 포스트잇에 적어 전시용 액자에 보통 위쪽에 쌓고, 맨 위의 항목만 진행합니다. 이렇게 쌓아 두면 도중에 생기는 ‘사이드 퀘스트’의 미로가 복잡한 할 일 목록으로 번지는 대신 따라가기 쉬운 한 줄로 바뀝니다.

저자는 습관과 프로젝트를 이어 가는 일을 접시 돌리기에 비유합니다. 예상치 못한 일이 닥치면 접시가 한꺼번에 떨어집니다. 다시 시작하는 것보다 유지하는 편이 쉬우므로 적어도 하나는 계속 돌아가게 두라고 권합니다. 기술도 녹슬지 않도록 꾸준히 연습해야 합니다. 글에서 말하는 ‘통제 범위’는 상황에 따라 넓어지거나 좁아집니다. 그 안에서 할 수 있는 일을 잘했다면 자책할 필요가 없고, 전화로 예약하는 일이 꺼려지는 것처럼 단지 불편할 뿐인 장애물도 있습니다. AI 기업이 사람들의 창작물을 긁어모으는 데서 느끼는 허무함도 이야기하지만, 저자는 신경을 끄고 계속 만들기로 합니다. 느려도 꾸준히 나아가야 일을 끝낼 수 있기에, 구체적인 목표 대신 ‘천천히 꾸준히 나아가는 해’를 보내기로 합니다.

### Bonus

**이미지:**
![Data Warehouse vs Data Lake vs Data Mesh](https://substackcdn.com/image/fetch/$s_!9kS2!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F71595c9b-f94f-4ae8-851e-ea4f07342c29_2484x3002.png)
![API Concepts Every Software Engineer Should Know](https://substackcdn.com/image/fetch/$s_!U4gw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8e8297aa-f856-4b2b-af5d-986023db89e7_2508x3000.png)
![Polling vs Long Polling vs Webhooks vs SSE](https://substackcdn.com/image/fetch/$s_!SAsk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7616a6b1-8eb6-4dc3-9456-b0e57bc9b0ee_2484x3002.png)
![SLA vs SLO vs SLI](https://substackcdn.com/image/fetch/$s_!SJN6!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F47ce48f1-06e7-4663-b822-96cc7d1307d0_2484x3002.png)

---

*이 글은 2026년 9월 27일 Claude Code(Opus 5.5)로 다시 작성했고, 2026년 11월 9일 Codex(GPT 6.1 Sol)로 검토·수정했으며, 2026년 11월 16일 Claude Code(Sonnet 5.5)로 다시 검토했습니다.*
