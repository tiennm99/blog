---
title: "Newsletter #78"
date: 2026-02-01
tags: ["AI-Assisted", "Newsletter", "Software Engineering", "Databases", "Garbage Collection", "Performance", "AI Coding"]
categories: ["Newsletter"]
---

*Newsletter #78을 즐겨 주세요.*

## [The Next Two Years of Software Engineering](https://addyosmani.com/blog/next-two-years/)

Addy Osmani는 소프트웨어 산업이 전환점에 있다고 봅니다. AI 코딩 도구는 코드 자동 완성에서 작업을 직접 수행하는 에이전트로 발전했습니다. 대규모 채용 열풍은 효율을 중시하는 분위기로 바뀌어, 기업은 숙련자와 좋은 도구를 갖춘 소규모 팀을 선호합니다. 저자는 단정적인 예측 대신 2026년을 두고 다섯 가지 질문과 상반된 시나리오를 내놓습니다. 주니어 채용은 무너질 수도 있습니다. 하버드 연구에 따르면 기업에서 생성형 AI를 도입한 뒤 주니어 일자리가 약 9~10% 줄었습니다. 반대로 소프트웨어가 모든 산업으로 확산되며 회복될 수도 있습니다. 기초 역량은 약해지거나 어느 때보다 귀해질 수 있습니다. 개발자 역할은 AI 코드 검수로 좁아지거나 전체 시스템 조율로 넓어질 수 있습니다. 좁은 분야의 전문가는 대체되기 쉽지만, 한두 분야에 깊이 있고 여러 분야에 밝은 T자형 엔지니어는 선호됩니다. 컴퓨터 과학 학위는 부트캠프, 온라인 강좌, 사내 교육에 밀릴 수도 있습니다.

개발자의 84%가 AI를 쓰고 있거나 쓸 계획인 상황에서, AI의 출력을 검토해 논리 오류, 보안 취약점, 요구 사항과 어긋난 부분을 찾는 능력이 중요합니다. 뛰어난 사람은 코드를 가장 빨리 쓰는 사람이 아니라 AI를 언제 믿지 말아야 하는지 아는 사람입니다. 주니어는 AI에 의존하기보다 학습에 활용하고, 시니어는 품질 보증, 멘토링, 아키텍처 설계를 맡아야 합니다. 핵심은 계속 배우는 것입니다.

## [Databases in 2025: A Year in Review](https://www.cs.cmu.edu/~pavlo/blog/2026/01/2025-databases-retrospective.html)

카네기 멜런 대학교의 Andy Pavlo는 PostgreSQL의 우세를 시작으로 2025년 데이터베이스 업계를 돌아봅니다. 버전 18에는 비동기 I/O와 스킵 스캔이 추가됐습니다. 기업 소식은 더 활발했습니다. Databricks가 Neon을 10억 달러에, Snowflake가 CrunchyData를 2억 5,000만 달러에 인수했고, Microsoft는 HorizonDB를 출시했습니다. 수평 확장형 PostgreSQL 프로젝트 Multigres(Supabase), Neki(PlanetScale), PgDog도 경쟁했습니다. OpenAI가 3월에 MCP(Model Context Protocol)를 지지한 뒤 MCP 서버가 빠르게 늘어, 온갖 데이터베이스 관리 시스템에 생긴 해이기도 합니다. 저자는 이 서버가 대개 쿼리를 전달할 뿐이라며 최소 권한 원칙을 지키라고 당부합니다. 파일 형식에서는 FastLanes, F3, Vortex, AnyBlox, Amudai가 새로 Parquet에 도전했습니다.

그 밖에 여러 거래도 소개합니다. IBM은 DataStax(약 30억 달러로 추산)와 Confluent를 인수했고, Salesforce는 Informatica를 80억 달러에 인수했습니다. Fivetran과 dbt Labs도 뜻밖에 합병했습니다. Databricks는 두 차례에 걸쳐 각각 40억 달러와 10억 달러를 조달했지만, Fauna, PostgresML, Hydra, MyScaleDB, Voltron Data 같은 스타트업은 문을 닫았습니다. 마지막으로 Oracle 창업자 Larry Ellison의 자산은 약 3,930억 달러로 세계 최고 부자가 됐습니다. 저자는 물가를 보정한 John D. Rockefeller의 자산마저 넘어 역사상 가장 부유하다고 봅니다.

