---
title: "Newsletter #14"
date: 2025-04-30
tags: ["AI-Assisted", "Newsletter", "Algorithms", "Data Structures", "Performance", "AI Inference", "Git"]
categories: [ "Newsletter" ]
---

*Newsletter \#14를 즐겨 주세요.*

## [Bloom Filter: A Deep Dive](https://www.kirupa.com/data_structures_algorithms/bloom_filter.htm)

Kirupa Chinnathambi는 수백만 명이 쓰는 소셜 네트워크에서 계정을 만들 때 사용자 이름이 이미 있는지 확인하는 예로 Bloom filter를 설명합니다. 데이터베이스 전체를 훑으면 너무 느리고, 해시 테이블은 메모리를 너무 많이 씁니다. Bloom filter는 요청과 데이터베이스 사이에 놓는 최적화 계층입니다. 원본 데이터 대신 비트 배열에 “지문”만 저장합니다. 각 원소를 k개의 해시 함수에 넣어 각각 배열의 위치를 구한 뒤, 해당 비트를 1로 설정합니다. 조회할 때 비트가 하나라도 0이면 그 원소가 없다고 확신할 수 있습니다. 모두 1이면 원소가 있을 “가능성”이 있으므로 데이터베이스에 다시 확인해야 합니다. 다른 원소들이 우연히 같은 비트를 설정했을 수 있기 때문입니다. 이것이 위양성입니다.

이어서 원소 수 n과 목표 위양성률 p를 바탕으로 적정 비트 배열 크기 m과 해시 함수 수 k를 구하는 공식을 소개합니다. 사용자 이름이 1,000만 개이고 p = 1%라면 약 9,585만 비트(약 12MB)와 해시 함수 7개가 필요합니다. 같은 용도의 해시 테이블에는 160~240MB가 들어 약 13~20배 차이가 납니다. 대신 Bloom filter는 완벽하게 정확한 답을 내는 대신 작은 오차율을 허용합니다. 이 확률적 자료구조를 이해하려는 개발자가 읽기 쉬운 글입니다.

## [Rethinking LLM inference: Why developer AI needs a different approach](https://www.augmentcode.com/blog/rethinking-llm-inference-why-developer-ai-needs-a-different-approach)

Augment Code는 코딩 지원 AI에 저장소 전체의 맥락이 필요하고, 맥락이 10,000토큰을 훨씬 넘어도 제안의 품질이 계속 좋아진다고 봅니다. 채팅 앱은 입력이 약 100토큰이고 출력이 수백 토큰인 반면, 코딩 작업은 맥락이 수천 토큰이지만 출력은 수십 토큰에 그치는 경우가 많습니다. vLLM과 TensorRT-LLM은 그 반대 상황에 최적화돼 있어, 팀은 맥락을 처리하는 속도를 최우선으로 삼았습니다. 토큰을 하나씩 디코딩하면 GPU 연산 능력의 1%도 쓰지 못하는 이유를 짚은 뒤, 토큰 단위로 배치를 묶는 방식을 소개합니다. 디코딩 작업을 다른 요청의 맥락 처리 배치에 함께 넣는 방식으로, 연구 분야에서는 chunked prefill이라 부릅니다. 배치 크기는 메모리 대역폭이 병목인 구간과 FLOPS가 병목인 구간의 경계에 가깝게 정합니다.

사용자가 계속 타이핑할 때 요청을 확실하게 취소하는 등 실제 시스템의 요구 사항도 다룹니다. GPU가 CPU를 기다리지 않게 하는 CUDA Graphs, FP8 양자화, FlashAttention-3, 직접 구현한 CUDA 커널을 통한 커널 융합 등의 최적화도 소개합니다. 그 결과 Llama3 70B에서 입력이 10,000토큰일 때 첫 토큰이 나오기까지 300ms 미만으로 이전보다 3배 빨랐고, H100 GPU 8개에서 초당 약 10건의 요청을 처리했습니다. LLM 추론을 애플리케이션별 특성에 맞춰 최적화해야 하는 이유를 이해하기 좋은 글입니다.

## [Floyd’s Cycle Algorithm: Fraud Detection in Java Systems](https://dzone.com/articles/floyds-cycle-algorithm-fraud-detection-java-systems)

