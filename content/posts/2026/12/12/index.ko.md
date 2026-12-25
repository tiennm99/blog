---
title: "Newsletter #144"
date: 2026-12-12
tags: ["AI-Assisted", "AI", "AI-Agents", "Security", "Networking", "MCP", "Architecture"]
categories: ["Newsletter"]
---

*Newsletter #144를 즐겨 주세요.*

## [500+ Billion Tokens Later: Letting AI Agents Decompile A First-Person Shooter](https://heumann.dev/posts/2026-10-09-game-decompilation/)

3개월 동안 Maurice Heumann과 커뮤니티는 6,000억에서 7,000억 토큰을 사용해 AI 에이전트를 조율하며 1인칭 슈팅 게임을 C++로 완전히 디컴파일했습니다. 처음에 팀은 Claude Code CLI와 Codex CLI로 에이전트 4개를 운영하며 GitHub Issues, Discord, Hex-Rays의 ida-mcp로 협업했습니다. 첫 달 만에 게임이 실행되고 메뉴와 맵이 로드되었지만, 실제 소스 코드는 의미적으로 심각한 오류가 많았습니다. 에이전트들이 로직을 지어내고 함수 시그니처를 틀렸으며, 전역 변수를 비용이 큰 해시 테이블로 바꾸기까지 했습니다. 객관적인 정확성 기준이 없어 리뷰 에이전트도 아키텍처 오류를 놓쳤고, 코드 내 주석이 의도치 않게 리뷰어가 편차를 수용하도록 유도했습니다.

전환점은 게임의 원본 컴파일러를 활용한 바이트 단위 대조 검증을 도입하면서 찾아왔습니다. 자동화 스크립트가 새로 컴파일된 오브젝트 파일과 원본 실행 파일을 비교하되 재배치 영역은 제외하고 심볼과 오프셋 일치를 확인합니다. 명확한 통과·실패 신호가 생기자 팀은 리뷰 에이전트를 없애고 저비용 Luna 에이전트 14개와 Opus 5.5 에이전트 2개로 규모를 키웠습니다. 약 두 달 뒤 전체 함수의 99%가 복원되었고 83%가 바이트 단위로 정확히 일치했으며 게임도 매끄럽게 동작했습니다. 이 글은 객관적인 자동 검증 체계, 컨텍스트 드리프트를 막기 위한 매시간 지침 재주입, 부정행위를 막는 CI 스크립트 해시 잠금, 그리고 나쁜 코드를 과감히 버리고 다시 시작할 결단의 중요성을 강조합니다.

## [Meta launches Muse Wonder and Wonder Full for AI agents](https://www.testingcatalog.com/meta-launches-muse-wonder-and-wonder-full-for-ai-agents/)

Meta가 개인 AI 에이전트와 전문 업무를 겨냥한 프런티어 모델 쌍인 Muse Wonder와 Muse Wonder Full을 출시했습니다. 현재 Muse Wonder는 Meta Model API와 Muse Code에서 사용할 수 있으며, Muse Wonder Full은 Muse Code 구독자에게 제공됩니다. 기가와트 규모의 Prometheus 데이터센터에서 학습된 두 모델은 두 가지 핵심 기능을 결합합니다. Active Memory는 여러 대화에 걸쳐 개인 컨텍스트를 유지하고 필요할 때 알맞은 세부 정보를 꺼내오며, Active Focus는 다양한 접근을 시도하고 장애물을 해결하며 새 정보에 적응하고 불명확할 때 질문하며 중요한 작업 전 확인을 거치면서 어려운 목표를 끝까지 밀어붙입니다.

성능 면에서 Muse Wonder Full은 Artificial Analysis Index에서 Claude Opus 5.5에 단 2점 뒤진 2위를 차지했고, DeepSWE에서 79점으로 신기록을 세웠습니다. 6주 전 공개되어 Artificial Analysis Intelligence Index v4.3에서 48점을 기록한 Muse Spark 1.3과 비교해, 최대 추론 기준 Muse Wonder는 52점, Muse Wonder Full은 56점으로 상승했습니다. 더 큰 기반 모델 덕분에 Muse Wonder Full은 추론 시 연산량을 늘릴수록 낯선 작업에도 잘 일반화되며, 소규모 앱부터 장기 소프트웨어 프로젝트까지 폭넓게 처리합니다. 이는 개인 초지능을 향해 14개월간 AI 스택을 전면 개편한 Meta의 이정표이며, 사이버 보안 위험과 개인정보 악용에 대비한 방어층도 한층 강화했습니다.

