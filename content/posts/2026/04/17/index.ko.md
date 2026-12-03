---
title: "Newsletter #97"
date: 2026-04-17
tags: ["AI-Assisted", "Newsletter", "AI Agents", "System Design", "DevOps", "Memory Management", "Career"]
categories: ["Newsletter"]
---

*Newsletter #97을 즐겨 주세요.*

## [Why we're rethinking cache for the AI era](https://blog.cloudflare.com/rethinking-cache-ai-humans/)

Cloudflare에 따르면 자사 네트워크 트래픽의 32%가 자동화된 출처에서 오며, AI 봇의 요청은 주당 100억 건을 넘어섰습니다. 사람과 달리 AI 크롤러, 특히 RAG 결과를 다듬기 위해 여러 번 반복하는 에이전트는 중복 없이 방문하는 URL의 비율이 70–100%에 달합니다. 이미 본 페이지로 돌아오는 대신 새 콘텐츠를 계속 가져오고 문서, 소스 코드, 미디어까지 깊게 탐색하며, 세션을 유지하지 않아 인스턴스마다 별도 방문자로 집계됩니다. 그 결과 캐시 미스율이 급증하고 프리페칭 같은 기존 최적화 기법의 효과가 떨어져 실제 사용자가 피해를 봅니다. Wikimedia의 멀티미디어 대역폭 사용량은 50% 증가했고, Read the Docs, Fedora, Diaspora는 크롤러가 큰 파일을 반복해서 내려받아 느려졌습니다.

단기적으로 Cloudflare는 LRU 캐시 교체 알고리즘을 SIEVE나 S3FIFO로 바꾸는 실험을 합니다. 초기 결과에 따르면 AI 트래픽이 섞여도 실제 사용자의 캐시 적중률을 유지할 수 있습니다. 동시에 부하 유형을 구분하는 머신러닝 기반 캐시 알고리즘도 개발합니다. 장기적으로는 AI 전용 캐시 계층을 마련할 계획입니다. 사람에게는 계속 속도를 우선하는 에지 캐시를 사용하고, RAG나 요약처럼 지연에 민감한 AI 작업에는 중간 캐시 계층을 씁니다. 높은 지연을 감수할 수 있는 모델 학습용 데이터 수집 트래픽은 더 깊은 캐시 계층으로 보내거나 인프라가 과부하일 때 대기열에 넣습니다.

## [A Behind-the-Scenes Look at How We Release the Spotify App (Part 1)](https://engineering.atspotify.com/2025/04/how-we-release-the-spotify-app-part-1)

Spotify는 릴리스 팀이 매번 변경 사항 수백 개를 담은 iOS·Android 앱을 6억 7,500만 명 이상의 사용자에게 배포하는 과정을 설명합니다. 릴리스 매니저는 기능 팀 사이를 조율하고 전체 릴리스 절차에 쓰이는 도구를 개발하면서 속도와 품질의 균형을 유지합니다. 버전 8.9.2의 경우 한 주기는 약 2주였습니다. 첫 주에는 개발하며 야간 빌드를 알파 그룹에 배포합니다. 둘째 주에는 릴리스 브랜치를 따고 심각한 버그 수정만 받아들인 뒤 베타 테스트와 수동 회귀 테스트를 진행합니다. 주말과 월요일에는 안정화하고 앱 스토어에 제출합니다. 화요일과 수요일에는 사용자 1%에서 100%까지 점진적으로 배포합니다.

심사를 신청하기 전에 각 버전은 여러 품질 기준을 충족해야 합니다. 모든 커밋이 자동 테스트를 통과하고, 릴리스를 막는 버그가 없고, 관련 팀이 승인해야 합니다. 앱 중단율도 허용 범위 안에 있어야 하며 콘텐츠 이용 수준에 관한 테스트 데이터가 충분해야 합니다. 위험을 줄이기 위해 8.9.2의 Audiobooks 같은 대형 기능은 별도 일정으로 출시하고 앱 중단 여부를 면밀히 살핍니다. 기능 플래그로 코드를 안전하게 병합하되 사용자에게 바로 활성화하지 않을 수 있습니다. 1% 배포 단계에서는 심각한 문제가 확산되기 전에 발견할 수 있습니다. 덕분에 매주 예정된 버전의 약 95%가 전체 사용자에게 성공적으로 배포됩니다.

## [Components of A Coding Agent](https://magazine.sebastianraschka.com/p/components-of-a-coding-agent)

Sebastian Raschka는 Claude Code나 Codex CLI 같은 코딩 에이전트가 LLM을 둘러싸고 모델을 실제 코딩 도구로 바꾸는 소프트웨어 계층이라고 설명합니다. 저자에 따르면 에이전트의 품질은 모델의 성능뿐 아니라 상당 부분 제어 루프, 런타임 인프라, 컨텍스트 관리 방식으로 이루어진 하네스에 달려 있습니다. 좋은 하네스를 사용하면 추론 모델과 비추론 모델 모두 채팅 인터페이스에서 직접 쓸 때보다 훨씬 뛰어난 성능을 보일 수 있습니다.