이 글은 Floyd의 사이클 탐지 알고리즘인 “토끼와 거북이”를 은행 시스템의 부정 거래 탐지에 적용하는 예를 보여 줍니다. 계좌는 그래프의 정점으로, 이체는 방향이 있는 간선으로 표현합니다. A → B → C → D → B 같은 순환은 돈의 출처를 숨기는 자금 세탁에서 흔히 보이는 신호입니다. 느린 포인터는 한 칸, 빠른 포인터는 두 칸씩 움직이고 두 포인터가 만나면 사이클이 있습니다. Java 구현에는 HashMap 기반 인접 리스트로 이체 그래프를 저장하는 클래스, 사이클 탐지 클래스, 예제 데이터로 시험하는 클래스가 있습니다.

이 방법은 단순하고 빠르며 추가 메모리를 거의 쓰지 않아 실시간 거래 모니터링에 알맞습니다. 다만 Floyd는 각 정점에서 다음 간선 하나만 따라갑니다. 나가는 간선이 여럿이고 사이클이 얽힌 그래프에서는 시작점 하나당 한 갈래만 검사하고 다른 갈래의 사이클을 놓칠 수 있어, 깊이 우선 탐색(DFS)이 더 적합합니다. 순환 이체 자체도 추가 분석이 필요한 신호일 뿐 부정 거래를 입증하지는 않습니다. 글은 네트워크 라우팅 루프 탐지, DNA 패턴 분석, AI/ML, 블록체인 등 다른 활용 분야도 훑습니다.

## [Succinct data structures](https://blog.startifact.com/posts/succinct/)

Martijn Faassen은 처음 알고 나서 놀랐다는 압축형 자료구조(succinct data structures)를 소개합니다. 데이터 압축처럼 정보를 아주 작게 저장하지만, 압축을 풀지 않고도 그 상태로 직접 질의할 수 있습니다. 기반은 특정 위치 앞에 있는 1의 수를 세는 rank와 n번째 1의 위치를 찾는 select를 상수 시간에, 매우 적은 추가 메모리로 지원하는 비트 벡터입니다. Wavelet matrix는 DNA 문자열이나 256바이트 문자 집합을 쓰는 텍스트처럼 기호가 둘보다 많은 경우에도 rank와 select를 지원합니다. FM-index는 텍스트를 작게 저장하면서 부분 패턴의 개수와 위치를 효율적으로 찾을 수 있어 생물정보학에 유용합니다. 균형 괄호 자료구조는 여러 포인터 대신 노드당 2비트로 트리를 나타내면서도 부모, 자식, 형제 노드로 이동할 수 있습니다.

저자는 XML 처리 예에서 균형 괄호 트리와 희소 비트 벡터를 결합해 특정 태그를 가진 노드로 바로 이동합니다. 컴파일러의 AST 저장에도 활용할 수 있다고 봅니다. 성능이 높고 오버헤드가 아주 낮은 `vers`, 희소 자료구조를 구현한 `sucds`, `fm-index` 등 Rust 라이브러리도 소개합니다. 아직 널리 쓰이지는 않지만, 메모리를 아끼면 성능이 좋아지는 경우가 많아 가능성이 크다고 봅니다.

## [The art of engineering team focus: less is more](https://github.com/resources/insights/engineering-team-focus)

GitHub Resources의 이 글은 엔지니어링 팀이 더 많이 배포하려면 동시에 진행하는 일이 줄어야 한다는, 직관과 반대되는 관점을 제시합니다. 저자에 따르면 일을 출시해서 쓰는 사람이 생겨야 비로소 가치가 생깁니다. 그러나 관리자는 거절하기 어려워 여러 일에 인력을 나눠 배치한 뒤 모든 일이 진행 중이라고 착각하기 쉽습니다. 팀이 하는 일을 전부 드러내 실제 역량을 파악하고 일부 작업을 중단하는 것이 해결책입니다. 일을 1~2주 단위로 나누면 동기를 유지하고 코드 리뷰가 쉬워지며 배포 위험을 줄이고 방향을 바꾸기 쉽습니다. 진행 중인 작업 수도 제한해야 합니다. 맥락을 한 번 전환하면 집중력을 되찾기까지 최대 23분이 걸리며, 오류가 늘고 의욕도 줄어들 수 있습니다.

