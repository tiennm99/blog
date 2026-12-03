---
title: "Newsletter #136"
date: 2026-10-04
tags: ["AI-Assisted", "AI Agents", "Software Engineering", "Performance", "Algorithms", "PostgreSQL", "Claude Code"]
categories: ["Newsletter"]
---

*Newsletter #136을 즐겨 주세요.*

## [Fast and Hard Code](https://lucumr.pocoo.org/2026/8/22/fast-hard-code/)

Armin Ronacher는 "프로그래밍은 이미 해결됐다"라는 밈이 얼마나 맞든, 사람이 새 언어를 익힐 때 겪는 어려움은 에이전트를 가로막지 않으므로 언어에 익숙한지가 더는 중요하지 않다고 봅니다. 그래서 LLM이 등장한 뒤 어떤 언어를 고르느냐의 중요성이 예전보다 크게 줄었습니다. 언어가 마음에 들지 않으면 한 번도 써 본 적 없는 언어로도 다시 작성할 수 있습니다. 그 결과 사람들은 언어의 이미지와 마케팅에 더 큰 영향을 받습니다. 예전에는 Rust를 고르지 않았을 사람 중에도 이제 Rust로 작성한 코드를 배포하는 이들이 많다고 합니다. Ronacher는 최근 두 가지 흐름이 여기에 영향을 줬다고 봅니다. 빠른 소프트웨어가 더 화제가 됐고, LLM이 동작을 바꾸지 않으면서 코드를 최적화하는 데 매우 뛰어나다는 이야기도 늘었습니다.

Mitchell Hashimoto, Charlie Marsh, Jarred Sumner, Daniel Lemire처럼 원래부터 성능에 집요했던 개발자들도 에이전트가 코드를 작성하는 데 열려 있습니다. autoresearch 같은 도구가 있으면 다른 사람도 최적화 작업을 에이전트에 맡길 수 있습니다. 빠르고 작은 소프트웨어를 만들려는 프로젝트가 점점 더 "어려운 언어"를 고르고 있습니다. Rust뿐 아니라 핵심 커뮤니티의 AI 반응이 꽤 부정적인 Zig도 이 흐름의 혜택을 봅니다. Cloudflare의 Artifacts 서비스는 전부 Zig로 작성해 약 100 KB의 WebAssembly로 컴파일되는 Git 프로토콜 엔진을 사용합니다. Vercel은 Zig로 작성한 코딩 에이전트 fx를 출시했습니다. DWARF, eBPF, 직접 작성한 네트워크 드라이버, 암호학, 아주 오래된 하드웨어처럼 전에는 손대기 어려웠던 영역에서도 인상적인 결과가 나오고 있습니다. 조악한 결과물이 더 많아질 수 있지만, 빠르고 작은 소프트웨어를 원하는 개발자도 늘어날 것입니다.

## [Shipping Video Calling on Facebook](https://molochinations.substack.com/p/shipping-video-calling-on-facebook)

Philip Su는 Microsoft에서 12년을 일한 뒤 Facebook 시애틀 사무소의 두 번째 엔지니어가 된 16년 전을 돌아봅니다. 당시 Facebook에는 엔지니어가 약 500명뿐이었고 회사의 미래도 불확실했습니다. Su는 첫 영상 통화 기능을 담당하는 유일한 전담 엔지니어가 되기로 했고, 이후 Denise Noyes와 Vijaye Raji 등이 합류했습니다. 팀이 워낙 작아 Mark Zuckerberg와 직접 제품을 검토했습니다. 당시에는 WebRTC가 널리 쓰이지 않아, Facebook은 Skype와 계약해 클라이언트 바이너리를 사용했습니다. 사용자는 통화 전에 이를 설치해야 했습니다. Su는 Skype 코드의 품질을 혹평합니다. 통화 연결 성공률은 82%에 불과했고, Skype 측에 자체 수치를 물으니 "그런 수치는 없다"는 답이 돌아왔습니다. 사용자들이 직접 보고한 만족도만 신뢰했기 때문입니다. 한편 통화를 연결하는 데 Messenger의 데이터 채널을 쓰면서 Facebook 자체의 메시지 유실률도 드러났고, 회사는 인프라를 개선해야 했습니다.