글은 핵심 구성 요소 여섯 가지를 설명합니다. 첫째는 저장소에서 직접 얻는 컨텍스트입니다. 요청을 처리하기 전에 코드 구조, Git 상태, 프로젝트 문서를 수집합니다. 둘째는 프롬프트를 고정 부분(도구, 지침)과 동적 부분으로 분리하는 것입니다. 캐시를 재사용해 연산 비용을 크게 줄일 수 있습니다. 셋째는 구조화된 도구 접근입니다. 모델이 명령을 텍스트로 자유롭게 제안하게 두기보다 도구 목록을 명시하고 권한을 확인하는 편이 훨씬 신뢰할 만합니다. 넷째는 긴 출력을 자르고 중복을 제거하며 오래된 대화 기록을 요약해 컨텍스트가 지나치게 커지는 것을 막는 것입니다. 다섯째는 구조화된 세션 메모리입니다. 전체 기록과 간결한 작업 메모리를 함께 유지해 긴 세션도 효율적으로 진행하고 복구할 수 있게 합니다. 마지막은 권한과 범위가 제한된 서브에이전트입니다. 메인 에이전트는 일부 작업을 서브에이전트에 맡길 수 있습니다. 서브에이전트는 컨텍스트를 물려받되 엄격한 제약을 따르므로 통제력을 유지하면서 병렬로 처리할 수 있습니다.

## [Say the Thing You Want](https://terriblesoftware.org/2026/04/01/say-the-thing-you-want/)

Terrible Software의 저자는 단순하지만 지나치기 쉬운 조언을 합니다. 커리어에서 원하는 것을 매니저에게 직접 말하세요. 많은 엔지니어가 1:1 면담 끝에 “더 할 얘기가 있나요?”라는 질문을 받으면 새 프로젝트를 이끌거나 팀을 옮기고 싶어도 “아뇨, 괜찮아요”라고 답합니다. 잘난 척한다는 인상을 주거나 아직 준비가 안 됐다는 평가를 받을까 봐, 또는 이루지 못할 수도 있는 바람을 드러내기 싫어서입니다. 하지만 글이 지적하듯 혼자 간직하는 바람에는 다른 사람이 응답하고, 함께 발전시키고, 도움을 줄 여지가 없습니다.

매니저가 아무리 세심해도 속마음을 읽을 수 없고 돌봐야 할 다른 사람도 많습니다. 테크 리드 기회가 생기면 역량이 같은 두 엔지니어 중 그 자리를 원한다고 말한 사람이 대개 선택됩니다. 바람을 말하면 피드백을 받을 기회도 생깁니다. 매니저는 어떤 역량을 더 키워야 하는지 짚어 줄 수 있습니다. 누구에게나 사각지대가 있으므로 자기 평가만으로는 얻을 수 없는 “지도”입니다. 게다가 목표를 말로 꺼내면 현실감을 얻고 행동에 나서게 됩니다. 시작은 복잡할 필요가 없습니다. 시니어가 되려면 어떤 과정을 밟아야 하는지, 프로젝트를 맡으려면 어떤 조건을 충족해야 하는지 직접 물어보면 됩니다. 원하는 것을 말한 것만으로 불이익을 받는다면, 그것도 일찍 알아 두는 편이 좋습니다.

## [Agentic Coding and Microservices](https://www.natemeyvis.com/agentic-coding-and-microservices/)

Nate Meyvis는 LLM이 엄격한 캡슐화에서 더 잘 작동하기 때문에 AI가 마이크로서비스 도입을 부추긴다는 Ben Borgers의 주장에 반론을 제기합니다. 캡슐화의 이점은 인정하지만, 이미 알려진 이점이며 LLM에만 해당하지도 않는다고 봅니다. 사람, 에이전트, 팀 모두 경계가 뚜렷하면 일을 더 잘합니다. 실제로 그의 프로젝트 중 다수는 AI를 활용하면서 더 모놀리식으로 바뀌었습니다. 여러 마이크로서비스가 데이터를 공유해야 할 때 생기는 고질적인 문제는 여전하고, AI와 개발하면 오히려 그런 문제에 더 빨리 부딪히기 때문입니다. 반면 모놀리스 하나를 배포하는 편이 대개 마이크로서비스 시스템 전체를 배포하는 것보다 빨라 AI를 활용한 빠른 반복과 잘 맞습니다.

핵심은 서비스 경계가 캡슐화의 필요조건도 충분조건도 아니라는 점입니다. 마이크로서비스끼리도 눈에 잘 띄지 않게 서로 의존할 수 있고, 모놀리스도 원칙을 지키면 경계를 엄격하게 유지할 수 있습니다. 저자의 경험상 LLM은 새 서비스를 제안하기보다 기존 서비스에 기능을 추가하는 쪽을 선호합니다. 명확한 `AGENTS.md`를 작성하고 꾸준히 상기시키는 것만으로도, 분산 시스템의 운영 비용을 부담하지 않고 AI가 캡슐화된 하위 시스템을 만들게 하기에 대체로 충분합니다. 따라서 AI를 우선 활용하는 환경에서는 문서가 잘 갖춰진 모놀리스가 더 실용적인 선택인 경우가 많습니다.