저자는 “최대한 집중 투입”하라고도 권합니다. 가장 중요한 일에 서로 방해가 되기 직전까지 가능한 한 많은 개발자를 투입한 뒤 다음 일로 넘어갑니다. 마지막으로 예상 밖의 일을 위해 전체 역량의 약 20%를 여유로 남깁니다. 수용량을 꽉 채운 도로가 주차장이나 다름없다는 비유입니다. 여유가 있는 팀은 더 창의적이고 오래 꾸준히 일하며 생산성도 높습니다. 집중이 생산성의 핵심인 이유를 이해하려는 개발자와 팀 리더에게 모두 유용합니다.

## [Performance optimization, and how to do it wrong](https://genna.win/blog/convolution-simd/)

Rust로 작성한 머신러닝 라이브러리 burn의 기여자인 저자는 SIMD 명령어로 CPU의 직접 합성곱을 최적화한 과정을 소개합니다. 논문에 나온 최적의 루프 순서와 레지스터 블로킹을 적용했는데 새 버전이 두 배 넘게 느려졌습니다. cargo-flamegraph, samply, AMD μProf 같은 프로파일러로도 이유를 찾지 못해 코드를 줄여 가며 범위를 좁혔습니다. 원인은 레지스터 스필(x86 CPU에는 보통 SIMD 레지스터가 16개뿐입니다)과 핫 루프 안의 과도한 분기였습니다. 대부분의 픽셀을 분기 없이 처리하는 루프와 경계 픽셀용 루프로 나누고, 컴파일 시 단형화를 이용해 패딩이 없거나 스트라이드가 1인 흔한 경우의 불필요한 분기를 제거했습니다.

가장 뜻밖의 문제는 컴파일러에서 나왔습니다. 분기를 추가하자 가장 바깥쪽 함수가 Rust의 인라인 크기 한도를 넘어 SIMD 명령을 인라인하지 못했고, 성능이 다시 떨어졌습니다. 최상위 함수에도 `#[inline(always)]`를 붙이자 해결됐습니다. 성능을 최적화하려면 꼼꼼히 측정하고 하드웨어를 이해하며, 때로는 컴파일러와 씨름해야 한다는 실전 교훈입니다.

## [Supercharging Discord Mobile: Our Journey to a Faster App](https://discord.com/blog/supercharging-discord-mobile-our-journey-to-a-faster-app)

Discord는 React Native 기반 모바일 앱의 성능 개선을 소개합니다. 특히 서버에 많이 가입한 사용자가 대상입니다. 서버 목록을 가상화해 보이는 항목만 메모리에 두도록 다시 만들자 서버가 100개를 넘는 사용자의 시작 시 메모리 사용량이 14%, 시작 시간이 10% 줄었습니다. 기존부터 네이티브로 구현한 메시지 목록에서는 컴포넌트를 재사용하고, 자주 쓰지 않는 요소는 늦게 로드하며, 자주 나오는 요소는 재사용 풀에 미리 채웠습니다. 그 결과 느린 프레임이 최대 60%, 메모리 사용량이 약 12% 줄었습니다. Android에서는 이모지 선택기를 네이티브 코드로 전부 다시 구현해 저사양 기기에서 스크롤할 때 빈 프레임이 생기던 문제를 없앴습니다. 움직이는 이모지는 GIF에서 WebP로 바꿔 초당 60프레임을 구현했습니다.

채널 목록에는 저가형 Android에서 콘텐츠가 자주 비어 보이던 Shopify의 FlashList 대신 자체 FastList를 다시 사용했습니다. Android의 네이티브 RecyclerView를 바탕으로 FastestList도 만들었습니다. iOS 사진 선택기는 고화질 이미지가 나올 때까지 저해상도 썸네일을 표시하고 미리 보기를 256x256으로 바꿔 PhotoKit 캐시를 활용하면서 대기 시간을 4.5초 줄였습니다. Discord는 2025년에 React Native의 New Architecture를 켜고, static Hermes를 시험하며, 핵심 로직을 Rust로 옮길 계획입니다.

## [Git without a forge](https://www.chiark.greenend.org.uk/~sgtatham/quasiblog/git-no-forge/)