## [12 Predictions for 2026](https://tomtunguz.com/2026-predictions/)

Tomasz Tunguz는 AI 에이전트가 실제 운영에 들어간다는 주제로 2026년을 열두 가지로 전망합니다. 이용자가 Uber보다 Waymo에 약 31% 더 내듯, 기업도 사상 처음으로 사람보다 에이전트에 더 많은 비용을 지불할 것입니다. SpaceX, OpenAI, Anthropic, Stripe, Databricks의 기업공개로 유동성이 기록적인 수준에 이를 전망입니다. 벡터 데이터베이스는 필수 인프라로 되살아납니다. METR에 따르면 AI가 처리할 수 있는 과제 길이는 7개월마다 두 배가 되므로, 연말에는 8시간이 넘는 작업 흐름을 스스로 실행할 수도 있습니다. AI 예산도 처음으로 엄격한 검토를 받으면서 비용이 최대 10분의 1인 소형 모델과 오픈소스 모델이 주목받습니다. Google은 선도 모델부터 영상 생성과 검색까지 여러 분야에서 강점을 보여 격차를 벌릴 것으로 봅니다.

에이전트의 관측 가능성이 가장 치열한 경쟁 영역이 될 것입니다. 스테이블코인은 국제 결제의 30%를 차지하며 SWIFT의 영역을 잠식할 전망입니다. 에이전트는 사람보다 적어도 열 배 많은 질의를 보내 데이터베이스 설계를 바꾸게 합니다. 데이터 센터 투자는 미국 GDP의 3.5%에 달해 철도 확장기와 비슷해집니다. 많은 구매 결정이 에이전트의 조사로 시작하면서 웹은 에이전트를 우선하는 디자인으로 바뀝니다. Cloudflare는 HTTP 402 상태 코드를 되살린 x402 프로토콜을 통해 에이전트 결제의 관문이 될 것으로 전망합니다.

## [The Garbage Collection Handbook](https://gchandbook.org/index.html)

이 페이지는 자동 메모리 관리의 고전 『The Garbage Collection Handbook』 제2판을 소개합니다. 전신은 Richard Jones의 『Garbage Collection』(Wiley, 1996)이며, 2012년판은 당시 분야의 현황을 정리했습니다. 하드웨어, 소프트웨어, 실행 환경이 크게 바뀌어 신판은 전체 내용을 갱신했습니다. 단순하고 전통적인 알고리즘부터 병렬, 점진적, 동시, 실시간 가비지 컬렉션까지 의사 코드와 그림을 곁들여 설명합니다. 고성능 상용 컬렉터를 자세히 분석하고, 런타임과 상호작용하는 까다로운 부분도 다룹니다. 영속 저장과 에너지 절약형 가비지 컬렉션에 관한 장을 추가해 90쪽 이상 늘었습니다.

현대 프로그래밍 언어 대부분이 가비지 컬렉션을 쓰므로, 컬렉터의 작동 방식을 알면 애플리케이션에 맞게 선택하고 설정할 수 있습니다. 전자책에는 장, 절, 알고리즘, 그림, 원 연구 논문으로 이어지는 내부 링크가 37,000개 넘게 있습니다. 가비지 컬렉션 관련 출판물 약 3,400건을 모은 온라인 데이터베이스도 제공됩니다. 핸드북 초판은 2016년에 중국어와 일본어로 번역 출간됐습니다.

## [Vibe-Coded Is the New "Made in China"](https://gabriel-afonso.com/blog/vibe-coded-is-the-new-made-in-china/)

