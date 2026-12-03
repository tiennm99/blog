---
title: "Newsletter #65"
date: 2025-12-08
tags: ["AI-Assisted", "Engineering Leadership", "Incidents", "Linux", "Build Systems", "Claude Code", "AI Coding"]
categories: ["Newsletter"]
---

*~~요즘 OpenRouter의 무료 모델이 될 때도 있고 안 될 때도 있어서 좀 불안정해요. 크레딧이 몇 달러 남아 있으니 오늘 마저 다 쓰고 아예 iFlow로 옮기려고요(iFlow도 무료가 끝날 때까지만요 :v).~~ Newsletter #65를 즐겨 주세요. ~~이번 글은 [Claude Code](https://github.com/anthropics/claude-code), [Claude Code Router](https://github.com/musistudio/claude-code-router), [OpenRouter](https://openrouter.ai), [Anthropic: Claude Sonnet 4.5](https://openrouter.ai/anthropic/claude-sonnet-4.5)로 작성했어요(이번엔 '고급' 모델이에요, 헤헤).~~*

## [Scaling Engineering Teams: Lessons from Google, Facebook, and Netflix](https://greenido.dev/2025/09/25/scaling-engineering-teams-lessons-from-google-facebook-and-netflix/)

Google, Facebook, Netflix에서 10년 넘게 엔지니어링을 이끈 Ido Green은 엔지니어 10명에서 1,000명 이상으로 늘릴 때 조직이 잘 성장할지 무너질지를 세 가지가 결정한다고 봅니다. 체계적인 목표 설정, 코드 품질에 대한 철저한 집중, 주도적인 문화 조성입니다. Google은 야심 찬 OKR을 세웁니다. 팀마다 목표 3~5개와 측정 가능한 결과 2~4개를 두며, 60~70% 달성이 이상적입니다. 100%에 이르면 목표가 충분히 높지 않았다는 뜻입니다. Facebook은 모든 코드 줄을 리뷰하고, 저장소의 모든 부분에 담당자를 지정하며, 새 코드에 테스트 커버리지 80% 이상을 요구합니다. Netflix는 Chaos Monkey로 무작위 서버를 끄면서 의도적으로 장애를 일으키고, 장애 대응을 연습하며, 먼저 사용자 1%를 대상으로 카나리 배포를 합니다.

문화 면에서 Google은 매달 오후 한 차례를 실험에 씁니다. Facebook의 신입 직원은 6주간 Bootcamp를 거쳐 시스템 곳곳의 버그를 고친 뒤 팀을 직접 고릅니다. Netflix는 뛰어난 사람을 뽑아 높은 급여를 주고 성인으로 대합니다. 저자는 배포 빈도, 복구 시간과 같은 DORA의 네 지표를 추적하라고 권합니다. 가장 큰 교훈은 영웅적 개인에게 기대는 문화, 수작업 절차, 구두로 전달하는 지식은 10명일 때는 괜찮아도 100명 규모에서는 재앙이 된다는 것입니다. 규모가 커져도 통하는 것은 시스템, 문서, 자동화, 명확한 소유권입니다. 다른 회사를 그대로 따라 하기보다 일관되게 실행하고 중요한 것을 측정하라고 권합니다.

## [The Trap of Excessive AI Use](https://dpereira.substack.com/p/the-trap-of-excessive-ai-use)

"Untrapping Product Teams"의 저자 David Pereira는 AI를 남용하면 더 뛰어나기는커녕 평범해진다고 봅니다. 그가 반대하는 것은 AI가 할 수 있으니 자신은 신경 쓸 필요가 없다는 "모든 것을 자동화하자"는 태도입니다. AI는 속도를 높여 주지만 더 현명하게 해 주지는 않습니다. 우선순위 결정을 AI에 맡기거나, 무엇이 중요한지 스스로 생각하는 대신 제품 요구 사항 문서를 쓰게 하거나, 느리더라도 배워야 할 것을 전부 요약하거나, 실제 조사를 AI가 생성한 판단으로 바꾸는 습관을 경계합니다. 비판적으로 사고하고 사람의 행동을 이해하고 가정에 의문을 제기하는 일은 스스로 맡아야 합니다. 역설적으로 더 많은 사람이 모든 일을 서둘러 AI에 넘길수록 그러지 않는 사람의 가치는 높아집니다.

