---
title: "Newsletter #51"
date: 2025-08-31
tags: ["AI-Assisted", "Algorithms", "Data Structures", "Performance", "Claude Code", "HTTP", "Search Engine"]
categories: ["Newsletter"]
---

*안녕하세요, 여러분. 또 게으름을 피우는 시기가 돌아왔어요(사실 얼마 전까지 꽤 열심히 달려서 남은 소재도 많지 않고요). 이제는 내킬 때마다 일주일에 한두 편 정도 쓰려고 해요. 지난주에는 제 아이돌 ✨🌙에게서 ~~[Tìm mình trong thế giới hậu tuổi thơ](https://nhanam.vn/tim-minh-trong-the-gioi-hau-tuoi-tho-nha-nam)~~라는 책을 추천받았어요. 꽤 좋았으니 관심 있으면 읽어 보세요. 이제 Newsletter #51을 즐겨 주세요.*

## [p-fast trie: lexically ordered hash map](https://dotat.at/@/2025-08-04-p-fast-trie.html)

Tony Finch는 자신도 좋은 아이디어인지 확신하지 못하는 자료 구조를 구상합니다. 키의 사전식 순서를 유지하는 해시 맵인 "p-fast trie"입니다. qp-trie처럼 트리와 내부 포인터를 유지하는 대신, 모든 키에서 키 자체보다 짧은 접두사를 전부 여러 층으로 나뉜 해시 맵에 저장합니다. 각 접두사는 내부 노드 하나에 해당합니다. 키는 6비트씩 끊은 비트열로 다룹니다. 각 내부 노드에는 다음 6비트 조각 중 어떤 것이 존재하는지 표시하는 64비트 비트맵과, popcount를 이용해 압축한 배열이 들어 있습니다. 배열은 바로 앞에 있는 리프를 가리킵니다. 리프는 순서대로 원형 연결 리스트를 이루므로 바로 앞의 리프를 찾으면 바로 뒤의 리프도 알 수 있습니다. 정확히 일치하는 키는 해시 맵을 한 번 조회해 O(1)에 찾습니다. 직전이나 직후의 키는 접두사 길이에 대해 이진 탐색을 하므로 qp-trie의 O(k) 대신 O(log k)가 걸립니다(k는 키 길이입니다).

저자는 단점도 솔직히 밝힙니다. p-fast trie는 내부 노드가 많이 필요해 메모리를 훨씬 많이 씁니다. 삽입과 삭제 때 접두사 여러 개를 한꺼번에 갱신해야 하므로 멀티스레드 환경에서 안전하게 구현하기 어렵습니다. 긴 접두사 사이를 오가면 qp-trie보다 CPU 캐시 효율도 낮아집니다. 그래도 직전이나 직후의 키를 찾을 때 두 번이 아닌 한 번만 순회하면 된다는 장점이 있습니다. 자료 구조를 설계할 때 엔지니어가 어떤 절충점을 고려하는지 살펴볼 수 있는 짧은 글입니다.

## [Big O vs Hardware: Better Complexity ≠ Better Performance](https://blog.codingconfessions.com/p/big-o-vs-hardware)

Abhinav Upadhyay는 알고리즘의 복잡도가 더 좋다고 해서 실제 하드웨어에서도 더 빨리 실행된다는 보장은 없다고 지적합니다. 성능의 "철칙"(Iron Law)에 따르면 실행 시간은 실행해야 할 명령어 수와 CPU가 사이클당 완료하는 명령어 수(IPC)에 좌우됩니다. 글은 최대공약수(GCD)를 구하는 세 알고리즘을 비교합니다. 뺄셈을 쓰는 유클리드 알고리즘은 O(max(a, b))이고, 나머지 연산을 쓰는 유클리드 알고리즘은 O(log(max(a, b)))입니다. 세 번째는 Stein의 이진 알고리즘입니다. 입력이 아주 크면 나머지 방식은 뺄셈 방식보다 약 10,000배 빠릅니다. 그러나 a = 130000, b = 13에서는 뺄셈 방식이 거의 10,000번 반복하고도 한 단계만 필요한 나머지 방식보다 먼저 끝납니다. Intel Skylake에서는 덧셈과 뺄셈의 지연 시간이 1사이클이고 사이클당 4개를 실행할 수 있지만, 정수 나눗셈에는 42~95사이클의 지연이 있기 때문입니다.

Stein 알고리즘은 하드웨어에 더 잘 맞습니다. 나눗셈 대신 비트 시프트와 끝에 연속된 0비트를 세는 명령을 사용해 명령어 수를 줄이고 높은 IPC를 유지합니다. 저자가 [1, 100000) 범위에서 5씩 증가하는 수들의 쌍을 측정했을 때는 Stein이 가장 빨랐습니다. 나머지 방식은 실행 명령어가 130억 개로 가장 적었으나 IPC가 0.15에 불과해 가장 느렸습니다. 뺄셈 방식은 명령어를 970억 개나 실행했는데도 1.5초 먼저 끝났습니다. 대규모 데이터에서는 여전히 Big O가 중요합니다. 실제 속도를 높이려면 CPU 명령어마다 드는 비용을 이해하고 perf 같은 도구로 측정하며, 입력 크기에 따라 알고리즘을 조합하는 것도 고려해야 합니다.

## [Claude Code Is All You Need](https://dwyer.co.za/static/claude-code-is-all-you-need.html)

vim으로 모든 일을 해 오던 Gareth Dwyer는 Anthropic의 터미널용 AI 코딩 도구 Claude Code를 몇 주간 사용하고 세 가지를 배웠다고 합니다. 높은 자율성을 부여합니다(실제 서버에서도 권한 확인을 생략하는 모드로 실행했습니다). 입력을 충분히 제공합니다. 출력 품질은 컨텍스트에 비례합니다. 또 UI를 뜻밖에 잘 설계합니다. 약 500단어짜리 명세 파일에서 명령 한 번으로 SplitWise의 복제품 SmartSplit을 만든 일이 대표적입니다. 다만 모델은 여전히 일관성이 부족하고, 명세가 부실하면 완전히 망가진 앱이 나왔습니다. 저자는 모델이 PHP 코드를 잘 작성한다고 느꼈고, 프레임워크는 주로 AI보다 사람에게 도움이 된다고 봅니다.

저자가 보는 Claude Code의 강점은 모델을 계속 호출하는 단순한 루프에 있습니다. 이 루프를 VPS에서 "자율 운영 스타트업"으로 확장해 봤습니다. Claude가 스스로 프롬프트를 쓰고 아이디어를 고른 뒤 Nginx와 인증서까지 갖춘 웹 앱을 만들었습니다. 아이디어 자체는 터무니없었고, 실험은 결국 사용 정책 위반으로 차단됐습니다. 실제 업무에서는 익숙하지 않은 Laravel/MySQL 애플리케이션을 저렴한 VPS로 옮기는 데 Claude Code를 활용했습니다. 여전히 지켜봐야 했지만 16~32시간을 아낀 것으로 추산합니다. HackerNews 댓글에 점수를 매기는 플러그인, 포스터 제작 도구, 은행 거래 명세 분류에도 활용했습니다. 이번 글만큼은 거의 전부 직접 썼습니다. 모델은 창작보다 내용을 정리하는 데 더 능하다고 느꼈기 때문입니다.

## [HTTP is not simple](https://daniel.haxx.se/blog/2025/08/08/http-is-not-simple/)

거의 30년 동안 클라이언트 측 HTTP 코드를 작성하고 IETF의 HTTP 명세 작성에 참여해 온 curl 개발자 Daniel Stenberg는 "HTTP는 단순한 프로토콜"이라는 생각에 반박합니다. HTTP/1은 읽을 수 있는 텍스트이고 누구나 telnet으로 서버에 접속해 GET 요청을 직접 입력할 수 있어 쉬워 보입니다. 내부 동작은 훨씬 복잡합니다. 헤더는 줄 단위로 구성됩니다. 명세에 줄 길이 제한이 없고, 끝은 CRLF이지만 때로는 LF만 쓰이며, UTF-8 텍스트가 아닌 옥텟 시퀀스입니다. 공백이 필수인 곳도 있고 선택 사항인 곳도 있으며, 토큰은 큰따옴표 안에 들어갈 수도 있습니다. 본문이 끝나는 곳을 정하는 방법이 적어도 세 가지(Content-Length, chunked encoding, Connection: close)라 여러 보안 취약점의 원인이 됩니다. 텍스트로 된 숫자를 파싱할 때는 오버플로, 부호, 앞에 붙는 0을 고려해야 합니다. 헤더를 합치거나 다음 줄로 "접어" 쓸 수도 있습니다.

파이프라이닝이나 100 응답 코드처럼 명세에는 있어도 좀처럼 쓰기 어려운 기능도 있습니다. GET과 함께 본문을 보내는 방식은 폭넓게 호환되지 않아 QUERY 메서드가 제안됐습니다. 브라우저가 오류를 내기보다 사용자의 의도를 추측하는 일이 흔해 다른 소프트웨어도 명세를 따르기보다 브라우저를 흉내 내야 합니다. "HTTP/1.1"은 적어도 40개의 RFC에 등장합니다. RFC 9110~9112만 해도 95,740단어라 쉬지 않고 읽는 데 7시간 넘게 걸립니다. 저자는 복잡성이 성공에 따르는 대가일 수 있다고 봅니다. DNS나 SMTP도 단순하게 시작해 차츰 복잡해졌으며, HTTP도 앞으로 더 복잡해질 것입니다.

## [Building a web search engine from scratch in two months with 3 billion neural embeddings](https://blog.wilsonl.in/search-engine/)

Wilson Lin은 두 달 만에 웹 검색 엔진을 처음부터 만든 과정을 이야기합니다. 검색 결과에 저품질 SEO 콘텐츠가 갈수록 많이 섞이는 한편 트랜스포머 기반 텍스트 임베딩 모델은 자연어를 아주 잘 이해하게 됐다는 두 가지 관찰에서 출발했습니다. 목표는 키워드를 대조하는 데 그치지 않고 검색어 전체의 의도를 파악하는 것이었습니다. 웹페이지를 정규화해 메뉴, 바닥글, 댓글 영역을 없애고 의미 있는 텍스트만 남겼습니다. 그런 뒤 spaCy 모델로 텍스트를 문장 단위로 나눴습니다. 간접적으로 무언가를 가리키는 문장의 의미가 사라지지 않도록 각 문장에 섹션 제목이나 목록 앞의 도입 문장을 컨텍스트로 붙였습니다.

대규모 처리에서는 GPU 200개를 갖춘 클러스터가 SBERT 임베딩 벡터 30억 개를 생성했습니다. 크롤러 수백 개가 최고 초당 5만 페이지를 처리해 2억 8,000만 페이지를 인덱싱했습니다. RocksDB와 HNSW는 CPU 코어 200개, RAM 4TB, SSD 82TB에 걸쳐 샤딩했으며 쿼리의 종단 간 지연 시간은 약 500ms였습니다. 글은 객체 스토리지와 PostgreSQL을 차례로 포기하고 RocksDB로 옮긴 이유, Hetzner와 Oracle Cloud, Runpod를 선택해 비용을 AWS의 수십 분의 1로 줄인 과정도 다룹니다. 가장 큰 교훈은 검색에 나오지 않으면 아무 소용이 없으므로 양 자체가 품질이라는 점, 그리고 크롤링과 콘텐츠 필터링이 가장 어렵다는 점입니다. 앞으로는 Common Crawl을 활용하고, 정적 임베딩 모델을 쓰고, 크롤러를 Rust로 다시 작성하고, 고품질 콘텐츠에 집중하는 인덱스를 만드는 방안을 살펴봅니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![What is the SOLID Principle?](https://substack-post-media.s3.amazonaws.com/public/images/7136a64a-5300-4eed-852f-cdaf6cf73c6a_3000x3900.png)
![Common HTTP Status Codes](https://substack-post-media.s3.amazonaws.com/public/images/fe53c806-a56f-4004-97e8-bbc6b5b9eb3d_3000x3900.jpeg)
![How Clean Architecture Works?](https://substack-post-media.s3.amazonaws.com/public/images/db0481bd-807d-419c-a71e-913a13cb855e_1280x808.jpeg)
![How does Docker Work?](https://substack-post-media.s3.amazonaws.com/public/images/ba21dab1-a39e-4c3a-a815-08d8be09de49_2360x2492.png)
![A Guide to Top Caching Strategies](https://substack-post-media.s3.amazonaws.com/public/images/7f891bc7-8657-47ff-8974-efcfcc0f0bb1_2250x2624.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
