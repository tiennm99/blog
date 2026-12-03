---
title: "Newsletter #24"
date: "2025-05-11"
tags: [ "AI-Assisted", "Developer Productivity", "Management", "Code Quality", "System Design", "Performance", "AI" ]
categories: [ "Newsletter" ]
---

*Newsletter #24를 즐겨 주세요.*

## [Google's principles for measuring developer productivity](https://newsletter.getdx.com/p/googles-principles-for-measuring-developer-productivity)

Abi Noda는 Google의 연구자 Ciera Jaspan과 Collin Green이 쓴 논문 "Measuring Productivity: All Models Are Wrong, But Some Are Useful"을 요약합니다. 엔지니어의 생산성을 측정하는 일은 결국 모델을 만드는 일입니다. 어떤 모델이든 세부 사항을 생략해야 하므로, 유용성을 유지하면서 역효과를 일으키지 않는 것이 중요합니다. 저자들은 여러 해의 경험을 바탕으로 다섯 가지 원칙을 정리합니다. 첫째, 지표 하나에만 의존하는 모델은 생산성에 따르는 절충점을 담지 못하므로 피합니다. 둘째, 관심 있는 결과를 모두 측정하고 결과마다 여러 지표를 사용합니다. 속도를 재는 두 지표가 서로 반대 방향으로 움직이면 조사할 만한 신호입니다. 셋째, 측정이 어떤 행동을 유도하는지 신중하게 살핍니다. 척도가 목표가 되면 더는 좋은 척도가 아닙니다. 넷째, 속도, 편의성, 품질의 세 측면을 빠짐없이 다룹니다. 다섯째, 시스템에서 수집한 데이터와 엔지니어가 직접 응답한 설문 데이터를 결합합니다.

글은 몇 가지 실무 조언으로 끝납니다. 회의실 하나에 모일 수 있을 정도로 작은 팀은 생산성을 따로 재지 않고 함께 이야기해도 충분합니다. 더 큰 팀은 엔지니어들이 공통으로 겪는 경험을 파악할 수 있도록 설문부터 시작하는 편이 좋습니다. 지표를 고르기 전에는 무엇을 위해 측정하는지 항상 명확히 정합니다.

## [In defense of ruthless managers](https://www.seangoedecke.com/ruthless-managers/)

Sean Goedecke는 엔지니어링 관리자를 두 유형으로 나눕니다. 공감 능력이 높고 정서적 유대를 맺으며 팀원을 위해 싸울 준비가 된 관리자와, 회사의 요구를 엔지니어에게 전달하고 엔지니어의 요구를 회사에 전달하는 것이 주된 역할이라고 보는 "냉정한" 관리자입니다. 저자는 공감하는 상사와 일하는 편이 대체로 좋다고 인정하면서도 냉정한 관리자의 장점 다섯 가지가 과소평가된다고 봅니다. 이들도 엔지니어가 행복하기를 바랍니다. 만족하는 엔지니어가 일을 더 잘하고 관리하기 쉬우며 오래 근무하기 때문입니다. 상급자와의 관계에서 영향력도 더 많이 쌓는 편입니다. 공감하는 관리자는 상급자에게 계속 반대하다 정작 팀원의 승진을 제안할 때 영향력을 다 써 버릴 수 있습니다. 냉정한 관리자는 어려운 결정에 덜 괴로워하므로 의기소침해지거나 집중력을 잃을 가능성이 적습니다. 대체로 직설적으로 소통하며 나쁜 소식을 완곡하게 전하거나 회사의 공식 입장만 되풀이하지 않습니다. 때로는 자신을 보호하려고 거짓말하거나 사실을 일부 숨기기도 합니다. 마지막으로 상급자와 회사의 우선순위를 따르므로 행동을 예측하기 쉽습니다.

이 주장은 비교적 건강한 회사의 유능한 관리자에게만 해당한다고 저자는 강조합니다. 무능하고 냉정한 관리자는 조직에 큰 피해를 주며, 선택할 수 있다면 대다수는 여전히 공감하는 관리자를 고르는 편이 좋습니다. 상사를 직접 고르기는 어려우므로 두 유형의 장점을 이해하면 더 효율적으로 일할 수 있습니다.

## [AI ambivalence](https://nolanlawson.com/2025/04/02/ai-ambivalence/)

Nolan Lawson은 전산언어학 석사 학위가 있고, 나중에 유명한 "확률적 앵무새" 논문을 쓴 사람들과 함께 공부했습니다. 순전히 통계에 의존하는 접근에 싫증이 나고 코드를 쓰는 편이 더 좋아 AI 분야를 떠났습니다. 그 뒤로 여러 해 동안 생성형 AI를 피했습니다. AGI에 가까워질 가능성에 회의적이었고, 코드 추천 도우미를 쓰면 코드를 직접 쓰기보다 계속 읽어야 한다는 점도 불편했습니다. 업계 전체가 AI를 쓰는 듯한 2025년에 이르러 Claude와 Claude Code를 써 보고 기대보다 훨씬 강력하다고 인정했습니다. 큰 저장소를 검색하거나 단위 테스트를 생성하거나 새 패턴에 맞춰 함수 호출을 대량으로 리팩터링하는 일이 놀라울 정도로 빠릅니다. 문제는 프로그래밍의 즐거움이 사라진다는 점입니다. 버그를 찾으려고 기계가 만든 코드 더미를 읽다 보면 보모가 된 기분입니다. 가장 큰 유혹은 읽는 일마저 그만두고 "vibe coding"에 맡겨 버리는 것입니다.