Pereira는 모든 메시지를 읽고, 생각할 시간을 가지려고 이메일을 직접 쓰고, 책을 끝까지 읽고, 손으로 메모하고, 한 번에 한 가지 일만 하는 "구식" 습관을 경쟁 우위로 봅니다. 그래도 AI는 회의록 초안이나 경쟁 제품 기능 정리처럼 가치가 낮은 작업을 빠르게 처리하고, 다른 대안을 찾아 가정을 검토하고, 대상별로 메시지를 다시 쓰고, 더 빨리 배우도록 여러 실험을 제안하는 데 유용합니다. 그의 원칙은 "AI가 초안을 쓸 수 있지만 결정은 내가 한다"입니다. 작업은 맡기되 책임은 넘기지 말라고 합니다. AI에 결정까지 맡기면 도구 활용을 넘어 책임을 내려놓는 셈입니다.

## [How Google, Amazon, and CrowdStrike Broke Millions of Systems](https://newsletter.techworld-with-milan.com/p/how-google-amazon-and-crowdstrike)

Milan Milanović는 초대형 시스템에서는 아주 단순한 버그도 재앙이 될 수 있음을 보여 주는 사고 세 건을 분석합니다. 2025년 10월에는 us-east-1의 DynamoDB 자동 DNS 관리 시스템에서 경쟁 조건이 생겨 AWS의 서비스 113개가 15시간 동안 영향을 받았습니다. 느려진 DNS Enactor가 오래된 계획을 Route 53에 덮어쓰는 때에 다른 Enactor가 "만료된" 계획을 정리해 DNS 레코드가 모두 삭제됐습니다. 확인 시점과 쓰기 시점이 어긋난 전형적인 TOCTOU 버그입니다. DNS는 약 3시간 만에 복구됐지만 연쇄 장애가 12시간 더 이어졌습니다. 2025년 6월에는 Google Cloud가 약 7시간 중단됐습니다. 모든 API 호출의 관문인 Service Control에 추가된 코드에는 null 검사와 기능 플래그가 없었습니다. 14일 동안 문제가 드러나지 않다가 빈 필드가 있는 정책을 Spanner가 몇 초 만에 전 세계에 복제하면서 장애가 발생했습니다.

세 번째 사고는 2024년 7월에 일어났습니다. Channel File 291 업데이트가 CrowdStrike의 커널 모드 인터프리터에서 배열 범위를 벗어난 읽기를 일으켜 Windows 머신 850만 대가 재부팅을 반복했습니다. 각 머신을 안전 모드에서 수동으로 복구해야 했습니다. 세 사례의 공통점은 안전보다 속도를 우선했고, 단일 장애점의 영향 범위가 지나치게 넓었으며, 자동 복구 장치가 도리어 장애의 원인이 됐다는 것입니다. 저자는 데이터를 원자적으로 기록하고, 복구 과정에 서킷 브레이커와 지터를 적용한 백오프를 추가하고, 카나리 배포로 단계적으로 출시하며, 전 세계로 복제하기 전에 데이터를 검증하고 설정도 코드처럼 테스트하라고 권합니다.

## [The Linux Boot Process: From Power Button to Kernel](https://www.0xkato.xyz/linux-boot/)

이 글은 x86에서 전원 버튼을 누른 때부터 Linux 커널이 실행될 때까지의 부팅 과정을 쉽게 설명합니다. 전통적인 BIOS 흐름을 중심으로 다루며, UEFI나 다른 부트로더는 일부 단계를 건너뛸 수 있습니다. 전원이 들어오면 CPU는 8086 시절부터 있던 16비트 리얼 모드로 리셋됩니다. 이어서 리셋 벡터 `0xFFFFFFF0`로 점프합니다. 펌웨어가 자체 코드로 넘어가는 점프 명령을 마련해 둔 위치입니다. 구형 BIOS는 첫 512바이트 섹터가 `0x55` `0xAA`로 끝나는 디스크를 찾습니다. 현대 UEFI는 파일 시스템을 읽고 더 큰 부팅 프로그램을 로드할 수 있습니다. GRUB 같은 부트로더는 커널을 메모리에 로드하고 setup 헤더를 채운 뒤 setup 프로그램에 제어권을 넘깁니다. 이 프로그램은 세그먼트 레지스터를 정렬하고 스택을 만들고 BSS 영역을 초기화하고, e820 호출로 펌웨어에서 RAM 맵을 받아 예측 가능한 환경을 만듭니다. 그다음 모드를 두 번 전환합니다. 먼저 인터럽트를 끄고 A20 라인을 활성화하고 최소한의 GDT와 IDT를 로드하고 CR0의 PE 비트를 켜 32비트 보호 모드로 들어갑니다. 이어서 CR4의 PAE를 켜고 항등 매핑 페이지 테이블을 만들고 테이블 주소를 CR3에 쓰고 EFER의 LME 비트를 켜 64비트 롱 모드로 들어갑니다.

