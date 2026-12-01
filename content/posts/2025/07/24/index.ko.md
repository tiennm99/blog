---
title: "Newsletter #35"
date: 2025-07-24
tags: [ "AI-Assisted", "Redis", "Valkey", "Open Source", "Testing", "SOLID", "WebAssembly" ]
categories: [ "Newsletter" ]
---

*Newsletter #35를 즐겨 주세요.*

## [The magic of software; or, what makes a good engineer also makes a good engineering organization](https://moxie.org/2024/09/23/a-good-engineer.html)

Moxie Marlinspike는 소프트웨어 개발에서 과학과 공학이 만난다고 봅니다. 아이디어에서 구현으로 한 방향으로만 나아가는 과정이 아니라, 비전과 기술에 대한 이해가 서로에 영향을 줍니다. 대표적인 예는 1980년대 게임의 "색상 순환"(color cycling) 애니메이션입니다. 미리 정해 둔 아이디어에서 출발한 것이 아니라, 개발자들이 인덱스 색상(indexed color) 팔레트의 원리를 깊이 이해해 아무도 예상하지 못했던 방식으로 활용하면서 생겨났습니다. 저자에 따르면 좋은 엔지니어는 호기심을 가지고 추상화 계층을 블랙박스로 대하지 않으며, 기술에 대한 이해를 바탕으로 제품의 새로운 가능성을 발견합니다.

같은 원칙을 엔지니어링 조직 전체에도 적용할 수 있습니다. 팀이 따로 일하며 서로를 블랙박스로 대하면 조직은 큰 변화에 필요한 전체적인 시야를 잃습니다. 저자는 모바일 플랫폼으로 옮겨 가는 데 어려움을 겪은 Skype를 예로 듭니다. 대형 기술 기업의 조직 방식을 그대로 따라 하는 일도 경계합니다. 많은 회사가 현재의 구조 덕분에 성공한 것이 아니라 그 구조에도 불구하고 성공했기 때문입니다. 엔지니어와 조직 모두 호기심을 키우고, 지식을 칸칸이 나누기보다 팀 경계를 넘어 이해를 넓히도록 장려해야 한다는 메시지입니다.

## [Redis Is Open Source Again. But Is It Too Late?](https://blog.abhimanyu-saharan.com/posts/redis-is-open-source-again-but-is-it-too-late)

2024년 3월 Redis는 클라우드 제공업체가 아무런 환원 없이 Redis 서비스로 돈을 버는 일을 막으려고 BSD 라이선스를 RSALv2/SSPLv1 이중 라이선스로 바꿨습니다. 반발은 거셌습니다. Amazon과 Google은 Linux Foundation이 후원하는 Redis 7.2.4 기반 포크 Valkey를 지원했고, Arch Linux 같은 여러 배포판이 Valkey로 완전히 전환했습니다. Redis는 Redis 8에서 방향을 바꿔 카피레프트가 적용되는 정식 오픈 소스 라이선스인 AGPLv3를 추가했습니다. 창립자 Salvatore Sanfilippo가 복귀한 것도 이 변화에 영향을 줬습니다. Redis 8은 별도 모듈에 있던 JSON, 시계열, 확률적 데이터 타입을 통합하고, 유사도 검색을 위한 vector set을 베타로 추가했습니다.

저자는 한 번 손상된 신뢰를 되찾기 어렵다고 봅니다. "신뢰를 쌓는 데는 여러 해가 걸리지만 잃는 데는 한순간이면 됩니다." 많은 팀이 이미 인프라를 Valkey로 옮겼고, 기업의 지원으로 Valkey는 계속 탄력을 받고 있습니다. Redis가 세 가지 라이선스 중 RSALv2와 SSPLv1을 그대로 두면서 커뮤니티는 Redis Ltd.의 장기적인 의지를 의심합니다. 이미 Valkey를 쓰고 있다면 Redis로 돌아갈 이유가 거의 없고, 새 프로젝트라면 Redis 8도 고려할 만하다는 결론입니다.