출시 후 6주는 그의 경력에서 가장 고되게 일한 시기였습니다. 긴급 패치를 연달아 내놓으며 매일 아침 8시부터 자정까지 일했고, 간식으로만 끼니를 때웠는데도 체중이 10파운드 넘게 줄었습니다. 재미있는 점은 통화 벨소리가 바로 F-A-C-E 음으로 이루어졌다는 것입니다. 이 시기가 지나면서 연결은 더 안정됐고, 이때 그는 처음으로 부모님과 영상 통화를 했습니다. 코로나19를 거친 지금은 WebRTC 덕분에 영상 통화가 일상이 됐습니다.

## [AI is removing the middle class of software engineering](https://blog.florianherrengt.com/ai-removing-middle-class-software-engineering.html)

Florian Herrengt는 2026년에 익숙한 장면으로 글을 시작합니다. 월요일 아침, 시니어 엔지니어가 컴퓨터를 켜니 검토할 PR이 7개나 있습니다. 첫 PR만 2만 4천 줄이 넘고 설명도 AI가 썼습니다. 이상한 버그가 네 번째로 나타났을 때, 기능을 작성한 사람은 데이터가 어디서 오는지 설명하지 못하고 Claude에 다시 물어볼 수밖에 없습니다. 저자에 따르면 AI는 속도 제한을 없앴습니다. 기술 문화가 취약한 프로젝트는 이제 훨씬 빠르게 실패합니다. 비극적인 점은 경험이 부족한 사람의 눈에는 모든 것이 여전히 돌아가는 것처럼 보인다는 것입니다. 잘못된 결정을 바로잡기는 매우 어렵습니다. 예를 들어 LLM이 데이터베이스에 테이블을 추가하는 데는 10분밖에 걸리지 않지만, 실제 데이터가 쌓인 뒤에 테이블을 없애려면 세심한 마이그레이션 계획이 필요합니다.

실력이 부족한 엔지니어는 늘 있었지만, 시속 30 km와 200 km에서 각각 차를 들이받는 것처럼 속도에 따라 결과가 달라집니다. 코드 리뷰, 테스트, CI는 여전히 쓰이지만, 이처럼 방대한 변경을 만들어 낼 수 없던 시대에 설계된 절차입니다. 하루에 PR을 10개씩 만드는 사람은 팀에서 가장 대체하기 어려운 사람들에게 일을 떠넘기고 있는 셈일 수 있습니다. 저자는 AI가 임금 격차를 키울 것으로 예상합니다. 뛰어난 엔지니어는 AI로 더 빠르게 일할 수 있어 가치가 높아지는 반면, LLM의 제안을 평가할 판단력이 부족한 사람은 취업이 어려워질 것입니다. 저자도 매일 AI를 사용합니다. 문제는 이해를 쌓는 데 AI를 쓰는 대신 AI로 이해 자체를 대신하는 데 있습니다.

## [The fastest double-to-string algorithm you’ve never heard of](https://vitaut.net/posts/2026/yy-dtoa/)

Żmij 라이브러리의 저자 Victor Zverovich는 `double` 값을 문자열로 바꾸는 `dtoa` 알고리즘 중 현재 가장 빠른 축에 들면서도 거의 알려지지 않은 알고리즘을 소개합니다. ibireme가 작성한 JSON 라이브러리 yyjson의 `yy_double.c` 파일에 들어 있고, 논문이나 파일명 외의 별도 이름이 없어 저자는 "yy"라고 부릅니다. Żmij 자체도 처음에는 Schubfach를 이식해 최적화한 버전이었지만, 이후 핵심 구현을 yy로 바꿨습니다. yy는 Schubfach 계열의 알고리즘입니다. 반올림 구간 안에 점이 있는 가장 성긴 십진 격자를 골라, 다시 읽었을 때 원래 부동소수점 값이 정확히 나오는 가장 짧은 십진수 표현을 구합니다.