64비트 모드에서 `extract_kernel` 함수는 gzip, xz, zstd 등으로 압축된 커널을 풉니다. ELF 헤더를 읽어 코드와 데이터를 놓을 위치를 파악하고, 커널이 기본 주소에 없으면 재배치를 적용한 다음 `start_kernel`로 점프합니다. 글은 kASLR도 설명합니다. 압축 해제기는 initrd처럼 보존해야 할 영역을 피하면서 사용 가능한 메모리에서 물리 및 가상 기준 주소를 무작위로 고릅니다. 공격자가 커널의 위치를 추측하기 어려워집니다. 적합한 공간이 없으면 기본 주소로 돌아갑니다. 용어집도 있어 입문자가 읽기 좋습니다.

## [Build System Tradeoffs](https://jyn.dev/build-system-tradeoffs)

Rust 컴파일러의 빌드 시스템을 개발하는 jyn은 복잡한 프로젝트가 고려해야 할 일을 개괄하며 연재를 시작합니다. 방금 빌드한 프로그램을 실행하는 일(`cargo test` 안에서 `cargo build`를 호출하는 통합 테스트 등), 정확한 의존성 추적, 대상 플랫폼용 컴파일러, 표준 라이브러리, 링커가 필요한 교차 컴파일, 동적 링크와 정적 링크 사이의 선택, 캐시를 안전하게 쓰기 위한 조건인 재현 가능한 빌드가 여기에 속합니다. 저자는 설정을 전용 언어에 억지로 맞추는 것이 가장 흔한 실수라고 봅니다. "선언형" 빌드는 환상에 불과하므로 실제 프로그래밍 언어를 사용한 뒤 빌드 그래프를 Ninja 같은 최소한의 형식으로 직렬화하라고 권합니다.

의존성 추적에는 네 가지 접근이 있습니다. 직접 선언하는 방식은 `gcc -M`처럼 컴파일러가 도와줘도 틀리기 쉽습니다. 항상 처음부터 빌드하면 결과는 정확하지만 비용이 큽니다. Bazel, Buck2, Nix 같은 밀폐형(hermetic) 빌드는 선언한 입력만 사용할 수 있게 해 원격 캐시를 활용합니다. Tup, Ekam 같은 추적 방식은 시스템 호출을 추적해 의존성을 자동으로 발견하므로 따로 선언할 필요가 없습니다. 거의 Linux에서만 동작하고 그래프를 미리 알 수 없어 규모가 커지면 어려워집니다. 정확성을 우선하면 언제나 절충이 따릅니다. 저자는 추적과 밀폐형 빌드를 결합하는 방법이 가장 좋아 보이며, 일반 언어로 빌드 규칙을 작성해 그래프로 직렬화하는 방식은 단점이 의외로 적다고 결론짓습니다.

## [How I Use Every Claude Code Feature](https://blog.sshh.io/p/how-i-use-every-claude-code-feature)

Shrivu Shankar는 Claude Code의 거의 모든 기능을 어떻게 쓰는지 정리합니다. 가장 중요한 토대는 에이전트의 "헌법"인 루트의 `CLAUDE.md`입니다. 회사에서는 13KB 정도를 유지하며 엔지니어 30% 이상이 사용하는 도구만 기록합니다. 사용 설명서를 쓰기보다 Claude가 자주 저지르는 실수에 맞춰 보호 장치부터 마련하라고 권합니다. 컨텍스트가 커지므로 `@`로 문서를 포함하지 않고, 금지 사항에는 항상 대안을 제시합니다. 컨텍스트 창이 20만 토큰이어도 제어하기 어려운 `/compact`는 피합니다. 대신 `/clear` 뒤에 직접 만든 `/catchup`을 써서 바뀐 파일을 다시 읽게 하거나, Claude가 진행 상황을 `.md` 파일에 적게 하고 새 세션을 엽니다. 맞춤형 서브에이전트는 컨텍스트를 숨기고 에이전트에 사람의 절차를 강제하므로 사용하지 않습니다. 주 에이전트가 `Task(...)`로 자기 복제본을 만들며, 저자는 이를 "Master-Clone" 아키텍처라고 부릅니다.

