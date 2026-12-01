---
title: "Newsletter #18"
date: 2025-05-05
tags: [ "AI-Assisted", "Git", "UI Design", "Java", "Distributed Locking", "Markdown", "AI Coding" ]
categories: [ "Newsletter" ]
---

*Newsletter #18을 즐겨 주세요.*

## [No Longer My Favorite Git Commit](https://mtlynch.io/no-longer-my-favorite-git-commit/)

Michael Lynch는 David Thompson이 "My favourite Git commit"에서 극찬한 커밋을 다시 살펴봅니다. 공백 문자 하나를 바꾼 일을 설명하려고 커밋 메시지에 여섯 문단과 코드 조각 다섯 개를 넣어 디버깅 과정을 자세히 기록했습니다. 저자는 검색하기 쉽고 작성자가 오류를 조사한 과정이 드러난다는 점을 인정하면서 세 가지 약점을 지적합니다. 가장 중요한 정보가 끝에 몰려 있고, 근본 원인이 명확하게 설명되지 않았으며, 외부 코드에 대한 참조에 링크나 커밋 해시가 없어 독자가 문제를 재현할 수 없습니다. 직접 조사해 보니 템플릿 파일 `routes.conf.erb`에 UTF-8 줄 바꿈 없는 공백 문자가 실수로 들어간 것이 원인이었습니다. Ruby 1.9.3은 기본적으로 파일을 US-ASCII로 읽기 때문에 테스트가 실패했습니다.

저자는 기사 작성의 "역피라미드" 방식으로 메시지를 다시 썼습니다. 변경 요약을 맨 앞에 두고 원인과 수정 방법을 설명한 다음, 기존 내용 대부분을 "이 문제를 어떻게 발견했는가" 절에 담고 낯선 문자를 넣은 커밋의 링크를 덧붙였습니다. 기술적 세부 사항은 남겨 둘 가치가 있습니다. 개발을 막 시작한 사람이라면 커밋 이력을 훑는 독자도 변경이 무엇을 하고 왜 필요한지 곧바로 알도록 정보를 배치하라는 교훈을 얻을 수 있습니다.

## [Our interfaces have lost their senses](https://wattenberger.com/thoughts/our-interfaces-have-lost-their-senses)

Amelia Wattenberger는 디지털 인터페이스가 갈수록 "평평해지고" 감각적 경험을 덜 제공한다고 봅니다. 초기 컴퓨터는 천공 카드, 케이블, 스위치를 몸으로 다루는 경험이었습니다. 이후 명령줄, 실제 물건을 흉내 낸 버튼이 있는 그래픽 인터페이스, 모든 것이 유리 뒤에 있는 터치스크린이 등장했습니다. AI 챗봇이 늘면서 질감과 색, 모양도 잃었습니다. 사진을 편집하거나 설정을 조정하거나 무언가를 배우고 싶을 때도 텍스트 입력창 하나만 남았습니다. 저자는 모든 마찰을 없애면 의미도 사라진다고 지적합니다. 소셜 미디어를 스크롤하기는 쉽지만 반죽을 치대거나 악기를 연주하거나 스케치하는 일에서 만족감이 생깁니다. 저자는 타이핑이 그림을 그리는 것처럼 느껴지게 만들어야 했는데 오히려 그림 그리기를 타이핑으로 바꿨다고 말합니다.

저자가 제시하는 방향은 사람의 몸에 맞는 인터페이스를 설계하는 것입니다. 컴퓨터는 텍스트, 시각 자료, 소리, 진동으로 응답하고, 사람은 키보드, 끌어다 놓기, 탭과 스와이프, 몸짓, 음성으로 입력할 수 있습니다. 진정한 강점은 말하면서 마우스를 클릭하는 등 여러 방식을 한꺼번에 결합하는 데 있습니다. 저자는 앞으로의 인터페이스가 대화 기록에만 머무르지 않고 눈에 보이는 결과물을 두고 함께 작업할 수 있게 하기를 바랍니다. 여러 방식을 동시에 지원하고 주변 맥락에도 반응해야 합니다. 예로 사용자가 말하거나 입력하면 생각을 카드로 정리해 주는 실험적 도구를 보여 줍니다.