가장 큰 차이는 yy가 미리 계산한 10의 거듭제곱을 한 번만 곱하면 된다는 점입니다. 기존 Schubfach는 192비트 곱셈이 두세 번 필요합니다. yy는 각 수의 십진 지수를 log10(2)의 고정소수점 근삿값으로 고른 뒤 후보 네 개를 살핍니다. 둘은 촘촘한 격자에, 나머지 둘은 10의 배수로 이루어진 성긴 격자에 있습니다. 세 가지 조건으로 결과를 결정하고, 원래 값으로 정확히 돌아갈 수 있다면 성긴 격자의 더 짧은 후보를 우선합니다. 반 ulp에 해당하는 너비는 추가 곱셈 없이 비트 시프트로 구합니다. 두 후보가 같은 거리에 있으면 유효숫자의 최하위 비트를 검사해 가장 가까운 짝수 쪽으로 반올림합니다. 글에는 8비트 E4M3 부동소수점 형식으로 경계 사례를 살펴볼 수 있는 대화형 도구도 있습니다. 예를 들어 보정항 덕분에 192가 "19e1" 대신 "2e2"로 출력됩니다. 저자는 JSON 라이브러리 속 알고리즘이 논문이 있는 알고리즘만큼 주목받는 경우는 드물다고 말합니다.

## [Quake Shareware, a CD-ROM just a little too full](https://fabiensanglard.net/quake_shareware_cd/index.html)

Fabien Sanglard는 1996년에 출시된 Quake 셰어웨어 CD 이야기로 돌아갑니다. 1990년대 중반 640 MiB CD-ROM은 게임 개발자가 제작할 수 있었던 애셋의 양을 훨씬 넘어서는 용량이었습니다. Quake 셰어웨어는 22 MiB만 사용했기 때문에 id Software는 남은 공간에 자사 카탈로그의 모든 게임을 암호화해 담기로 했습니다. 플레이어는 9.95달러짜리 CD를 사고 1-800-ID-GAMES에 전화해 직원에게 CHALLENGE 코드를 알려 준 뒤 결제하면 잠금 해제용 SERIAL 코드를 받았습니다. 재전송 공격을 막기 위해 CHALLENGE는 실행할 때마다 바뀌었습니다. TestDrive Corp가 제공한 잠금 도구는 앞부분 32 KiB를 덮어써 EXE를 “변형”하고, 원래 헤더는 암호화해 별도 파일로 보관했습니다. 하지만 CD가 출시된 지 39일 만에 해커 그룹 GNOMON이 디스크의 모든 게임에 대해 CHALLENGE에서 SERIAL을 직접 생성하는 QCRACK.EXE를 공개했습니다. 책 Masters of Doom에 따르면 id는 창고에 CD를 15만 장 가까이 쌓아 둔 채 처분하지 못했습니다.

허점은 SERIAL에 비밀이 전혀 들어 있지 않고 결제했다는 증거에 불과했다는 점입니다. 디스크에 있는 잠금 해제 프로그램 FLOW.EXE는 CHALLENGE에서 SERIAL을 직접 생성해 사용자가 입력한 값과 비교할 뿐이었으므로, 보호 장치 전체가 security by obscurity에 의존했습니다. Sanglard는 다른 실수도 여럿 찾아냈습니다. SKU.17 파일에서 “Final”의 대소문자 오류 때문에 Final DOOM은 전화로 잠금 해제할 수 없었고, 이 암호화된 파일의 평문 버전인 SKU.TXT가 같은 디스크에 그대로 들어 있었습니다. 그는 이를 "Fab's Razor"로 설명합니다. 시간에 쫓긴 결과로 설명할 수 있는 일을 어리석음 탓으로 돌리지 말라는 것입니다.

## [How Instacart Built a Modern Search Infrastructure on Postgres](https://tech.instacart.com/how-instacart-built-a-modern-search-infrastructure-on-postgres-c528fa601d54)