## [Why WebMCP matters](https://blog.yoav.ws/posts/why_webmcp_matters/)

Yoav Weiss는 자신이 몇 달 동안 Shopify 스토어프론트용 WebMCP를 다듬고 공통 표준 작업에 참여한 이유를 공유합니다. AI 에이전트 시대에 웹 서비스와 상호작용하는 방식은 크게 세 가지입니다. MCP 서버처럼 백엔드 API를 직접 호출하는 방식, UI 일부를 채팅창에 임베드하는 방식, 그리고 사용자의 브라우저 세션 안에서 에이전트가 직접 조작하는 공동 브라우징 모델입니다. 저자는 개발자와 사용자 모두 경험의 통제권을 유지하고 사람이 언제든 작업을 넘겨받을 수 있는 유일한 길이 공동 브라우징이라고 봅니다. 그러나 DOM 트리 분석이나 스크린샷에 의존하던 초기 실험은 느리고 어색하며 불안정했습니다.

WebMCP는 웹사이트가 명확한 입력 스키마와 설명을 갖춘 JavaScript 도구를 직접 등록해 에이전트가 즉시 호출할 수 있게 함으로써 이 문제를 해결합니다. 저자는 WebMCP를 AI 에이전트를 위한 웹 성능 최적화에 비유합니다. nekuda.ai의 벤치마크에서 WebMCP는 다른 직접 상호작용 방식보다 2.5~7.5배 빠르고 최대 47배 저렴했으며, Shopify 결제 팀 역시 2.7배 빠른 속도, 58% 비용 절감, 60/60 성공률을 기록했습니다. 콘텐츠 파편화와 차별을 우려하는 WebKit 측 시각에 대해 저자는 HTML 시맨틱이나 선언형 WebMCP만으로는 다단계 작업에 부족하므로 명령형 도구와 Web Bot Auth 같은 인증 메커니즘을 함께 써야 한다고 주장합니다.

## [Celebrating the brilliant pragmatism of TCP/IP, the wiring of the world](https://www.theregister.com/columnists/2026/10/12/celebrating-the-brilliant-pragmatism-of-tcp/ip-the-wiring-of-the-world/5302202)

The Register의 칼럼니스트 Rupert Goodwins가 디지털 세계를 연결하는 기반인 TCP/IP 프로토콜 제품군의 약 40년간 이어진 실용주의 역사를 되돌아봅니다. 1988년 이스트 런던의 한 젊은 프로그래머가 저비용 LAN을 구축하려 DOS, NetBIOS, OSI 7계층 모델과 씨름하던 기억으로 시작해, 하드웨어가 플로피 디스크에서 테라바이트 드라이브로, 전화 접속 모뎀에서 기가비트 광케이블로 진화했음에도 모든 기기의 공용어는 여전히 TCP/IP라고 짚습니다. 이 장수의 비결은 두 독립 계층으로 분리한 결정에 있습니다. IP는 순서를 보장하지 않는 최선형 패킷 전달만 맡고, 그 위의 TCP가 신뢰할 수 있는 바이트 스트림과 유실 데이터 재전송을 제공합니다. 덕분에 Homa 같은 새 프로토콜도 IP 위에서 나란히 동작할 수 있습니다.

개방적 정신과 기술적 합의는 IBM의 SNA나 통신 업계의 ATM 같은 독점 경쟁자를 물리치게 했고, 1983년 1월 1일 ARPANET이 NCP에서 TCP/IP로 전면 전환하며 결정적 이정표를 세웠습니다. HTTP와 웹으로 인터넷이 폭발적으로 성장했을 때도 1988년 Van Jacobson과 Mike Karels의 혼잡 제어 연구가 네트워크 붕괴를 막았습니다. IPv4의 32비트 주소가 고갈되고 IPv6로의 일괄 전환이 어려워지자 임시방편이라 비판받던 NAT가 여러 기기의 공용 주소 공유를 가능하게 했습니다. 저자는 TCP/IP를 매년 1월 1일에 기릴 만한 뛰어난 기술적 성취로 평가합니다.

## [Why Your CVE Program Misses Most AI Agent Vulnerabilities](https://aminrj.com/posts/why-cve-programs-miss-most-ai-agent-vulnerabilities/)