## [Labeled Breaks in Java: Useful Tool or Code Smell?](https://www.baeldung.com/java-labeled-break)

Baeldung에 실린 Leo Helfferich의 글은 Java의 라벨이 붙은 `break`와 `continue`를 살펴봅니다. Java 1.0부터 있던 기능으로 그 뒤 거의 바뀌지 않았습니다. 보통의 `break`는 가장 안쪽 반복문만 빠져나갑니다. 라벨을 붙이면 이름을 붙인 바깥 반복문에서 바로 빠져나갈 수 있습니다. 아래 코드의 `break outer;`는 중첩 반복문 두 개를 모두 종료합니다. 중첩 리스트를 검색할 때 플래그 변수나 추가 조건 없이 결과를 찾는 즉시 멈출 수 있다는 것이 이점입니다. 반복문이 여러 겹일 때도 어떤 반복문을 종료할지 정확하게 제어할 수 있습니다.

```java
outer: // <-- label
for (int i = 0; i < 5; i++) {
    for (int j = 0; j < 5; j++) {
        println(i + ", " + j);
        if (j == 2) {
            break outer; // 바깥 반복문을 빠져나감
        }
    }
}
```

라벨은 코드를 GOTO 문처럼 보이게 해 유지보수 담당자가 이해하기 어렵게 만들 수 있습니다. 특히 `x:`처럼 이름을 아무렇게나 지으면 더 그렇습니다. 큰 프로젝트에서는 라벨이 붙은 반복문을 수정하다가 그에 의존하는 부분을 망가뜨리기도 쉽습니다. 저자는 로직을 별도 메서드에 분리하거나 Stream API의 `flatMap`과 `anyMatch`를 사용하는 등 더 명확한 대안을 제시합니다. Kotlin의 문법(`outer@`와 `break@outer`) 및 Java와 거의 같은 JavaScript 문법과도 비교합니다. 라벨은 드물고 복잡한 상황에서 가독성을 해치지 않을 때만 쓰는 편이 좋다고 결론짓습니다.

## [Distributed Locking: A Practical Guide](https://www.architecture-weekly.com/p/distributed-locking-a-practical-guide)

Oskar Dudycz는 여러 컴퓨터나 마이크로서비스에서 애플리케이션을 실행할 때 공유 리소스를 한 번에 한 프로세스만 다룰 수 있게 하는 분산 락을 설명합니다. 여러 프로세스가 같은 레코드에 쓰거나, 메시지가 여러 번 전달되거나, 예약 작업이 여러 노드에서 실행될 때 필요합니다. 노드가 락 관리자에게 요청을 보내고 아무도 락을 보유하고 있지 않으면 락을 얻은 뒤, 중요한 작업을 하고 락을 해제합니다. 노드에 장애가 나면 TTL이나 임시 노드(ephemeral)가 락을 자동으로 제거해 "좀비" 락을 막습니다. 저자는 네 가지 선택지를 비교합니다. Redis의 `SET ... NX EX`는 단순하고 빠르지만 네트워크가 분할되면 위험이 있습니다. ZooKeeper나 etcd는 과반 합의로 강한 일관성을 보장하지만 운영 부담이 더 큽니다. `SELECT ... FOR UPDATE`나 PostgreSQL의 advisory lock 같은 데이터베이스 락은 데이터베이스가 하나일 때 편리하지만 확장하기 어렵습니다. Kubernetes에서 복제본을 하나만 실행하면 락은 필요 없지만 확장성과 고가용성을 포기해야 하며, 때로는 파드가 잠시 두 개 생길 수도 있습니다.

