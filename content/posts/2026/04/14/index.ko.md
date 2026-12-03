---
title: "Newsletter #95"
date: 2026-04-14
tags: ["AI-Assisted", "Newsletter", "Claude Code", "System Design", "Performance", "AI", "Go"]
categories: ["Newsletter"]
---

*Newsletter #95를 즐겨 주세요.*

## [12 Claude Code Features Every Engineer Should Know: Subagents, CLAUDE.md, Checkpoints, MCP, and more](https://www.youtube.com/watch?v=E4fzxVMOav4)

ByteByteAI 채널의 동영상은 명령줄에서 실행되는 AI 코딩 도구 Claude Code를 사용할 때 엔지니어라면 알아둘 기능 12가지를 살펴봅니다. 특히 눈에 띄는 기능은 서브에이전트(Subagents)입니다. 복잡한 작업을 작은 단위로 나누고 별도의 에이전트가 병렬로 처리하도록 해 작업 속도를 높이고 메인 세션의 컨텍스트를 간결하게 유지할 수 있습니다. CLAUDE.md 파일은 프로젝트 안내서 역할을 합니다. 아키텍처, 코딩 관례, 팀 자체 규칙을 기록해 Claude가 처음부터 맥락을 제대로 파악하도록 돕습니다.

체크포인트(Checkpoints)는 작업 진행 상태를 기록합니다. AI가 잘못된 방향으로 가면 직접 수정하는 대신 이전 상태로 돌아갈 수 있습니다. MCP(Model Context Protocol) 연동은 외부 데이터베이스, API, 기타 개발 도구에 연결해 Claude Code의 기능을 확장합니다. 입문자뿐 아니라 이미 Claude Code를 쓰면서 더 효율적으로 활용하고 싶은 사람에게도 맞는 동영상입니다.

## [Quantization from the ground up](https://ngrok.com/blog/quantization)

ngrok의 Sam Rose는 대규모 언어 모델을 압축해 크기를 약 4분의 1로 줄이고 속도를 두 배로 높이면서 정확도는 약 5~10%만 잃는 양자화(quantization) 기법을 기초부터 설명합니다. 글은 먼저 모델이 왜 그렇게 “무거운지” 살펴봅니다. Qwen3-Coder-Next처럼 매개변수가 800억 개인 모델은 약 159GB를 차지합니다. 각 매개변수를 보통 많은 비트를 쓰는 부동소수점 수로 저장하기 때문입니다. 다행히 매개변수 대부분이 0에 매우 가까워 정보를 크게 잃지 않으면서 더 적은 비트로 표현할 수 있습니다.

저자는 두 양자화 방식을 비교합니다. 대칭 양자화는 단순하지만 데이터 분포가 한쪽으로 치우치면 값의 범위를 낭비합니다. 비대칭 양자화는 제로 오프셋을 추가해 평균 오차를 약 18%에서 8.5%로 줄입니다. 실제로는 매개변수를 32~256개 값으로 이루어진 블록으로 나눠 이상치가 모델 전체를 망가뜨리지 않고 해당 블록에만 영향을 주게 합니다. 압축 후 품질은 perplexity, KL divergence, GPQA Diamond 문제 모음으로 측정합니다. 8비트는 품질 저하가 거의 없고, 4비트는 약 5~10% 저하되며, 2비트는 품질이 눈에 띄게 떨어집니다. 그 대신 추론 속도는 크게 올라갑니다. M1 Max에서 4비트 모델을 쓰니 초당 19.45토큰에서 43.32토큰으로 빨라졌습니다.

## [JPEG compression](https://www.sophielwang.com/blog/jpeg)

Sophie Wang은 여러 인터랙티브 그림을 곁들여 JPEG 이미지 압축 알고리즘이 인간 시각의 특성과 이미지의 자연스럽고 “부드러운” 구조를 어떻게 활용하는지 설명합니다. 사람의 눈은 색차(chrominance)보다 밝기(luminance)에 훨씬 민감합니다. 그래서 먼저 RGB 이미지를 YCbCr로 변환해 두 성분을 분리합니다. 다음으로 색차 서브샘플링(chroma subsampling)을 적용해 서로 이웃한 픽셀들이 색상 값을 공유하게 합니다. 그래도 복원된 이미지는 원본과 거의 차이가 없습니다.

다음으로 8×8 픽셀 블록마다 이산 코사인 변환(DCT, Discrete Cosine Transform)을 적용해 여러 코사인 파형의 조합으로 바꿉니다. 이 단계 자체로 값의 개수가 줄지는 않지만, 신호 대부분이 저주파 계수 몇 개에 모이고 고주파 계수는 대개 0에 가까워집니다. 양자화 단계에서 각 계수를 양자화 표의 해당 값으로 나누고 반올림하면, 사람의 눈으로 알아보기 어려운 세부 묘사에 해당하는 고주파 계수 상당수가 0이 됩니다. 마지막으로 계수를 지그재그로 훑어 0을 한데 모으고 엔트로피 부호화로 작은 파일을 만듭니다. 압축을 풀 때는 이 과정을 역순으로 진행해 이미지를 복원합니다.

