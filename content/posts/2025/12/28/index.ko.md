---
title: "Newsletter #75"
date: 2025-12-28
tags: ["AI-Assisted", "Newsletter", "System Design", "Microservices", "Linux", "Load Balancing", "High Availability"]
categories: ["Newsletter"]
---

*Newsletter #75를 즐겨 주세요.*

## [Front-End vs. Back-End vs. System Design – What's the Difference in Interviews?](https://designgurus.substack.com/p/front-end-vs-back-end-vs-system-design)

프런트엔드, 백엔드, 시스템 설계 면접은 서로 다른 역량을 평가하므로 각각 준비 전략이 필요합니다. 프런트엔드 면접은 클라이언트 측의 HTML, CSS, JavaScript와 React 같은 프레임워크를 다룹니다. 복잡한 알고리즘보다는 반응형 디자인, CSS 우선순위, 브라우저 렌더링, JavaScript 비동기 처리, 로딩 시간 최적화 같은 분야 지식에 무게를 둡니다. 백엔드 면접은 더 전통적입니다. 자료구조와 LeetCode 유형 알고리즘 문제, 복잡도 분석뿐 아니라 API, 데이터베이스(SQL과 NoSQL, 인덱스, 스키마 설계), 캐시, 메시지 큐를 알아야 합니다. 시스템 설계 면접은 전체 그림을 봅니다. 확장 가능하고 신뢰할 수 있으며 유지보수하기 쉬운 실제 시스템을 처음부터 설계할 수 있는지 평가합니다.

저자는 집을 짓는 일에 비유합니다. 프런트엔드는 방의 모습과 느낌을 정하는 인테리어 설계, 백엔드는 집이 튼튼하게 서 있고 제대로 기능하도록 하는 구조와 기초에 가깝습니다. 시스템 설계는 집, 도로, 편의시설을 어디에 둘지 정하는 주거 단지 전체의 설계와 비슷합니다. 프런트엔드를 준비하려면 작은 프로젝트를 몇 개 만들고 브라우저와 HTTP의 기본을 복습합니다. 백엔드에서는 알고리즘 연습과 데이터베이스에 대한 탄탄한 이해가 여전히 중심입니다.

## [Why Starting with Microservices Can Be Your Biggest Architectural Mistake](https://designgurus.substack.com/p/why-starting-with-microservices-can)

마이크로서비스를 표준처럼 여기지만, 새 프로젝트를 마이크로서비스로 시작하면 흔히 큰 비용을 치릅니다. 엔지니어 5,000명에게 맞는 방식이 다섯 명짜리 팀에는 독이 되기 쉽습니다. 핵심 조언은 ‘모놀리스부터’입니다. 모놀리스의 강점은 단순함입니다. 모든 소스 코드가 한곳에 있고 한 번에 배포하며, 같은 메모리 공간을 쓰므로 함수 호출이 즉시 이루어집니다. 마이크로서비스에는 세 가지 문제가 따라옵니다. 네트워크를 신뢰할 수 없어 함수 호출이 재시도와 타임아웃을 다뤄야 하는 분산 시스템 문제가 됩니다. 서비스마다 데이터베이스가 따로 있어 테이블을 직접 JOIN할 수 없고, 코드에서 데이터를 합쳐야 합니다. 서비스가 10개면 빌드 파이프라인도 10개, 모니터링할 서버도 10개, 뒤질 로그 위치도 10곳입니다.

초기에는 시스템을 어떻게 나눌지도 알기 어렵습니다. 모놀리스는 디렉터리 사이에서 파일을 옮겨 리팩터링할 수 있지만, 마이크로서비스에서는 API 계약을 바꾸고 데이터베이스를 이전하고 여러 배포를 조율해야 합니다. 중간 해법은 모듈형 모놀리스입니다. 하나의 코드베이스를 `/src/users`, `/src/orders` 같은 모듈로 정리하면서 같은 런타임에서 실행합니다. 마이크로서비스와 비슷하게 경계는 명확하면서 운영 부담은 적습니다. 팀이 약 100명으로 커졌거나, 기능마다 확장 요구가 다르거나, 여러 기술이 필요할 때 마이크로서비스 전환을 고려합니다. 필요가 실제로 드러날 때까지 최적화를 미룹니다.

## [The Linux kernel is just a program](https://serversfor.dev/linux-inside-out/the-linux-kernel-is-just-a-program/)

이 글은 흔히 신비한 블랙박스로 여겨지는 Linux 커널을 실제 실험을 통해 설명합니다. 커널은 하드웨어를 편리하고 안전하게 쓸 수 있는 추상화 계층입니다. 일관된 API로 하드웨어와 상호작용하게 하고, 프로그램의 CPU·메모리·자원 사용을 관리하며 접근 권한을 제어합니다. 컴퓨터의 런타임이라고 보면 가장 가깝습니다. 대부분의 배포판에서 커널은 `/boot` 안의 `vmlinuz-…` 같은 몇 MB짜리 압축 파일입니다.