Gabriel Afonso는 r/selfhosted에서 새 프로젝트가 ‘바이브 코딩으로 만들었다’는 꼬리표를 달면 바로 의심받는다고 말합니다. 바이브 코딩은 Andrej Karpathy가 2025년 초에 내놓은 말입니다. 만들고 싶은 것에만 집중하고 구현은 LLM에 맡긴 채 감각을 따라가는 방식입니다. 저자가 보는 문제는 코드 품질보다 그 꼬리표가 주는 신호입니다. 예전에는 소프트웨어를 만들기 어렵다는 점이 걸러 주는 역할을 했습니다. 오픈소스 프로젝트를 공개할 만큼 노력한 사람이라면 오래 관여할 가능성이 높았습니다. 이제 누구나 몇 시간 만에 앱을 만들고 실력 이상의 코드를 내놓을 수 있으니, 공개한 코드를 본인도 이해하지 못할 수 있습니다. 그래서 ‘바이브 코딩으로 만들었다’는 말이 한때 ‘Made in China’가 그랬듯 싸고 쓰다 버리는 물건이라는 인상을 준다는 주장입니다.

저자는 체스에 비유합니다. 1997년 Deep Blue가 Kasparov를 이긴 뒤에도 사람들은 기계와 함께하는 법을 배웠고 체스는 더 인기를 얻었습니다. DHH, Tanner Linsley, Claude Code를 만든 Boris Cherny 같은 존경받는 개발자도 AI를 쓰지만 반감을 사지 않습니다. 여전히 실제 저자이기 때문입니다. Cherny는 최근 30일간 자신의 기여를 모두 Claude Code가 작성했다고 밝혔습니다. 시간은 여전히 믿을 만한 기준입니다. 실제 사용자가 있는 프로젝트를 2년간 유지보수했다면 흉내 내기 어려운 헌신을 보여 줍니다. 지금의 의심은 규칙이 바뀌는 동안 생태계가 자신을 지키는 방식입니다.

## [The production bug that made me care about undefined behavior](https://gaultier.github.io/blog/the_production_bug_that_made_me_care_about_undefined_behavior.html)

저자는 연간 수십억 유로를 처리하는 C++ 결제 시스템에서 발생한 운영 장애를 돌아봅니다. HTTP 엔드포인트는 `error`와 `succeeded` 중 하나에만 `true`를 반환해야 했지만, 고객은 두 필드 모두 `true`인 응답을 받았습니다. 두 값은 각각 한 번만 대입되고 서로 배타적이었습니다. 원인은 `Response response;`였습니다. C에서는 초기화하지 않은 구조체 필드를 읽으면 정의되지 않은 동작입니다. C++은 더 복잡합니다. `Response`에 `std::string`이 있어 POD 타입이 아니므로 컴파일러가 기본 생성자를 만들어 호출합니다. 그런데 생성자는 `std::string`만 초기화하고, `bool` 필드 두 개에는 쓰레기 값이 남습니다.

`Response response{};`로 모든 필드를 0으로 초기화하거나, 각 필드를 초기화하는 기본 생성자를 직접 작성하면 해결됩니다. 모든 플래그를 켜도 컴파일러는 경고하지 않았지만 `clang-tidy`는 감지했습니다. AddressSanitizer와 UndefinedBehaviorSanitizer를 함께 쓰거나 Valgrind를 쓰면 실행 중 잡을 수 있지만, 높은 테스트 커버리지가 필요하고 항상 보고되지는 않습니다. 저자는 libclang 플러그인으로 소스 전체를 검색했습니다. 글은 까다로운 예외도 짚습니다. `std::byte`나 `unsigned char`의 초기화되지 않은 값을 읽어도 정의되지 않은 동작이 아닌 경우가 많지만, `bool`은 그렇지 않습니다. C++에는 변수 초기화 방식이 너무 많고, C처럼 보이는 구문도 다르게 동작할 때가 있으며, 표준 버전마다 규칙이 달라진다는 결론입니다.

## [Don't fall into the anti-AI hype](https://antirez.com/news/158)