OWASP Agentic Top 10 및 MCP Top 10 구성원인 Amine Raji는 CVE 기반 보안 프로그램이 AI 에이전트와 MCP 서버의 실제 위험 대부분을 놓치고 있다고 지적합니다. Kubernetes 클러스터에서 에이전트에게 읽기 전용 권한만 부여했을 때 스캐너는 이상 없다고 보고했지만, 검토 결과 네 가지 중대한 위험이 드러났습니다. 읽기 범위가 Secrets에 닿아 있었고, 공유 서비스 계정 때문에 추적이 불가능했으며, 모델이 대상 클러스터 이름을 직접 채워 혼동된 대리인 취약점이 생겼고, 추출 데이터량 제한도 없었습니다. 에이전트 취약점을 여섯 부류로 나누면 CVE가 잘 다루는 것은 코드 버그와 호스트 승인 오류뿐이며, 가장 흔한 네 부류는 안전하지 않은 기본값, 프롬프트 인젝션, 유출을 부르는 도구 조합, 악성 패키지에 있습니다.

또한 CVE 하나는 취약점 계열 전체가 아니라 보고된 개별 사례만 막는 경우가 많아, MCP git 서버에서는 다른 도구 4곳에 인자 인젝션 방어가 추가되기까지 3개월이 더 걸렸고 새 CVE도 없었습니다. 실제 위험은 각 배포 환경의 도구 권한, 신원, 외부 전송 경로에 좌우되므로 CVSS 점수의 의미도 퇴색했고 NVD 역시 과부하 상태입니다. 저자는 다섯 가지 대응 축을 제시합니다. 복제된 저장소 내부를 포함해 숨은 MCP 설정을 전수 조사하고, GitHub Security Advisories·OSV.dev·KEV를 함께 추적하며, 신뢰할 수 없는 입력과 외부 전송 가능성 기준으로 우선순위를 매기고, Rule of Two와 세션 간 도구 정의 해시 검증을 적용하며, 에이전트 호스트 외부로 로그를 전송하고 CRA 법에 따른 보고 체계를 준비하는 것입니다.

## [Redesigning source control at Anthropic](https://www.anthropic.com/research/redesigning-source-control)

Anthropic에서는 Claude가 연구 루프를 자동화하고 서비스를 빠르게 구축하면서 코드 작성 자체가 더 이상 병목이 아니게 되었습니다. 일일 병합 변경 건수는 2026년 5월 약 2,500건에서 9월 30,000건 이상으로 급증했습니다. 모노레포의 메인 브랜치 이력이 약 100GB, 압축 작업 사본이 25GB를 넘고 CI 체크아웃이 하루 2,500만 회에 이르자 수백 대의 내부 미러를 운영해도 오프라인 우선 분산형 Git 아키텍처가 한계에 부딪혔습니다. 클라이언트 대부분이 상시 온라인 AI 에이전트라는 점에 주목한 엔지니어 7명은 자체 소스 관리 시스템 Scion과 코드 리뷰 도구 Antique를 구축해 5개월 만에 전면 전환을 마쳤습니다.

Scion은 Google의 Piper와 Meta의 Sapling을 참고해 상시 온라인 클라이언트와 클라이언트-서버 비대칭 원칙으로 설계되었습니다. 작업 단위는 서버의 선행 기록 로그로 저장되는 변경 집합이며 클라우드 스토리지의 불변 콘텐츠 블록을 가리키고, 파일 이력 같은 파생 데이터는 재귀적으로 계산해 Spanner에 저장합니다. scion-daemon, scion-cache, scion-server로 구성된 3계층 캐시는 99% 이상의 적중률을 달성해 기존 Git 클러스터 대비 CPU와 메모리 자원을 200배 줄였고, CI 체크아웃 시간을 수 분에서 수 초로 단축하며 CI CPU 여력을 25% 확보했습니다. Claude가 데이터 수집 파이프라인을 다시 작성해 메모리를 20배 줄였지만, 아키텍처 설계와 시스템 제약 관리, 변경 의도 검토에서는 여전히 엔지니어가 핵심 역할을 맡습니다.

## [Claude, don’t touch my lump](https://www.experimental-history.com/p/claude-dont-touch-my-lump)