Instacart 팀은 수천 소매업체의 상품 수십억 개를 담은 카탈로그를 위한 검색 인프라를 구축한 과정을 소개합니다. 매일 수백만 건의 검색을 처리하고, 가격과 재고, 프로모션이 계속 바뀌어 쓰기도 수십억 건 발생합니다. 처음에 전문 검색은 Elasticsearch에서 실행됐지만, 비정규화된 데이터 모델에 대량의 부분 업데이트가 겹치면서 클러스터에 과부하가 걸렸습니다. 잘못된 데이터를 고치는 데 며칠이 걸리기도 했습니다. 팀은 샤딩한 Postgres 인스턴스로 옮겨 데이터를 높은 수준으로 정규화하고, GIN 인덱스와 커스텀 `ts_rank`를 사용했습니다. 쓰기 작업량은 10분의 1로 줄었고, 별도 테이블에 수백 GB의 머신러닝 특성을 인덱싱한 뒤 SQL로 조인할 수 있게 됐습니다. 데이터를 애플리케이션 계층으로 끌어올리는 대신 NVMe에 있는 데이터 가까이에서 연산을 수행해 검색 속도는 두 배로 빨라졌습니다.

2021년에는 MiniLM 모델의 임베딩과 FAISS를 활용한 별도 ANN 서비스로 의미 검색을 추가했습니다. 두 검색 결과는 애플리케이션 계층에서 합쳤습니다. 이 방식에서는 결과를 필요한 것보다 많이 가져온 뒤 필터링해야 했고, 두 검색 방식을 최적으로 결합하기 어려웠으며, 두 시스템을 동기화하는 데도 손이 많이 갔습니다. 최종적으로는 pgvector로 Postgres 안에서 하이브리드 검색을 수행하고, 실시간 재고 정보로 검색 전에 필터링했습니다. 소매업체마다 만들었던 HNSW 인덱스 수백 개를 업체 특성별로 묶은 인덱스로 바꾸고, 병렬 워커 수를 늘렸으며, 임베딩을 TOAST 대신 행 안에 저장했습니다. 대형 업체에서는 pgvector가 FAISS보다 약간 느렸지만 재현율은 더 높았습니다. A/B 테스트에서 결과가 없는 검색이 6% 줄었고 매출도 크게 늘었습니다.

## [curl performance](https://daniel.haxx.se/blog/2026/08/14/curl-performance-2/)

Daniel Stenberg는 너무 어렵고 맡겠다는 사람도 없어 수년간 미뤄졌던 curl의 공개 성능 테스트가 마침내 curl.se/perf에 마련된 이야기를 전합니다. Grafana가 너무 복잡하다고 느낀 그는 완벽을 기하느라 일을 미루는 대신 이미 익숙한 도구로 시작했습니다. 공유 클라우드 인프라는 성능 테스트를 하기에 충분히 안정적이지 않아 코어가 여러 개인 자신의 개발 머신에서 테스트를 돌립니다. 첫 번째 셸 스크립트는 git에서 소스를 업데이트하고 빌드한 뒤, localhost에서 100 GB 파일을 다운로드하는 속도나 한 번의 HTTP 다운로드에 필요한 메모리 할당 횟수와 크기 등을 측정합니다. 두 번째 스크립트는 로그를 분석하고 그래프를 그립니다. 세 번째 스크립트는 crontab을 통해 20분마다 실행되며, 결과는 웹사이트에 자동으로 게시됩니다. 데이터가 공개된 지 몇 시간 만에 개발자들이 수치를 개선하는 변경 사항을 보냈고, 공개가 실제로 도움이 됐습니다.

각 커밋을 여러 번 빌드하고 그래프에는 최댓값, 중앙값, 최솟값을 기록합니다. 하드웨어나 라이브러리 버전 같은 테스트 조건은 달라지므로, 수치는 주로 단기적으로 의도치 않은 성능 저하를 찾는 데 유용합니다. 장기간에 걸친 완만한 변화를 추적하기 위해 테스트마다 "stake"라고 부르는 임계값을 수동으로 설정했습니다. LTTB 알고리즘으로 장기 그래프의 데이터 포인트를 줄이고, Mann-Kendall과 Sen's Slope로 추세를 파악합니다. 일찍 확인한 절충점도 있습니다. 메모리 할당 횟수를 줄였더니 주요 구조체 하나가 예상보다 커졌습니다. 현재 테스트는 24개이며, 한 차례 실행하는 데 약 6분이 걸립니다.