## [Write the most clever code you possibly can](https://buttondown.com/hillelwayne/archive/write-the-most-clever-code-you-possibly-can)

Hillel Wayne은 얼핏 역설적으로 들리는 조언을 합니다. 제품에 넣기 위한 코드가 아니라 의식적인 연습으로, 쓸 수 있는 한 가장 "영리한" 코드를 써 보라는 것입니다. 여기서 "영리하다"는 것은 익숙하지 않은 언어 기능이나 전문 개념을 활용한다는 뜻입니다. 이런 연습에는 네 가지 이점이 있습니다. 강력한 기능들을 조합해 어떻게 맞물리는지 이해할 수 있고, 낯선 개념에 익숙해지면 언어를 더 깊이 이해할 수 있습니다. 성능이나 도구의 한계 때문에 정교한 해법이 정말 필요한 순간에도 대비할 수 있습니다. 제품에 쓰지 않을 "잔재주를 부린" 코드를 공유하는 일은 동료와 가까워지는 방법이기도 합니다.

연습과 운영 코드를 구분하는 것이 중요합니다. 운영 코드에서는 여전히 명확성과 유지보수성이 우선입니다. 저자는 책임 있게 연습하는 방법 세 가지를 제시합니다. 두 방식으로 문제를 풀고 단순한 버전만 남깁니다. 개인용 도구에서 마음껏 실험합니다. 복잡한 해법이 실제로 더 좋다면 문서를 아주 자세히 작성합니다. 예제는 Python의 패턴 매칭, JavaScript의 함수 합성, pandas를 이용한 데이터 변환에 이릅니다. list comprehension처럼 "너무 영리하다"는 평을 듣는 기법 가운데 상당수는 사실 언어의 표준 기능을 효과적으로 쓴 것이라고 지적합니다.

## [Semantic Unit Testing](https://www.alexmolas.com/2025/04/09/semantic-unit-testing.html)

의미 기반 단위 테스트(semantic unit testing)는 일반적인 테스트처럼 입력과 출력의 쌍을 작성하는 대신 대규모 언어 모델(LLM)로 함수 구현이 문서(docstring)에 기술된 동작과 일치하는지 확인하는 접근입니다. 저자는 충분히 강력한 모델에 충분한 맥락을 주면 코드를 실행하지 않고도 버그를 찾아낼 수 있다고 가정합니다. 저자의 `suite` 라이브러리는 Python의 `inspect` 모듈로 함수의 소스 코드와 docstring을 가져오고, 내부에서 의존하는 함수들을 일정한 깊이까지 추적합니다. 모두 모아 상세한 프롬프트를 작성하고 LLM에 보내면 이유와 통과 여부가 담긴 구조화된 결과를 받습니다. 아래의 `multiply` 함수는 docstring에서 x와 y를 곱한다고 설명하지만 실제로는 덧셈을 합니다. 모델은 docstring과 구현이 일치하지 않는다는 점을 찾아냅니다.

이 방식은 의미 검토를 보완합니다. pytest와 통합하거나 비동기로 실행할 수 있으며, 로컬 모델을 사용하면 코드가 외부로 나가는 것을 줄일 수 있습니다. 한계도 있습니다. LLM은 "환각"을 일으킬 수 있어 전적으로 믿을 수 없고, pandas 메서드 하나에만 약 11만 2,000토큰이 들 정도로 비용이 클 수 있습니다. 일반적인 테스트 방법은 여전히 더 신뢰할 만합니다. 따라서 의미 기반 단위 테스트는 보조 도구로만 쓰고 일반적인 단위 테스트를 대체해서는 안 됩니다.

```python
def multiply(x: int, y: int) -> int:
    """Nhân x với y"""
    return x + y  # 의도적으로 잘못 구현함

tester = suite(model_name="openai/o3-mini")
result = tester(multiply)
# LLM이 구현과 docstring이 일치하지 않음을 감지함
```