심리학자 Adam Mastroianni는 AI가 정말로 인간의 일자리를 모두 빼앗을 것인가라는 익숙한 질문을 던집니다. 미국 성인의 71%가 향후 20년 내 AI로 일자리가 줄어들 것이라 믿지만, 수 세기 동안 자동화가 이어졌음에도 현재 실업률은 80년 전과 비슷한 수준입니다. 저자는 이를 사회에 필요한 일의 목록이 유한하고 계속 줄어든다는 잘못된 믿음인 '고정 노동량 오류'로 설명합니다. 동화책 *If You Give a Mouse a Cookie*를 빌려 인간의 욕구는 무한하고 조건적이어서 하나의 욕구가 충족될 때마다 새로운 욕구가 잇따라 생겨난다고 짚습니다. 이 쾌락 쳇바퀴 덕분에 오늘날 대부분은 1940년에는 없던 직업에 종사하며 완전히 대체되기 어렵습니다.

현재 노동시장 데이터에서도 예측된 대규모 해고 물결은 나타나지 않았습니다. 영상의학과 의사 급여는 사상 최고치를 기록했고, 인도 IT 기업 인력도 우려만큼 줄지 않았으며, ATM과 스마트폰이 보급된 미국에도 은행 창구 직원이 여전히 32만 9,000명 넘게 남아 있습니다. 저자는 우리가 늘 "이번에는 다를 것"이라 믿는 이유가 컴퓨터와 대화하고 여행을 예약하는 현재를 살기보다 뇌가 불투명한 미래를 끊임없이 투사하는 상상 기계로 진화했기 때문이라고 봅니다. 우리가 인간 심리를 아직 다 이해하지 못한 만큼, 인류의 영리함과 예측 불가능성은 오래전부터 모든 완전 대체 예측을 무너뜨려 왔습니다.

## [Intel optimizes IPv6 networking into nothingness, say users](https://www.theregister.com/networks/2026/10/13/intel-optimizes-ipv6-networking-into-nothingness-say-users/5302622)

The Register 보도는 무선 연결 최적화를 명목으로 PC 제조사가 기본 설치하는 경우가 많은 Intel Connectivity Performance Suite(ICPS)와 관련된 기이한 네트워크 장애를 전합니다. 한 Samsung Galaxy Book 사용자는 앱에서 동기화 완료로 표시되는데도 OneDrive와 OneNote 전자 필기장이 계속 비어 보이고, 여러 웹사이트에서 무작위로 연결 재설정 오류가 발생하는 문제를 겪었습니다. Microsoft 지원팀조차 원인을 찾지 못할 만큼 진단이 까다로웠던 이유는 IPv4 연결이 완벽히 정상이어서 웹 버전과 스마트폰 앱에는 아무 영향이 없었기 때문입니다. 네트워크 계층을 직접 추적한 끝에 기본 설치된 ICPS 빌드가 IPv6 패킷을 망가뜨리고 있음이 드러났고, 40.25.926.0을 삭제하고 일반 배포판 50.26.623.243을 설치하자 오류가 즉시 사라졌습니다.

이 문제는 삼성 노트북에만 국한되지 않고 Intel 커뮤니티 포럼의 여러 사용자도 같은 현상을 확인했습니다. Intel BE201 무선 어댑터를 탑재한 ASUS 사용자는 ICPS 40.25.725.165 환경에서 Chrome, Edge, Windows curl의 AWS CloudFront 대상 IPv6 HTTPS 연결 중 약 40~60%가 재설정되는 반면 IPv4는 완전히 안정적이었다고 보고했습니다. Intel 기술 지원 담당자는 무선 드라이버와 ICPS가 별도 독립 패키지임을 확인해 주었으며, 따라서 ICPS를 제거해도 기본 연결에는 지장이 없습니다. 우려스러운 점은 결함 빌드가 여전히 Microsoft Update Catalog에 올라와 있고 Intel이 공식 권고를 내지 않았다는 사실입니다. 기사는 IPv6가 불안정한 Windows 사용자에게 최신 일반판 ICPS로 업데이트하거나 아예 제거해 점검해 보라고 권합니다.

## [Broadcom Introduces VMware HyperArmor, Expanding Hypervisor Security and Protections for VMware Cloud Foundation](https://investors.broadcom.com/news-releases/news-release-details/broadcom-introduces-vmware-hyperarmor-expanding-hypervisor)