저자가 파일을 복사해 QEMU에서 실행하자 커널은 약 2초 만에 부팅한 뒤 패닉을 일으켰습니다. init 프로그램에 제어를 넘기는 데 필요한 루트 파일 시스템을 찾지 못했으므로 정상적인 결과입니다. 다음으로 Go로 간단한 init 프로그램을 만들고 최소한의 initramfs에 넣어 다시 부팅했습니다. 이번에는 커널이 PID 1로 Go 프로그램을 실행했습니다. 이 실험에서 몇 가지 개념을 배울 수 있습니다. Linux 배포판은 커널에 프로그램과 설정 파일을 더한 것입니다. 프로세스는 실행 중인 프로그램이고 PID는 그 식별자입니다. init은 다른 프로그램을 시작하는 첫 프로세스이며, 부팅을 마친 커널이 제어를 넘기는 사용자 공간의 첫 프로그램입니다. 이 실습으로 Linux가 동작하는 방식을 머릿속에 그릴 수 있습니다.

## [Why Your Load Balancer is the Bottleneck (and How to Fix It)](https://designgurus.substack.com/p/dont-let-your-load-balancer-crash)

분산 시스템에는 역설이 있습니다. 앱 서버에 트래픽을 고르게 나누려고 넣은 로드 밸런서가 제품이 크게 성장하면 병목이 됩니다. 앱 서버는 정상이고 데이터베이스도 한가한데, 사용자는 사이트가 느리거나 접속할 수 없다고 불평합니다. 저자는 이 지점에서 주니어 개발자와 시니어 아키텍트가 갈린다고 봅니다. 로드 밸런서를 추가하는 법은 잘 알려져 있지만, 로드 밸런서 자체가 문제일 때 어떻게 해야 하는지 아는 사람은 드뭅니다. 글은 원인과 대형 기술 기업에서 쓰는 확장 전략 다섯 가지를 소개합니다.

예로 DNS 계층에서부터 트래픽을 나누는 DNS 라운드 로빈, 처리 부담을 줄이기 위한 4계층과 7계층 라우팅의 선택, 서버 응답이 로드 밸런서를 거치지 않고 클라이언트로 바로 가는 Direct Server Return(DSR)이 있습니다. 모두 절충이 따릅니다. DNS 라운드 로빈은 단순하지만 변경 사항이 천천히 전파됩니다. 4계층은 7계층보다 빠르지만 기능이 적습니다. DSR은 대역폭을 아끼지만 네트워크 구성이 복잡합니다. 이런 방식을 이해하면 로드 밸런서 계층도 앱 서버와 함께 수평 확장해 단일 병목을 피할 수 있습니다.

## [The High Availability Blueprint: Designing Systems That Never Sleep](https://designgurus.substack.com/p/the-high-availability-blueprint-designing)

고가용성(HA)은 결국 고장 나는 하드웨어 위에서 ‘잠들지 않는’ 시스템을 만드는 방법입니다. 장애를 막는 것뿐 아니라 사용자가 장애가 난 줄 모르게 처리하는 것도 포함합니다. 가용성은 숫자 9의 개수로 표현합니다. 99%는 1년에 약 3.65일, 99.9%는 약 8.76시간, 99.999%는 약 5분의 중단 시간에 해당합니다. 9가 하나 늘 때마다 비용과 난도가 크게 올라갑니다. 모든 것이 고장 난다고 가정하고 대비하는 것이 기본 철학입니다. 가장 큰 적은 고장 나면 전체 시스템을 멈추게 하는 단일 장애점(SPOF)입니다. 중요한 구성 요소를 이중화해 대비합니다.

주요 기술에는 상태 검사로 고장 난 서버를 자동으로 제외하는 로드 밸런서, 장애가 나면 팔로워를 리더로 승격하는 리더-팔로워 데이터베이스 복제, 두 가지 장애 조치 전략이 있습니다. 액티브-패시브는 단순하지만 대기 장비가 거의 늘 놀고 있어 낭비가 생깁니다. 액티브-액티브는 장비를 모두 활용하지만 복잡합니다. 서버 두 대라면 한 대가 고장 났을 때 다른 한 대가 전체 부하를 감당해야 합니다. 요청량 제한도 급격한 트래픽 증가로 연쇄 장애가 생기는 것을 막습니다. 한도를 넘으면 HTTP 429를 반환합니다. 99.999%를 달성하려면 지역 재해를 견딜 수 있도록 여러 지역에 서버를 배치해야 합니다. ‘둘은 하나고, 하나는 없는 것과 같다’는 말처럼 항상 예비 수단을 마련합니다.

## Bonus

### 이미지

![Common Network Protocols Every Engineer Should Know](https://substackcdn.com/image/fetch/$s_!ETm5!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2112a03d-cc48-4db5-9740-94adc1a7efbf_2360x2920.png)
![8 Popular Network Protocols](https://substackcdn.com/image/fetch/$s_!5bFA!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F722913d5-a10f-44c2-98ed-edc27a92a137_1444x1882.jpeg)
![9 best practices for developing microservices](https://substackcdn.com/image/fetch/$s_!pen8!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F22fdf2d2-5ce5-4c2b-90f9-3bcfcecb5fc1_1370x1536.jpeg)

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