## [SOLID Principles in Java (With Real life Examples)](https://dev.to/chhavirana/understanding-solid-principles-in-java-with-real-life-examples-1ked)

SOLID는 코드를 이해하기 쉽고 유연하며 유지보수하기 쉽게 만드는 다섯 가지 객체 지향 설계 원칙입니다. 글에서는 Java로 작성한 음식 주문 시스템을 예로 각 원칙을 설명합니다. 단일 책임 원칙(Single Responsibility)을 적용하면 주문, 청구서 발행, 알림 전송을 하나의 `OrderService`가 모두 맡는 대신 `OrderService`, `InvoiceService`, `NotificationService`로 분리해 클래스마다 명확한 책임을 맡깁니다. 개방-폐쇄 원칙(Open/Closed)을 적용하면 결제 유형을 검사하는 조건문이 가득한 `PaymentService` 대신 `PaymentMethod` 인터페이스를 정의하고 `CardPayment`, `UpiPayment` 등으로 구현해 기존 코드를 수정하지 않고 새 결제 방식을 추가할 수 있습니다. 리스코프 치환 원칙(Liskov Substitution)에서는 추상 클래스 `DeliveryMode`의 하위 클래스 `BikeDelivery`와 `ScooterDelivery`가 모두 상위 클래스의 계약을 지키므로 오류 없이 서로 대신 사용할 수 있습니다.

인터페이스 분리 원칙(Interface Segregation)을 설명할 때는 모든 식당에 주문과 영양 정보, 고객 피드백의 처리를 요구하는 단일 인터페이스 `RestaurantPartner`를 `OrderAcceptance`, `FeedbackHandler`, `NutritionInfoProvider`로 나눕니다. 그러면 작은 식당에서는 실제로 필요한 기능만 구현하면 됩니다. 마지막 의존성 역전 원칙(Dependency Inversion)에서는 `OrderNotifier`가 구체 클래스 `EmailService` 대신 추상 인터페이스 `Notifier`에 의존하므로 `SmsService`나 다른 알림 채널로 쉽게 전환할 수 있습니다. SOLID는 깔끔하고 확장하기 쉬우며 새로운 요구에 적응할 수 있는 코드를 만드는 실용적인 도구입니다.

## [A year on, Valkey charts path to v9 after break from Redis](https://www.theregister.com/software/2025/05/15/a-year-on-valkey-charts-path-to-v9-after-break-from-redis/852499)

논란이 된 라이선스 변경으로 Redis에서 갈라선 지 1년 만에 Valkey는 뚜렷한 활력을 보이고 있습니다. Redis를 떠나는 흐름을 이끈 AWS의 수석 엔지니어이자 Valkey 공동 유지보수자인 Madelyn Olson에 따르면 프로젝트는 최근 8.1을 출시했습니다. 앞선 8.0에서는 시스템의 관측 가능성을 높이기 위해 슬롯별 통계를 추가했습니다. Redis 경영진이 예전에 거절했던 기능입니다. 팀은 8.2 대신 바로 9를 준비해 "내부에 더 깊이 손대는" 변경을 반영할 계획입니다. 지원 정책에서는 모든 버전을 최소 3년 동안 지원하고, 각 메이저 버전의 마지막 마이너 버전은 5년간 지원해 기업이 필요로 하는 장기 안정성을 충족합니다.

Olson은 Valkey가 "단일 공급업체의 프로젝트"가 되지 않도록 유지보수자와 기술 운영 위원회를 확대하려는 목표를 강조합니다. Percona의 Ricardo Dias 같은 사람들은 현재 전일제로 기여하고 있습니다. 첫 6개월 동안 번아웃을 겪었다고 밝히며, 책임을 나누면 같은 일이 반복되는 것을 막을 수 있다고 봅니다. Valkey는 텔레메트리를 수집하지 않고 사용자와 관리형 서비스 제공업체의 직접적인 피드백에 의존합니다. Valkey의 사례는 열린 운영 방식과 커뮤니티의 지원이 있으면 오픈 소스 프로젝트가 지속적으로 성장할 수 있음을 보여 줍니다.