기업의 저장소에서는 훅이 중요합니다. 테스트가 통과하지 않으면 커밋을 막고, 동작을 차단하지 않는 제안용 훅도 사용합니다. 파일을 쓰는 중간에 차단하면 에이전트가 혼란을 겪으므로 피합니다. 저자는 Simon Willison과 마찬가지로 Skills가 MCP보다 중요할 수 있다고 봅니다. 개별 프롬프트와 도구 호출 다음 단계인 "스크립트 작성" 계층을 정식으로 갖추기 때문입니다. MCP는 Playwright처럼 상태가 있는 환경에 안전하게 접근하는 통로로 쓰는 편이 좋다고 봅니다. 가장 과소평가된 기능은 GitHub Action입니다. 컨테이너를 완전히 제어할 수 있고 샌드박스가 엄격하며, 전체 로그를 주기적으로 분석해 `CLAUDE.md`와 도구를 개선할 수 있습니다.

## [If you don't tinker, you don't have taste](https://seated.ro/blog/tinkering-a-lost-art)

seatedro는 작은 것을 만지작거리며 개선하는 "tinkering"을 평생 학습의 도구로 소개합니다. 기타, 미술, 무술까지 온갖 것을 해 봤지만 프로그래밍을 이런 식으로 탐구하지는 않았습니다. 늦게 생긴 습관이 이제는 학습 방식의 핵심이 됐고, 더 일찍 시작하지 않은 것이 아쉽다고 합니다. 게임에서 마우스 감도를 몇 시간씩 맞추거나, 좋아한다는 이유만으로 Linux 창 관리자를 며칠씩 설정하거나, 기계식 키보드를 분해해 키캡을 바꾸고 스위치를 시험하는 것이 그 예입니다. 어떤 사람은 목표에 도움이 될 때만 움직이고, 어떤 사람은 "그냥 좋아서" 합니다. 이상적인 것은 둘을 결합하는 것입니다. 저자는 @ludwigABAP의 말을 인용합니다. 이리저리 시도해 보고 버리는 것 자체가 연습이며, 연습은 일시적이고 탐색적이며 자주 이루어져야 합니다.

저자는 GitHub Desktop 대신 명령줄에서 Git을 쓰고 vim 단축키를 아는 것은 드문 재주보다 기본에 가까워야 한다고 봅니다. 균형도 필요합니다. 마지막으로 neovim 설정을 만진 것은 6개월 전입니다. 꼭 필요한 일은 하나도 없었지만 한 주에 처음으로 GLSL 프래그먼트 셰이더, Rust 절차적 매크로, C++ 템플릿, Swift 앱을 작성했고 Helix 편집기도 써 봤습니다. 평범함과 탁월함을 가리는 "안목"은 여러 가지를 시험하고 마음에 드는 것을 남기고 맞지 않는 것을 버릴 때 생깁니다. 매일 관행에 의문을 품고 실험하고 이것저것 망가뜨려 보라는 메시지입니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![10 Key Data Structures We Use Every Day](https://substackcdn.com/image/fetch/$s_!Fxka!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F60f07f90-6f22-4b1f-ab2e-d98e8ccc755a_3000x3900.png)
![IP Address Cheat Sheet Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!Nizo!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fffa24eaf-4fc7-4278-a0df-faddb41c765f_2048x2662.png)
![Which Protocols Run on TCP and UDP](https://substackcdn.com/image/fetch/$s_!ZdF6!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fef416976-ae0f-48f5-86e1-0189c0b9be88_2360x2664.png)

**평가:** *아이고, 마지막 URL을 처리하다가 한도에 걸렸어요. 처음에 2달러(약 5만 2,000동)가 남아 있었는데 URL을 7개밖에 처리하지 못했으니 글 하나에 약 7,500동인 셈이에요. 꽤 비싸네요 :v 결과도 아직 마음에 쏙 들지는 않아요. 영어를 여전히 너무 많이 쓰거든요. 마지막 글을 보면 바로 보여요. 제 AGENTS.md 파일 때문일 수도 있으니 나중에 다듬어 봐야겠어요. 그래도 남은 크레딧을 다 쓰고 무료 도구로 돌아가려던 목적은 이뤘어요 :v 다음 글에서 또 만나요 :D.*

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