## [What 81,000 people want from AI](https://www.anthropic.com/features/81k-interviews)

Anthropic은 역대 최대 규모의 다국어 정성 연구를 공개했습니다. Claude의 한 버전에 인터뷰를 맡겨 159개국에서 70개 언어로 자발적으로 참여한 Claude 사용자 80,508명에게 AI에 대한 기대와 우려를 물었습니다. 주요 메시지는 사람들이 AI로 일을 더 빨리 하는 데 그치지 않고 더 나은 삶을 살고 싶어 한다는 것입니다. 가장 많이 언급된 바람은 직업적 성취(19%), 자기 계발(14%), 생활 관리(14%), 더 많은 자유 시간(11%)이었습니다. 생산성을 높이고 싶다는 바람 뒤에는 더 깊은 열망이 있는 경우가 많습니다. 이메일을 자동화하고 싶은 것은 실제로 가족과 함께할 시간을 더 확보하기 위해서입니다.

참가자의 81%는 AI가 목표에 가까워지는 데 도움이 됐다고 답했습니다. 주로 생산성 향상(32%), 함께 생각하는 파트너 역할(17%), 학습(10%) 덕분이었습니다. 한편 참가자 한 명은 평균 2.3개의 우려를 제기했습니다. 신뢰성(27%), 일자리 상실(22%), 자율성 상실(22%), 인지 능력 저하(16%), 거버넌스 체계 부족(15%) 등이었습니다. 같은 사람 안에서 이점과 위험에 대한 인식이 함께 나타나는 경우가 많습니다. AI의 정서적 지원을 높게 평가하는 사람은 의존하게 될까 걱정할 가능성도 세 배 높았습니다. 저소득 지역의 사용자는 더 낙관적이고 AI를 기회로 봤으며, 부유한 지역에서는 복잡한 일상을 관리하는 데 관심이 모였습니다.

## ~~[Scaling a Monolith to 1M LOC: 113 Pragmatic Lessons from Tech Lead to CTO](https://www.semicolonandsons.com/articles/scaling-a-monolith-to-1m-loc-113-pragmatic-lessons-from-tech-lead-to-cto)~~

이 글은 저자가 테크 리드에서 CTO가 되기까지 모놀리스의 코드 규모를 100만 줄로 키우며 얻은 실전 교훈 113가지를 정리합니다. 글을 관통하는 메시지는 개별적인 소규모 최적화보다 아키텍처 결정이 훨씬 중요하다는 것입니다. 캐시를 서둘러 추가하는 대신 비효율적인 데이터베이스 쿼리나 누락된 인덱스처럼 근본 원인을 해결하세요. 오래 걸리는 쿼리 하나만으로도 시스템 전체의 성능이 절반으로 떨어질 수 있습니다. 모니터링과 관측 가능성은 시스템의 핵심 요소로 다뤄야 합니다. 성능, N+1 쿼리, 캐시가 찬 정도를 감시하는 경보를 설정하고, 오류 추적에는 모든 경보를 처리하는 “인박스 제로”를 목표로 삼습니다.

프런트엔드와 백엔드를 분리하고 여러 단계를 병렬로 실행하며 적합한 도구를 쓰면 2분 미만으로 배포할 수 있습니다. 오류를 일찍 찾아 고칠 수 있어 위험도 크게 줄어듭니다. 보안과 관련해서 저자는 일반론적인 해법을 적용하는 대신 계정 탈취, 스팸, DDoS처럼 구체적인 위협 모델에서 출발하라고 권합니다. 마지막으로 사람도 기술만큼 중요합니다. 서로에게 책임을 떠넘기는 문화를 피하고, 기대하는 바를 명확히 하며, 팀 전체가 심리적으로 안전하다고 느끼는 환경을 만듭니다.

## [Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps)

Anthropic의 엔지니어링 팀은 AI 에이전트가 긴 작업을 할 때 드러나는 두 가지 약점을 다룹니다. 컨텍스트 창이 차면서 모델이 일관성을 잃고 자신의 결과물을 과대평가하기 쉽다는 점입니다. 해법은 GAN에서 영감을 얻은 멀티에이전트 하네스입니다. Planner는 짧은 요구 사항을 상세한 명세로 확장하고, Generator는 결과물을 만들며, Evaluator는 독립적으로 채점해 피드백을 돌려줍니다. 프런트엔드 디자인처럼 주관적인 작업에서는 “보기 좋은가?”처럼 모호하게 묻는 대신 구체적인 평가 기준을 세우고, Generator와 Evaluator가 5~15회 반복하게 합니다. 때로는 시각적 스타일을 완전히 바꾸기도 합니다.