## [Compression is prediction](https://ngrok.com/blog/compression-is-prediction)

ngrok의 Annie Sexton은 여러 대화형 데모로 데이터 압축 개념을 설명하고, 압축은 곧 예측이며 LLM은 압축기라는 결론에 이릅니다. 압축은 데이터의 중복을 활용합니다. 예를 들어 런 길이 인코딩은 반복되는 문자열을 문자와 반복 횟수의 쌍으로 바꿉니다. 압축기는 데이터를 준비하는 변환 단계, 각 기호의 확률을 부여하는 모델, 확률을 비트열로 바꾸는 엔트로피 인코더로 이루어집니다. 산술 코딩은 각 기호의 확률에 따라 0과 1 사이의 구간을 차츰 좁혀 메시지 전체를 하나의 수로 표현합니다. 확률에 −log₂를 취한 값의 평균인 엔트로피는 무손실 압축의 이론적 한계입니다. gzip과 Brotli에 쓰이는 허프만 코딩은 자주 나오는 기호에 짧은 코드를 부여하지만, 코드 길이는 정수 비트 단위로 반올림해야 합니다.

맥락을 고려하면 확률을 더 정확하게 계산할 수 있습니다. 영어에서 "U"는 드물지만 "Q" 뒤에는 거의 확실히 나옵니다. LLM도 다음 토큰의 확률 분포를 예측하며, 실제 토큰을 인코딩하는 데는 해당 토큰 확률의 −log₂에 해당하는 비트가 듭니다. 높은 확률을 부여해 맞히면 비용이 적고, 확신했는데 틀리면 비용이 큽니다. Dickens의 글 한 대목을 압축하는 데 1차 모델은 원래 크기의 24%가 필요했지만, GPT-2와 산술 코딩을 조합하면 10%면 충분했습니다. 압축하는 쪽과 푸는 쪽 모두 수 GB의 가중치가 필요해 일상적인 압축에는 LLM을 쓰지 않습니다. 무손실 압축은 거의 해결됐고 남은 과제는 더 나은 예측기를 만드는 것입니다. 교차 엔트로피를 줄이도록 LLM을 학습시키는 것도 곧 압축기를 만드는 일입니다.

## [How Anthropic Builds And How Engineering Will Change Soon](https://www.developing.dev/p/how-anthropic-builds-and-how-engineering)

Ryan Peterman은 Claude Code 팀의 엔지니어 Thariq Shihipar와 Anthropic이 엔지니어링 업무에 모델을 활용하는 방식을 이야기합니다. 온보딩에서 처음 하는 조언은 Claude를 함께 생각하는 동료로 보고 충분한 맥락을 제공하며, 추상화 수준을 한 단계 높여 보라는 것입니다. 제품을 만드는 데 그치지 않고 시스템을 만드는 시스템을 구축하라는 뜻입니다. Thariq는 하네스가 덜 중요해지는 것이 아니라 점점 더 중요해진다고 봅니다. 모델의 능력이 좋아지고 실행 시간이 길어질수록 안전하게 작업하고 결과를 보여 주려면 Auto mode, 샌드박스, Artifacts 같은 복잡한 소프트웨어가 더 필요해집니다. 그는 Fable로 계획을 세우고 브레인스토밍을 하며 상세한 명세를 작성한 다음, Claude Opus 5로 구현합니다. Claude에 자동으로 프롬프트를 보내는 시스템을 만드는 루프 엔지니어링도 스킬과 검증 단계가 잘 갖춰져 있으면 팀이 예전에는 챙기기 어려웠던 이슈를 추적하는 데 도움이 됩니다.