Redis를 만든 Salvatore Sanfilippo(antirez)는 소프트웨어를 한 줄씩 쓰는 일을 즐겼지만, AI가 프로그래밍을 영원히 바꿀 것이라고 인정합니다. 몇 년은 더 걸릴 것으로 생각했지만, 이제 LLM이 큰 작업이나 중간 규모 프로젝트를 거의 도움 없이 끝낼 수 있어서 생각이 바뀌었습니다. 일주일 동안 프롬프트를 쓰고 방향을 잡기 위해 가끔 코드를 들여다보는 것만으로, 원래 몇 주 걸릴 일 네 가지를 몇 시간 만에 해냈습니다. linenoise에 UTF-8 지원과 가상 터미널을 쓰는 테스트 도구를 추가했고, 타이밍 문제와 TCP 교착으로 불안정하던 Redis 테스트를 고쳤습니다. Claude Code는 5분 만에 PyTorch보다 15%만 느린 BERT 계열 임베딩 추론용 순수 C 라이브러리 700줄을 작성했고, 약 20분 만에 설계 문서를 바탕으로 Redis Streams 내부 변경을 재현했습니다.

그에 따르면 대부분의 프로젝트에서 직접 코드를 쓸 필요는 없어졌습니다. 자신의 코드가 모델 학습에 쓰이는 것을 반기며, 코드와 지식에 대한 접근을 넓혀 온 노력의 연장이라고 생각합니다. 1990년대 오픈소스가 그랬듯 AI는 작은 팀이 대기업과 경쟁하도록 도울 것입니다. 다만 기술이 몇몇 기업에 집중되는 것은 우려합니다. 새 도구를 거부하거나 5분만 써 보는 대신 여러 주 동안 진지하게 시험해 보라고 권합니다. 프로그래밍의 즐거움은 무언가를 만드는 데 있고, 이제 더 많이, 더 잘 만들 수 있다는 이유입니다.

## [Performance Hints](https://abseil.io/fast/hints.html)

Jeff Dean과 Sanjay Ghemawat가 Google의 Abseil 사이트에 공개한 『Performance Hints』는 성능 최적화에 쓰는 원칙과 기법을 모았습니다. 저자들은 Knuth의 말을 온전히 인용합니다. 약 97%의 시간에는 작은 최적화를 무시해도 되지만 중요한 3%를 놓치면 안 됩니다. ‘단순하게 쓰고 나중에 성능을 생각하자’는 방식은 종종 잘못됩니다. 처음부터 성능을 무시한 큰 시스템은 눈에 띄는 병목 없이 곳곳에서 조금씩 손실이 나서 프로파일이 평탄해집니다. 가독성을 크게 해치지 않는다면 빠른 쪽을 택하라는 조언입니다. L1 캐시 약 0.5 ns, 분기 예측 실패 5 ns, 주 메모리 50 ns 등 기본 연산 지연에서 빠르게 추정하는 법, 프로파일러로 측정하는 법, CPU 프로파일이 평탄할 때 1% 개선을 여러 번 쌓거나 상위 구조를 바꾸는 법도 설명합니다.

나머지는 코드 예제가 포함된 기법 목록입니다. 캡슐화 경계 안에서 최적화할 수 있는 API 설계, 알고리즘 개선, 포인터 대신 인덱스, 아레나, 맵 대신 배열 같은 조밀한 메모리 표현으로 접근하는 캐시 라인 줄이기, 컨테이너 용량을 미리 확보하고 복사를 피해서 할당 줄이기, 빠른 경로·사전 계산·캐시를 활용하고 자주 실행되는 경로에서는 로그를 남기지 않아 불필요한 작업 줄이기, 코드 크기 관리, 짧은 임계 구역과 경합을 줄이는 분할, SIMD, 거짓 공유 회피를 통한 병렬화입니다. 마지막에는 Protocol Buffers와 `absl::flat_hash_map` 같은 자료구조에 관한 조언도 있습니다.