팀의 실험에서는 컨텍스트를 압축하는 것보다 인수인계 문서와 함께 새 세션을 시작하는 편이 효과적이었습니다. 특히 모델이 남은 컨텍스트가 부족하다고 생각해 서둘러 작업을 끝내는 “context anxiety”를 보일 때 그랬습니다. Opus 4.5로 게임 제작 도구를 만드는 예에서 단일 에이전트는 9달러와 20분을 쓰고도 결함 있는 결과물을 내놓았습니다. 전체 하네스를 사용하자 200달러와 6시간이 들었지만 실제로 작동하는 애플리케이션이 나왔습니다. 모델이 업그레이드될 때마다 하네스를 재검토하는 것도 중요합니다. 한때 꼭 필요했던 구성 요소가 불필요한 부담이 될 수 있기 때문입니다.

## [Why I Vibe in Go, Not Rust or Python](https://lifelog.my/episode/why-i-vibe-in-go-not-rust-or-python)

저자는 AI로 코딩하는 바이브 코딩을 할 때 Rust나 Python 대신 Go를 선택하는 이유를 설명합니다. AI가 만든 코드와 프로덕션 환경 사이에는 여러 검증 단계가 필요하다고 봅니다. Go는 컴파일러, 타입 시스템, 명시적 오류 처리, 언어가 강제하는 단순성, 사람의 판단이라는 다섯 가지를 제공합니다. Python의 타입 힌트는 선택 사항이라 컴파일 시점에 검사하는 단계가 없습니다. AI가 매일 코드 수천 줄을 작성하면 구조적인 오류는 실행 시점에야 드러나며, 심지어 프로덕션에서 처음 발견될 수도 있습니다.

반면 Rust는 정확성을 잘 보장하지만, borrow checker와 라이프타임으로 인해 사람이 아키텍처 결정이나 비즈니스 문제가 아니라 언어 자체가 만든 문제에 주의를 쏟아야 합니다. Go는 컴파일 시점의 검사와 단순성 사이에서 균형을 이룹니다. 호환성 보장 덕분에 2024년에 작성한 코드도 2026년에 컴파일할 수 있으며, 배포할 때는 Python처럼 복잡한 Docker 환경을 구성할 필요 없이 바이너리 파일 하나만 있으면 됩니다.

## [The gold standard of optimization: A look under the hood of RollerCoaster Tycoon](https://larstofus.com/2026/03/22/the-gold-standard-of-optimization-a-look-under-the-hood-of-rollercoaster-tycoon/)

Chris Sawyer는 RollerCoaster Tycoon을 거의 전부 어셈블리로 작성했습니다. 당시 C나 C++보다 성능을 세밀하게 제어할 수 있었던 저수준 언어입니다. 이 게임은 지금도 게임 프로그래밍 최적화의 모범으로 꼽힙니다. 글은 성능이 낮은 하드웨어에서 방문객 수천 명이 있는 공원 전체를 시뮬레이션할 수 있었던 기법을 분석합니다. 모든 값에 같은 데이터 타입을 쓰는 대신 예상 최댓값을 담을 만큼만 크기를 할당했습니다. 예를 들어 서로 다른 금전 값에 각기 다른 데이터 타입을 써서 메모리를 아꼈습니다.

코드에서는 2의 거듭제곱으로 곱하거나 나누는 연산을 비트 시프트로 대체합니다. 특히 게임의 공식 자체가 이 기법을 활용하도록 설계됐다는 점이 눈에 띕니다. 오늘날에는 보기 드문 프로그래머와 디자이너의 협업 수준입니다. 알고리즘 측면에서 방문객은 똑똑하게 길을 찾지 않고 놀이기구를 만날 때까지 반쯤 무작위로 돌아다닙니다. 방문객 사이의 충돌 감지도 아예 생략합니다. 수천 명이 같은 칸에 서 있을 수 있고, 너무 붐비면 만족도 지표만 떨어집니다.

## [Queueing Requests Queues Your Capacity Problems, Too](https://pushtoprod.substack.com/p/queueing-requests-queues-your-capacity-problems-too)