저자는 결론을 내리는 대신 망설이는 마음을 설명합니다. 프로토타입이나 단위 테스트처럼 위험이 낮은 일에는 여전히 AI를 씁니다. 그러면서도 AI가 소프트웨어 업계를 장악하는 방식과, Ezra Klein이 생성형 AI가 암묵적으로 전한다고 본 "당신은 파생물에 불과하다"는 메시지는 싫어합니다. 적응할지, 아니면 나중에 "vibe coding"으로 만든 시스템이 운영 환경에서 무너질 때 디버깅할 수 있도록 프로그래밍 실력을 계속 갈고닦을지 고민합니다. 실제로 어떤 일이 일어날지는 아무도 모른다고 인정합니다.

## [Use Abstraction to Improve Function Readability](https://testing.googleblog.com/2023/09/use-abstraction-to-improve-function.html)

Palak Bansal과 Mark Manley가 Google Testing Blog의 Code Health 연재에서 Go로 작성한 `createPizza` 함수의 두 버전을 비교합니다. 첫 버전은 도우와 토핑을 준비하고, 루프로 오븐이 목표 온도에 도달하기를 기다리고, 피자를 구운 뒤 포장하고 자르는 모든 일을 한 함수에 넣습니다. 둘째 버전은 `prepare`, `bake`, `box`를 호출하는 세 단계로만 구성됩니다. 각 함수는 `addToppings`나 `heatOven` 같은 하위 함수에 일을 맡깁니다. 다른 함수를 부를 필요 없이 구현 세부 사항만 처리하는 함수에 도달할 때까지 같은 식으로 구성합니다. 둘째 버전이 더 이해하기 쉽습니다. 첫 버전은 오븐을 가열하는 방법 같은 하위 세부 사항, 피자를 굽는 중간 단계, 준비하고 굽고 포장한다는 상위 의도를 한데 섞습니다.

교훈은 한 함수 안에서 여러 추상화 수준을 뒤섞지 말라는 것입니다. 같은 수준의 함수 호출끼리 묶고, 상위 수준에서 세부 사항으로 내려가며 흐름을 따라갈 수 있도록 직관적인 이름을 붙입니다. 코드 자체가 동작을 설명하면 읽고 디버깅하고 재사용하기 쉬워집니다. 저자들은 더 깊이 알고 싶다면 Robert C. Martin의 *Clean Code*를 읽어 보라고 권합니다.

## [How Apple Pay Handles 41 Million Transactions a Day Securely](https://newsletter.systemdesign.one/p/how-does-apple-pay-work)

Neo Kim은 여행자가 런던 지하철 개찰구에서 iPhone을 갖다 대고 통과하는 이야기로 Apple Pay의 아키텍처를 설명합니다. 개인적으로 조사한 내용에 근거한 글이라 실제 구현과 다를 수 있다고 밝힙니다. 사용자가 Apple Wallet에 카드를 추가하면 카드 데이터와 기기 메타데이터가 암호화되어 Apple을 거쳐 Visa나 MasterCard 같은 결제 네트워크로 전달됩니다. 원래 카드 번호 전체는 iPhone이나 Apple 서버에 저장되지 않습니다. 결제 네트워크는 카드를 확인한 뒤 카드와 iPhone의 조합마다 원래 번호를 역산할 수 없는 임의의 기기 계정 번호(DAN)를 생성합니다. 이 번호는 외부에서 접근하기 어려운 전용 칩인 Secure Element에 저장됩니다. 결제할 때는 단말기가 NFC로 거래 정보를 iPhone에 보냅니다. 사용자는 Touch ID나 Face ID로 인증합니다. 생체 정보는 별도의 프로세서인 Secure Enclave에만 있으므로 기기 밖으로 나가지 않습니다.

Secure Element는 DAN과 거래 세부 정보를 결합해 시간 기반 일회용 비밀번호와 비슷한 크립토그램을 만든 뒤 승인 요청을 보냅니다. 판매자에게는 원본 카드 번호가 전달되지 않습니다. 결제 네트워크는 DAN 사본으로 크립토그램을 다시 만들어 대조합니다. 이후 응답 코드와 응답 크립토그램을 반환해 기기 측에서도 검증할 수 있게 합니다. EMV 비접촉 결제 사양을 따르므로 휴대전화에 네트워크 연결이 없어도 Apple Pay가 동작합니다. 카드 번호를 누구에게도 노출하지 않아 실물 카드보다 안전합니다.

## [Four Kinds of Optimisation](https://tratt.net/laurie/blog/2023/four_kinds_of_optimisation.html)