## [Garbage Collection: From First Principles to Modern Collectors in Java, Go and Python](https://shbhmrzd.github.io/systems/garbage-collection/memory-management/2026/04/01/garbage-collectors-deep-dive.html)

이 글은 마크 앤 스윕(mark-and-sweep)을 처음 설명한 McCarthy의 1960년 논문부터 현대의 Java, Go, Python이 구현한 가비지 컬렉션(GC)까지 살펴봅니다. Wilson의 1992년 조사에서는 세 가지 주요 계열을 구분합니다. 마크 앤 스윕은 단순하지만 힙을 단편화합니다. 복사 방식(semi-space)은 살아 있는 객체를 힙의 나머지 절반에 복사하고 포인터만 이동해 빠르게 할당하지만, 메모리 절반을 항상 비워 둡니다. 참조 카운팅은 참조 수가 0이 되면 메모리를 바로 해제하지만 순환 참조를 처리하기 어렵습니다. “대부분의 객체는 일찍 죽는다”는 세대 가설을 바탕으로 최신 컬렉터는 영 세대(young generation)를 집중적으로 수집해 주기마다 해야 할 일을 크게 줄입니다.

Go는 삼색 마킹과 하이브리드 쓰기 장벽을 이용한 동시 마크 앤 스윕으로 정지 시간 1ms 미만을 목표로 하며 힙을 압축(compaction)하지 않습니다. Java의 G1GC는 힙을 1–32MB 크기의 리전으로 나누고 SATB로 병렬 마킹을 합니다. ZGC는 포인터의 미사용 비트에 메타데이터를 담고(colored pointer), 로드 장벽으로 필요할 때 포인터를 갱신해 수백 GB 규모의 힙에서도 정지 시간을 1밀리초 미만으로 줄입니다. CPython은 주로 GIL로 보호되는 참조 카운팅에 의존하고, 세대 0, 1, 2에 걸쳐 실행하는 순환 탐지기를 더합니다. 절충점을 보면 서버 런타임에서는 참조 카운팅의 쓰기당 비용이 너무 빨리 누적되므로 추적 방식이 우세합니다. 힙을 압축하면 범프 포인터로 할당할 수 있지만 포인터를 갱신해야 합니다. 압축하지 않으면 포인터 갱신을 피하는 대신 할당이 느려집니다.

## [I told Claude Code to build me an executive assistant](https://x.com/obie/status/2013955736292704342)

ZAR의 CTO Obie Fernandez는 프롬프트 하나로 Claude Code를 개인 업무 비서로 만든 과정을 들려줍니다. 세계 최고 수준의 CTO로 일하는 데 도움이 되는 Markdown 파일 시스템을 스스로 설계해 달라고 요청했습니다. 디렉터리나 템플릿은 직접 만들지 않고 Claude가 알아서 구성하도록 했습니다. 약 3주 뒤 시스템은 회의록 82건을 처리했고, 그달에만 회의 47건을 다뤘습니다. 팀원 23명에 관한 상세한 맥락 264줄을 관리하고 조직의 지식 11,579줄을 축적했습니다. 그동안에도 그는 엔지니어 10명을 관리하고 코드를 작성하며 경영진 업무를 수행했습니다.

핵심은 그가 “시스템을 전혀 의식하지 않고” Claude와 자연스럽게 대화한다는 점입니다. 주로 Wispr Flow를 통해 음성으로 대화하고 Claude Code 세션을 적어도 하나는 항상 열어 둡니다. 여러 일이 겹치면 세션을 더 열어 회의 여러 건을 동시에 준비합니다. 자주 쓰는 명령으로는 일정과 우선순위를 정리하는 “morning sync”, 지난 기록을 읽고 주제를 제안하는 “prep for 1:1 with Daniel”, 결정 사항을 구조화해 남기는 “log decision about X”가 있습니다. 회의가 끝나면 대화 기록을 붙여 넣기만 해도 Claude가 메모와 할 일 목록을 만듭니다. Calendar, Slack, Twitter, Linear를 Rube/MCP로 연동하는 일은 필수적입니다. 덕분에 Claude는 작업 맥락을 바꾸지 않고 직접 조치할 수 있습니다. Obie는 결국 모든 지식 노동자가 이런 시스템을 필요로 하며, 망설이는 사람은 뒤처질 것이라고 말합니다.

### Bonus

**이미지:**
![Monolithic vs Microservices vs Serverless](https://substackcdn.com/image/fetch/$s_!OXGA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6025205d-78d1-4aa9-b2ba-281d1b9fc57e_2484x3002.png)
![CLI vs MCP](https://substackcdn.com/image/fetch/$s_!70vn!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F71e475fe-34fa-44f8-a564-02f946456588_2508x3042.png)
![Comparing 5 Major Coding Agents](https://substackcdn.com/image/fetch/$s_!INti!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F29e4bde9-65ea-4d95-bc99-1802e4f74448_2484x3002.png)
![JWT Visualized](https://substackcdn.com/image/fetch/$s_!ujMG!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F1fd50345-af15-4236-ab47-73225d1aa660_800x803.jpeg)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