PuTTY를 만든 Simon Tatham은 GitHub나 GitLab 같은 포지 대신 개인 서버의 bare Git 저장소에 프로젝트를 두는 이유를 설명합니다. 경영진이 바뀔 수 있는 대기업보다 아는 사람이 운영하는 서버를 믿고, 포지 소프트웨어를 직접 관리하는 데 힘을 들이고 싶지 않습니다. 포지가 이슈 추적과 풀 리퀘스트 절차를 정해 주는 것도 싫고, 기여자에게 계정을 하나 더 만들게 하고 싶지도 않습니다. 플랫폼에 묶여 토론 기록을 잃지 않고 떠나기 어려워질까 우려합니다. 일부는 단순히 습관 때문이라는 점도 솔직하게 인정합니다.

패치를 보내는 방법을 선호 순서대로 나열합니다. 저장소 URL과 브랜치 이름을 보내기(포지 없이 풀 리퀘스트를 보내는 것과 비슷합니다), 새 커밋만 담은 git bundle 보내기, `git format-patch`로 만든 파일 보내기, 커밋 정보가 없는 일반 diff 보내기, 마지막으로 유지보수자가 메일을 하나씩 수합해야 하는 `git send-email`입니다. 공개 기여 내역으로 새 기여자가 프로젝트 문화를 파악할 수 있는 등 포지의 이점도 인정하지만, 갈아탈 만큼 크지는 않다고 봅니다. 토론을 Git 저장소와 명확히 분리하는 가벼운 분산형 도구라면 사용할 가능성을 열어 둡니다.

## [40 Thoughts On Turning 40](https://newsletter.pathlesspath.com/p/40-thoughts-on-turning-40-287)

『The Pathless Path』의 저자 Paul Millerd는 40세가 되며 변화, 일, 돈, 관계, 아버지가 되는 일, 행복에 관해 떠오른 생각 40가지를 적습니다. 성공적인 경력을 떠나 불확실한 길을 택한 일을 30대의 가장 중요한 결정으로 꼽습니다. 진짜 변화는 결정적인 한순간에 오지 않고 느리고 복잡하게 진행된다고 강조합니다. 일에서는 경제적 자유를 얻어 일에서 벗어나려는 생각이 잘못됐다고 봅니다. 일을 피하는 대신, 하는 동안에도 돌아볼 때도 만족스러운 “좋은 일”을 찾아 기존의 일에 대한 관점을 넘어설 수 있습니다. 자영업이나 프리랜서를 적어도 1년은 해 보라고 권합니다. 일을 그만두고 수입이 크게 줄자 자신이 실제로 중요하게 여기는 게 무엇인지 깨달았다고 합니다.

삶에 관해서는 배우자를 만난 행운을 이야기하고, 아직 인연을 찾는 사람에게 포기하지 말라고 권하며, 아버지가 된 일이 자신을 가장 겸손하게 만든 경험이라고 말합니다. 마지막에서는 뉴스를 따라간다고 더 행복해지지 않으며, 깊이 쉬는 것도 길러야 할 기술이고, “덜 하기”가 교착 상태를 푸는 방법으로 과소평가된다고 짚습니다. 글쓰기는 가장 강력한 행동 중 하나지만, 자신이 진짜 원하는 것을 드러낼 수도 있습니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![A Cheatsheet on Comparing Key-Value Stores](https://substack-post-media.s3.amazonaws.com/public/images/f7fc4f19-ebd8-45a0-9398-469805bb4a26_1280x1532.gif)
![A Handy Cheatsheet for the Most Popular Cloud Services](https://substack-post-media.s3.amazonaws.com/public/images/16fe4308-ed47-451f-a852-c476ecfb4167_1280x1977.jpeg)
![Which Database Should I Use on AWS?](https://substack-post-media.s3.amazonaws.com/public/images/89a09e07-6548-4c12-87c6-0486c6177ea7_1308x1536.jpeg)

## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[What Is the Most Popular Open-Source AI Stack?](https://www.youtube.com/watch?v=hFURlsMwU7c)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었으며, 2026년 11월 9일에 Codex와 GPT 6.1 Sol로 검토 및 수정하고, 2026년 11월 16일에 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