글쓰기에서는 프롬프트를 남에게 보여 줘도 괜찮을 때만 결과물을 보낸다는 원칙을 따릅니다. 데이터 보고서는 Claude에게 맡기지만, 방향을 제안하는 내부 에세이는 거의 항상 사람이 씁니다. 코드 유지보수에서는 이름 짓기와 스타일의 중요성이 줄었고, 코드를 단순화하는 스킬과 예전의 약 100배에 이르는 테스트 코드가 필요해졌습니다. Anthropic은 장애를 줄이기 위해 요청을 재현하고 모든 구성 요소에 카오스 테스트를 할 수 있는 이상적인 테스트 환경을 지향합니다. 코딩은 여전히 충분히 배울 가치가 있습니다. 기술을 이해해야 좋은 소프트웨어를 평가할 수 있고, "코딩은 이미 해결됐다"는 말도 프로그래밍을 예전보다 예측하기 쉬워졌다는 뜻일 뿐입니다.

## [A faster way to convert a timestamp ➜ Hour, Min, Sec](https://www.benjoffe.com/fast-time-of-day)

요일을 계산하는 방법을 소개한 데 이어, Ben Joffe는 하루가 시작된 뒤 흐른 초(0~86399)를 시, 분, 초로 나누는 문제를 풉니다. 그에 따르면 대부분의 날짜 처리 라이브러리는 이 작업에 약 16 CPU 사이클을 쓰지만, 곱셈 두 번 정도의 지연 시간만으로도 처리할 수 있습니다. 전통적인 방법은 나눗셈으로 시를 구하고 나머지를 다시 나누기 때문에 연산 의존성이 길게 이어집니다. V8, Boost, musl에서 쓰는 두 번째 방법은 각 필드를 독립적으로 계산합니다. Cassio Neri가 2020년에 제시한 방법은 64비트 곱셈 결과의 상위 절반과 하위 절반을 재사용하며, 이 글에서는 이를 비교 기준으로 삼습니다. Joffe의 V1은 `time / 60`과 `time / 3600`을 병렬로 계산한 뒤 뺄셈으로 초와 분을 구해 연산 의존 사슬을 끊습니다.

V2는 고정소수점 연산을 사용합니다. 2³²/3600 + 1을 곱해 상위 32비트에서 시를 구하고 하위 비트에 60을 곱해 분을 구합니다. 초도 같은 방식으로 구합니다. V3는 앞선 글의 모듈로 연산 기법을 응용합니다. 60 = 64 − 4이므로 `(time + 4*tmin) % 64`로 초를 계산합니다. 밀리초, 윤초, ARM NEON SIMD를 위한 버전과 Consroe의 SWAR 변형도 있습니다. Apple M4 Pro에서 V1, V2, V3의 실행 시간은 각각 Neri 방식의 0.65배, 0.64배, 0.60배였습니다. Clang을 사용한 Ryzen 9 9950X3D에서는 V2와 V3가 모두 0.49배에 그쳤습니다. 이 기법은 Java의 ITU 라이브러리와 Elixir에도 적용됐습니다. 다만 빠른 변형은 제한된 입력 범위에서만 정확하고, 성능은 플랫폼에 따라 달라집니다. 저자는 대부분의 라이브러리에 V2가 가장 균형 잡힌 선택이라고 권합니다.

### Bonus

**동영상:**
[HTTP vs HTTPS Explained](https://www.youtube.com/watch?v=WvSVSbGo0wI)
> ByteByteGo의 동영상은 HTTP와 HTTPS를 비교하고, HTTPS가 TLS를 사용해 데이터를 암호화하고 서버를 인증함으로써 브라우저와 웹사이트 간 연결을 더 안전하게 만드는 방식을 설명합니다.

**이미지:**
![Top 12 Agent Skills You Should Know](https://substackcdn.com/image/fetch/$s_!6j7M!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2d0d1c6c-a864-4b20-b1fc-2d86c8ad2fab_2484x3002.png)
![9 Types of API Testing](https://substackcdn.com/image/fetch/$s_!m1c9!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8b053abe-404e-4bca-8e49-52a47392ab83_2484x3002.png)
![Forward Proxy, Reverse Proxy, and API Gateway Explained](https://substackcdn.com/image/fetch/$s_!4xag!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fac1ed471-18f6-45dd-ad5f-02bc6d96d375_2484x3002.png)