이 글은 큐가 처리 용량 문제를 해결하지 못하고 가리기만 하는 경우가 많다고 지적합니다. 예를 들어 초당 요청 1,000건을 처리하는 시스템에 두 배의 트래픽이 들어오면 1시간 만에 360만 건이 밀립니다. 서버가 각 요청을 처리하는 데 여전히 1초밖에 안 걸려도 사용자는 약 60분을 기다려야 합니다. 사용자가 체감하는 지연 시간에는 대기열에 머문 시간이 포함되지만 서버에서 측정한 지연에는 포함되지 않습니다. 그래서 고객이 심각한 지연을 겪는 동안에도 모니터링 대시보드에는 여전히 “정상”으로 표시됩니다.

대기열의 수학은 냉혹합니다. 1시간 동안 처리 용량을 10%만 초과해도 요청 360,000건이 쌓이고 지연은 6분 늘어납니다. 부족한 처리량이 시간에 비례해 누적되기 때문입니다. 무작위나 가중치 기반으로 대기 순서를 바꿔도 요청 사이에 지연을 재분배할 뿐인 제로섬 게임입니다. 실제로 효과가 있는 유일한 방법은 처리 용량을 늘리는 것입니다. 용량을 50% 늘리면 위기 상황에서 생긴 대기열이 약 1시간 만에 비지만 10% 늘리면 9시간이나 걸립니다.

## [7 More Common Mistakes in Architecture Diagrams](https://www.ilograph.com/blog/posts/more-common-diagram-mistakes/)

Ilograph는 시스템 아키텍처 다이어그램을 이해하기 어렵게 만드는 흔한 실수 일곱 가지를 나열합니다. 첫째, 리소스에 라벨을 붙이지 않는 것입니다. 아이콘이 있어도 각 구성 요소의 유형과 의미를 설명하는 이름을 함께 적어야 합니다. 둘째, 다른 리소스와 연결되지 않은 구성 요소를 고립시켜 관계를 보여 주는 다이어그램의 목적을 놓치는 것입니다. 셋째, 전체 다이어그램 하나를 지나치게 크게 만드는 것입니다. 이야기 하나가 일관되게 드러나도록 초점이 뚜렷한 여러 관점으로 나누는 편이 좋습니다.

넷째는 실제 양방향 상호작용을 반영하지 못하고 단순한 직선 흐름으로 동작을 그리는 “컨베이어 벨트 증후군”입니다. 이때는 시퀀스 다이어그램을 사용하는 편이 좋습니다. 다섯째는 주의를 분산시키기만 하는 무의미한 애니메이션입니다. 여섯째는 중간 리소스가 노드 사이의 실제 연결을 가리는 “팬 트랩”입니다. 마지막으로 저자는 AI가 그린 다이어그램에 주의하라고 말합니다. 아직 모호하고, 정보를 지어내기 쉬우며, 어떤 세부 내용을 남기거나 생략해야 할지 제대로 판단하지 못합니다.

## [How to Do AI-Assisted Engineering](https://newsletter.eng-leadership.com/p/how-to-do-ai-assisted-engineering)

이 글은 경험 많은 엔지니어와 기술 리더 15명이 AI로 효율적으로 코딩하는 방법에 관해 공유한 내용을 정리합니다. 공통적으로 두드러진 점은 코드를 쓰기 전에 충분히 설계한다는 것입니다. AI가 구현을 맡으면 병목이 설계 단계로 옮겨가므로 여기에 시간을 써야 합니다. 매번 즉흥적으로 프롬프트를 쓰는 대신 능숙한 엔지니어는 재사용 가능한 작업 흐름, 템플릿, 프로젝트 표준과 기대 사항을 기록한 CLAUDE.md를 갖춘 체계적인 절차를 마련합니다.

책임 분리 원칙도 강조합니다. 코드 생성과 검증을 나누고, 여러 전문 에이전트가 보안, 성능, 정확성 등 서로 다른 관점에서 리뷰하게 합니다. 병합이나 배포처럼 중요한 단계는 사람이 결정합니다. AI의 첫 결과물은 완성품이 아니라 초안이므로 여러 관점에서 반복해서 검토해야 합니다.

### Bonus

**이미지:**
![Load Balancer vs API Gateway](https://substackcdn.com/image/fetch/$s_!YJG0!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fd3e5a12b-4237-4661-b090-d518a6da7f20_2508x3000.png)
![REST vs gRPC](https://substackcdn.com/image/fetch/$s_!LrVm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7a20a0cb-3142-4c32-b772-f002f1a288fd_2880x3862.jpeg)
![Session-Based vs JWT-Based Authentication](https://substackcdn.com/image/fetch/$s_!6SID!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F14a25337-0104-4c6c-b91a-3a2cd6afd6e4_2508x3000.png)
![A Cheat Sheet on The Most-Used Linux Commands](https://substackcdn.com/image/fetch/$s_!LuLK!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fa8dd9e12-2979-4040-a138-08723094b8cf_2536x3436.jpeg)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