## [Software Engineering Job Market 2026: Data, Trends and Outlook](https://www.finalroundai.com/blog/software-engineering-job-market-2026)

이 글은 한때 가장 안정적이었던 소프트웨어 엔지니어 일이, 해고 소식이 거의 매주 들리는 지금 왜 취약해졌는지 분석합니다. FRED에 실린 Indeed 데이터에서 채용 공고는 2022년 중반에 정점을 찍은 뒤 2024년까지 크게 줄었고 회복하지 못했습니다. 저자는 주원인을 AI보다 2021~2022년의 디지털화 열풍으로 봅니다. 뒤처질지 모른다는 두려움과 낮은 금리로 대기업부터 스타트업까지 과잉 채용했습니다. 수요가 그 속도를 따라가지 못하자 인력 감축의 편리한 희생양이 AI가 됐습니다. 원격 채용도 이유 중 하나입니다. 미국에서 시니어 엔지니어 한 명이 연간 10만 달러라면 인도에서는 4만 달러에 그칠 수 있습니다. ‘일자리를 해외로 옮긴다’보다 ‘AI로 대체한다’가 더 진보적으로 들립니다. METR 연구에서도 숙련된 개발자 16명이 246개 작업에 AI를 썼을 때 19% 느렸습니다.

그렇다고 직업이 사라지는 것은 아닙니다. 기본적인 코드 작성 수요가 줄어드는 것입니다. 미국 노동통계국은 개발 일자리가 약 15% 늘 것으로 보고, SignalFire는 Meta, Netflix, Uber, Google이 퇴사 속도보다 더 빠르게 채용한다고 기록했습니다. Antler의 Magnus Grimeland는 코드가 늘수록 엔지니어가 고쳐야 할 버그도 증가한다고 봅니다. 달라지는 것은 필요한 기술 수준입니다. 시스템 설계, 성능, 보안, AI 활용 능력이 중요해집니다. 주니어 공고는 2022년 이전 대비 약 40% 줄어 입문자는 더 어렵습니다. 글은 2026년에 배울 언어로 AI/ML용 Python, 프런트엔드용 JavaScript와 TypeScript, 백엔드·인프라용 Go, 기업용 Java, iOS용 Swift를 제안합니다.

### Bonus

**이미지:**

![12 Architectural Concepts Developers Should Know](https://substackcdn.com/image/fetch/$s_!0P7Z!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7546f89c-8b6f-4ced-8d40-4e0137ab5941_2360x2852.png)
![Top Developer Tools You Can Use in 2026](https://substackcdn.com/image/fetch/$s_!Co3P!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb7f3c175-c0d6-4d02-992d-114ac588b45c_2252x2752.png)
![5 Rate Limiting Strategies To Protect the System](https://substackcdn.com/image/fetch/$s_!Ty5s!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fecc68f5e-6353-4487-a779-92bb11440bc5_2360x2960.png)
![How Live Streaming Works?](https://substackcdn.com/image/fetch/$s_!dPjo!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc2543392-5e04-4dd6-b39a-72fdfe3a3048_2360x2770.png)
![5 Leader Election Algorithms Powering Modern Databases](https://substackcdn.com/image/fetch/$s_!MJUT!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F06243bf8-f149-4075-bc81-99af15be3579_6001x7802.png)
![A Guide to Database Sharding](https://substackcdn.com/image/fetch/$s_!Xrbz!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8c99d0d5-8e5b-4e82-bb28-9fbd470e3bc6_2250x2624.png)
![Modern Storage Systems](https://substackcdn.com/image/fetch/$s_!NCWv!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F0adc9c84-37f2-4a96-96a6-f7f26bbd1b7e_2360x2960.jpeg)

---

*이 글은 2026년 9월 27일 Opus 5.5를 사용하는 Claude Code로 다시 작성했고, 2026년 11월 9일 GPT 6.1 Sol을 사용하는 Codex로 검토하고 편집했으며, 2026년 11월 16일 Sonnet 5.5를 사용하는 Claude Code로 다시 확인했습니다.*