Laurence Tratt는 두 가지 관찰로 시작합니다. 사람들은 프로그램이 어디서 시간을 쓰는지 쉽게 알 수 있고, 느린 부분을 빠르게 만드는 방법도 안다고 지나치게 낙관합니다. 첫 문제는 성능을 꼼꼼하게 측정해 풀 수 있습니다. 두 번째 문제에는 각각 절충점이 있는 네 가지 접근법이 있습니다. 더 좋은 알고리즘을 쓰려면 맥락을 파악해야 합니다. 선택 정렬은 무작위 데이터에서 버블 정렬보다 세 배 빠르지만 이미 정렬된 데이터에서는 훨씬 느립니다. 직접 구현한 빠른 알고리즘에는 버그가 있을 때가 많습니다. 자료 구조를 개선하는 방법도 있습니다. 바뀌지 않는 데이터에는 정렬된 리스트와 이진 탐색을 조합하거나, 구조체를 대량으로 할당하는 프로그램이라면 구조체의 크기를 줄입니다. 더 낮은 수준의 시스템을 쓰는 방법도 있습니다. Rust로 다시 쓰면 60배 빨라졌지만, CPython 대신 PyPy로 실행하는 것만으로도 거의 수고 없이 4배 빨라졌습니다. 마지막은 정확도를 일부 양보하는 것입니다. 지역 탐색처럼 최적이 아닐 수 있는 답이나, Bloom filter, JPEG 압축, 머신러닝처럼 틀릴 수 있는 답을 허용합니다.

저자는 가장 저수준의 언어로 다시 작성하는 방식을 선호하지 않습니다. 비용 대비 이득이 대체로 적어서 항상 간단한 방법부터 시도합니다. 전체를 관통하는 교훈은 세 가지입니다. 필요한 성능을 충족하는 가장 단순한 최적화를 고르면 버그가 생길 가능성이 가장 적습니다. 사람의 시간은 소중합니다. 최적화에 관해서는 깊게 아는 것보다 폭넓게 아는 것이 중요합니다.

## [The Fifth Kind of Optimisation](https://tratt.net/laurie/blog/2025/the_fifth_kind_of_optimisation.html)

후속 글에서 Laurence Tratt는 자신도 자주 쓰는 병렬화를 빠뜨렸다고 인정합니다. Rust로 만든 웹사이트 빌더가 멀티스레드로 페이지를 병렬 처리하게 하자, "quick" 모드의 빌드 시간이 약 0.6초에서 0.3초 미만으로 줄었고 "deploy" 모드는 세 배 넘게 빨라졌습니다. 직접 만든 테스트 도구 lang_tester는 테스트를 병렬로 실행합니다. 72코어 서버의 한 테스트 스위트는 37초에서 2.5초로 줄었습니다. 저자는 이렇게 성능이 좋아지면 개발자도 더 효율적으로 일할 수 있다고 봅니다.

저자는 병렬화를 잊었던 이유를 설명합니다. 첫 번째는 하드웨어입니다. 일반 소비자용 멀티코어 CPU가 나온 것은 2005년 무렵이며, x86과 Arm의 메모리 모델이 명확해져 신뢰할 만한 프로그램을 짤 수 있게 되기까지 몇 년이 더 걸렸습니다. 두 번째는 언어입니다. Java는 2004년 JSR 133에 이르러 실용적으로 쓸 만한 메모리 모델을 갖췄고, C는 2011년까지 기다려야 했습니다. 멀티스레드 프로그래밍에서는 쓰기 작업이 누락되거나 컴파일러가 동기화되지 않은 쓰기를 제거하는 등의 오류가 나기 쉽습니다. 불변 데이터만 쓰는 언어나 액터 모델을 사용하는 언어는 문제 대부분을 피할 수 있지만 대체로 느립니다. Rust는 `Send`와 `Sync` 두 트레이트와 소유권 규칙으로 이를 바꿉니다. 저자는 데이터 경쟁 버그를 겪지 않았지만, `clone`을 써야 하는 경우나 원인을 알기 어려운 뮤텍스 데드락 같은 불편은 여전히 있다고 말합니다. 이제는 처음부터 병렬화 방법을 생각합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![REST API Design Best Practices](https://substack-post-media.s3.amazonaws.com/public/images/4036e9a7-f2b6-476c-ad5d-48916db3b610_1309x1536.gif)
![How to Learn Backend Development?](https://substack-post-media.s3.amazonaws.com/public/images/2a933717-1d59-46a6-ba51-76e24ae048fc_1280x1502.gif)
![The Simplified Git Workflow](https://substack-post-media.s3.amazonaws.com/public/images/b9397d70-0232-4a8b-8b3e-edd4c15eb9bb_800x939.gif)
![Virtualization vs Containerization](https://substack-post-media.s3.amazonaws.com/public/images/1bc9340f-de4f-4767-b2f8-f4c6529e9eea_1309x1536.gif)
![How Netflix Built a Distributed Counter?](https://substack-post-media.s3.amazonaws.com/public/images/1e7afaab-de4b-4604-a557-22974fb2e3ea_1280x1532.gif)

## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[Why Everyone's Talking About MCP?](https://www.youtube.com/watch?v=_d0duu3dED4)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