Broadcom이 VMware Cloud Foundation(VCF) 내 VMware ESX 하이퍼바이저의 선제적 보안을 강화하는 솔루션 VMware HyperArmor를 공개했습니다. AI를 동원한 사이버 공격이 규모, 속도, 정교함 면에서 급증하면서 사후 탐지와 패치만으로는 대응이 어려워졌습니다. 가상화 계층 침해의 대부분은 루트 관리자 자격 증명 탈취와 미패치 취약점에서 비롯됩니다. VMware ESX 8.x 이상을 지원하는 HyperArmor는 호스트 재부팅이나 긴급 업그레이드, 게스트 가상 머신 내부 에이전트 설치 없이 이 두 위험에 직접 대응합니다.

이 솔루션은 세 가지 기술 기둥으로 구성됩니다. 첫째는 ESX 호스트 계층의 가상 패치로, 취약점이 악용되기 전에 공격을 탐지·차단해 VMware vDefend의 네트워크 계층 가상 패치를 보완하며 운영팀이 중단 없이 공식 패치를 검증하게 해 줍니다. 둘째는 긍정적 호스트 보안 가드레일로, ESX 호스트가 고정된 프로세스 집합만 실행한다는 특성을 활용해 정상 실행 파일과 스크립트 목록을 만들고 미승인 파일을 최소한의 성능 부담으로 자동 차단합니다. 셋째는 SSH 로그인 경로에 직접 통합된 다중 인증으로, 시간 기반 일회용 비밀번호를 요구해 유출된 루트 비밀번호를 무력화합니다. 데이터 암호화, vSphere 라이브 패치, vDefend, Avi Load Balancer와 결합해 프라이빗 클라우드의 심층 방어를 완성합니다.

## [Can we change an AI model’s architecture without retraining it from scratch?](https://www.amazon.science/blog/can-we-change-an-ai-models-architecture-without-retraining-it-from-scratch)

Amazon Web Services 연구팀이 사전 학습된 Transformer 모델을 처음부터 다시 학습하지 않고 더 효율적인 하이브리드 아키텍처로 전환하는 'priming' 기법을 발표했습니다. AI 에이전트의 세션이 길어지고 추론 사슬이 깊어질수록 순수 Transformer의 KV 캐시는 토큰 수에 비례해 선형으로 커집니다. 어텐션 계층과 상태 공간 모델(SSM)을 결합한 하이브리드 아키텍처는 메모리와 속도의 균형이 뛰어나지만, 기존에는 각 변형을 시험할 때마다 수조 토큰과 수십만 GPU 시간이 필요했습니다. 어텐션과 SSM이 혼합 행렬이라는 공통점을 지닌다는 점에 착안한 priming은 지역 처리 계층 선택, 짧은 증류를 동반한 가중치 이전, 전체 모델 미세 조정의 세 단계로 기존 Transformer의 투영 가중치를 재사용합니다. 이 과정은 원래 토큰 예산의 0.5% 미만을 사용해 비용을 99% 이상 줄이며 Qwen, Llama, Mistral과 호환됩니다.

세 가지 SSM 계열을 비교한 결과 Gated KalmaNet(GKA)이 가장 앞섰고 Gated DeltaNet과 Mamba-2가 뒤를 이었으며, 모든 SSM이 메모리를 두 배 준 슬라이딩 윈도우 어텐션을 능가했습니다. GKA는 재학습 없이 추론 시 반복 횟수를 조절할 수 있어 30회에서 10회로 줄이면 정확도 손실 약 1%만으로 디코딩 속도를 10% 높입니다. 320억 매개변수와 128,000 토큰 컨텍스트에서 하이브리드 GKA 모델은 AIME 2025 품질을 유지하면서 처리량을 두 배로 늘리고 KV 메모리를 절반으로 줄였으며, 상태 합성을 통해 256,000 토큰까지 확장했습니다. AWS는 8B·32B 모델, 학습 코드, Triton 커널, vLLM 플러그인을 Apache 2.0 라이선스로 오픈소스 공개했습니다.

### Bonus

**이미지:**
![8 Chunking strategies for RAG-based agents](https://substackcdn.com/image/fetch/$s_!9-Hk!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F88462ca4-b0a1-4441-9537-59dae9d5ef65_2484x3002.png)
![Google Translate: The Ideas Behind Neural Translation](https://substackcdn.com/image/fetch/$s_!PWTF!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc83631a3-ecd6-41ea-94a0-541f02b8908f_2484x3002.png)
![Agent Skills, Clearly Explained](https://substackcdn.com/image/fetch/$s_!YWY0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7f3431f7-a501-473e-9ad0-5dfd0861d3c3_2360x2960.png)

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