글은 데드락, 락 경합, 단일 장애점, 시계 오차, 네트워크 파티션 같은 위험도 다룹니다. TTL은 락이 영구히 남는 일을 막아 줄 뿐입니다. 락이 만료돼도 이전 프로세스의 작업이 자동으로 멈추지 않으므로 작업이 너무 오래 걸리거나 연결이 끊기는 경우를 고려해야 합니다. 저자는 가능하면 분산 락을 피하고, 락이 많으면 병렬성이 떨어지므로 필요한 곳에만 쓰라고 권합니다. 기존 인프라에 맞는 도구를 고르고, 만료 시간이 있는 락으로 언제나 장애에 대비하라고도 합니다.

## [If it is worth keeping, save it in Markdown](https://p.migdal.pl/blog/2025/02/markdown-saves)

Piotr Migdał은 인터넷에 올린 콘텐츠는 언젠가 사라진다는 사실로 글을 시작합니다. 사이트를 개편하면 링크가 바뀌고, 플랫폼이 문을 닫거나 로그인과 구독 결제 뒤에 콘텐츠를 숨깁니다. 직접 호스팅하는 사이트도 갱신을 잊거나 업그레이드 뒤 데이터베이스가 망가져 사라질 수 있습니다. 저자가 보기에 가장 오래가는 방법은 UTF-8로 인코딩한 Markdown 일반 텍스트입니다. 어느 컴퓨터에서나 전용 소프트웨어 없이 읽을 수 있습니다. Markdown이 표시 방식까지 세세하게 지정하지 않도록 설계된 점도 "최소한의 표현력" 원칙에 따른 장점입니다. 저자는 Obsidian으로 메모하고 정적 사이트 생성기로 블로그를 씁니다. 둘 다 Markdown 파일을 저장하므로 공유하거나 플랫폼을 옮기기 편합니다.

저자의 방식은 실용적입니다. 보관할 만한 콘텐츠를 만나면 Markdown 파일로 복사하고, 게시 날짜와 출처, 태그를 frontmatter에 기록합니다. 오래된 콘텐츠를 다시 찾고 있는 자신을 발견하면 바로 저장합니다. 한 번 다시 찾을 가치가 있다면 계속 보관할 가치도 있기 때문입니다. 형식 변환에는 pandoc을, Medium이나 Reddit에는 전용 도구를, PDF 콘텐츠 추출에는 AI를, 버전 관리와 백업에는 Git을 사용합니다. 아직 Markdown으로 옮길 시간이 없더라도 사용하는 서비스의 데이터를 정기적으로 내려받습니다.

## [The Software Engineering Identity Crisis](https://annievella.com/posts/the-software-engineering-identity-crisis/)

Annie Vella는 AI 시대에 소프트웨어 엔지니어가 겪는 정체성 위기를 분석합니다. 많은 사람이 까다로운 버그를 추적하거나 느린 알고리즘을 최적화하는 등 직접 만드는 즐거움 때문에 이 직업을 택했습니다. AI 코딩 도우미는 이들을 창작자에서 조정자로, 만드는 사람에서 감독하는 사람으로 바꾸고 있습니다. 변화는 이미 시작됐습니다. Google은 새 코드의 4분의 1 이상을 AI가 생성한다고 밝혔고, Y Combinator의 CEO는 소속 스타트업 약 4분의 1이 코드의 95%를 AI로 작성한다고 말했습니다. Andrej Karpathy의 "vibe coding"은 "어떻게"보다 "무엇을"에 집중합니다. 코드를 완전히 잊고도 여전히 엔지니어라고 할 수 있는지 묻게 합니다. 저자는 자신이 마지못해 관리자로 전환한 경험을 떠올립니다. 복사된 코드와 다시 수정된 코드가 크게 늘었다는 GitClear 연구와, AI에 대한 신뢰가 처음에는 높다가 빠르게 떨어지는 경향을 보여 준 연구도 인용합니다.