## [Stack Overflow is almost dead](https://blog.pragmaticengineer.com/stack-overflow-is-almost-dead)

한때 수백만 개발자가 즐겨 찾던 Stack Overflow의 이용이 크게 줄고 있습니다. 사이트 자체 쿼리 도구의 데이터에 따르면 2025년 5월 월간 질문 수는 사이트 출시 당시인 2009년 수준으로 떨어졌습니다. 하락은 여러 단계에 걸쳐 진행됐습니다. 2014년부터 운영진이 더 효과적인 도구를 갖추면서 질문이 더 빨리 닫히고 "품질이 낮은" 게시물이 대거 삭제됐습니다. 특히 신규 사용자를 비롯한 많은 사람이 환영받지 못한다고 느꼈습니다. 2020년 팬데믹 당시 개발자들이 재택근무를 하며 동료에게 묻는 대신 온라인으로 검색해 트래픽이 잠시 늘었습니다. 이후 하락세가 곧 되돌아왔습니다. ChatGPT가 나오기 2년 전부터 나타난 흐름이라는 점에서 문제가 구조적이었음을 알 수 있습니다. 2021년 Prosus가 Stack Overflow를 인수했습니다.

결정타는 2022년 11월 ChatGPT의 출시였습니다. 대규모 언어 모델은 더 빠르고 정중하게 답했고, 저자가 보기에 답변의 품질도 비슷해 질문 수가 급락했습니다. 역설적이게도 이 모델들은 Stack Overflow의 데이터로 학습했습니다. 저자는 사이트의 하락이 계속될 것인지보다 언제 문을 닫거나 훨씬 낮은 가격으로 다시 팔릴지가 문제라고 봅니다. 그래도 개발자가 서로 돕고자 하는 수요는 Discord 서버나 메시지 그룹, 새로운 플랫폼을 통해 이어질 것입니다.

## [Why I use WebAssembly](https://nasso.dev/blog/why-i-use-wasm)

저자는 WebAssembly(WASM)를 고른 이유를 공유합니다. 그중 가장 설득력 있는 이유는 애플리케이션의 상태 관리가 단순해진다는 점입니다. 처리를 사용자 기기에서 바로 하면 진행 상황을 확인하려고 계속 서버를 호출할 필요가 없어 복잡한 폴링이나 스트리밍을 피할 수 있습니다. 기존 네이티브 코드를 활용할 수도 있습니다. Figma는 C++로 작성한 벡터 그래픽 렌더러를 WASM으로 컴파일해 로딩 시간을 3분의 1로 줄였습니다. 브라우저에서 실행하는 FFmpeg는 파일을 서버에 업로드하지 않고도 완전히 오프라인으로 변환할 수 있게 합니다.

저자는 특히 WASM을 여러 플랫폼에서 핵심 로직을 공유할 수 있는 "범용 바이너리 형식"으로 봅니다. 웹은 지원할 플랫폼이 하나 더 생기는 것과 같습니다. 저자의 음악 제작 소프트웨어(Digital Audio Workstation)인 Nema Studio는 네이티브 버전과 웹 버전에서 같은 핵심 코드를 씁니다. 일반 사용자는 전체 기능의 약 80~90%를 제공하는 웹 버전을 시험해 보고, 본격적으로 쓰려는 사용자는 모든 기능이 있는 네이티브 버전을 내려받습니다. "누구도 처음부터 단골 사용자는 아니므로" 설치가 필요 없는 웹 버전이 네이티브 버전으로 가는 입구가 됩니다. Electron보다 가벼운 대안으로 Tauri도 언급합니다. Chromium을 함께 패키징하는 대신 운영체제의 webview를 쓰기 때문입니다.

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