글의 전망은 비관적이지 않습니다. 산업혁명기의 장인처럼 엔지니어도 적응할 수 있으며, 소통, 전체를 보는 사고, 모호함을 다루는 능력처럼 오래가는 기술은 더 중요해집니다. 저자는 진자처럼 직접 코드를 쓰는 방식, AI를 조정하는 방식, 둘을 결합하는 방식 사이를 오가자고 제안합니다. 저자는 AI가 엔지니어의 일자리를 빼앗는다고 보지 않습니다. 오히려 다른 전문가에게 넘겼던 역할을 다시 맡을 기회를 준다고 봅니다. 사용자 요구와 비즈니스에 미치는 영향을 이해하는 일부터 시스템 설계와 운영까지 그 범위에 들어갑니다.

## [Revenge of the junior developer](https://sourcegraph.com/blog/revenge-of-the-junior-developer)

Sourcegraph의 Steve Yegge는 프로그래밍이 서로 겹치는 여섯 물결을 겪고 있다고 봅니다. 기존 프로그래밍(2022년), 코드 자동 완성 기반 프로그래밍(2023년), 채팅 기반 프로그래밍(2024년), 코딩 에이전트(2025년 상반기), 에이전트 클러스터(2025년 하반기), 에이전트 팀(2026년)입니다. 저자가 말하는 "vibe coding"은 LLM에 코드를 쓰게 하고, 결과를 돌려주고, 다음 작업을 요청하는 흐름을 계속 반복하는 방식입니다. 이런 작업 방식은 모든 물결에 걸쳐 이어질 것이라고 봅니다. Claude Code나 Aider 같은 코딩 에이전트는 스스로 작업 티켓을 읽고, 버그를 찾고, 수정안을 제안하고, 테스트를 작성할 수 있습니다. 그래도 작업을 잘게 나눠 주고 세심하게 지켜봐야 합니다. 저자는 에이전트 하나에 시간당 약 10~12달러가 든다고 추산하며, 개발자가 여러 에이전트를 병렬로 실행하면 기업은 개발자 한 명당 훨씬 큰 LLM 예산을 잡아야 한다고 말합니다.

"복수" 이야기는 글 끝에 나옵니다. 앞서 쓴 "The Death of the Junior Developer"의 예상과 달리, 신입 개발자는 경력 많은 개발자보다 훨씬 빠르게 AI를 받아들입니다. 많은 베테랑은 기존 방식에 이미 많은 것을 투자했고 처음부터 다시 배우는 일을 지위를 잃는 것처럼 여겨 반발합니다. AI가 개발자보다 뛰어나다는 증명이 필요한 게 아니라, 개발자가 AI를 활용해 더 뛰어나져야 한다는 것이 저자의 메시지입니다. 연말이 되면 소프트웨어 엔지니어는 직접 코드를 덜 쓰고 주로 에이전트를 감독할 것이므로 가능한 한 빨리 적응하라고 권합니다. 어디서 시작해야 할지 모르겠다면 신입 개발자에게 물어보라고 합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![How does SSO Work?](https://substack-post-media.s3.amazonaws.com/public/images/111cec1b-a195-4ff5-963c-714ceecd01ab_1280x1664.gif)
![How Java Virtual Threads Work?](https://substack-post-media.s3.amazonaws.com/public/images/b415d54d-0dbd-428d-a09c-3de0332c0f71_1280x1502.gif)
![Memcached vs Redis](https://substack-post-media.s3.amazonaws.com/public/images/8ef255cc-ebbb-4710-9faf-f366274a2bef_1280x1373.gif)
![The Shopify Tech Stack](https://substack-post-media.s3.amazonaws.com/public/images/2370fff4-b515-484e-a081-4ce73b2c62c2_1280x1566.gif)

## Bonus 2: [ByteByteGo](https://bytebytego.com/)의 흥미로운 동영상

[What Are AI Agents Really About?](https://www.youtube.com/watch?v=eHEHE2fpnWQ)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
