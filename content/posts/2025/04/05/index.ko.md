---
title: "Newsletter #10"
date: 2025-04-05
tags: ["AI-Assisted", "Newsletter", "Engineering Culture", "Git", "Java", "Code Review", "Algorithms"]
categories: [ "Newsletter" ]
---

*Newsletter #10을 즐겨 주세요.*

## [Gaining Years of Experience in a Few Months](https://marcgg.com/blog/2025/02/11/high-growth/)

Drivy의 전 엔지니어링 부사장 Marc G. Gauthier는 경력을 쌓으며 얼마나 빠르게 배울 수 있는지에 관한 질문에 이어 이 글을 씁니다. 평소보다 훨씬 많이 배워 몇 달 만에 몇 년치 경험을 쌓는 듯한 짧은 시기가 있습니다. 저자에게는 2019년에 Getaround가 Drivy를 인수했을 때가 그랬습니다. 큰 압박과 촉박한 기한 속에서 기술, 아키텍처, 소통, 관리, 비즈니스, 제품 문제를 동시에 다뤄야 했습니다. 저자는 이런 경험을 단순히 "안전지대에서 벗어나는" 일과 구분합니다. 현재 역량을 넘어서는 일이라 실패 위험이 더 크고 오래 지속하기 어렵습니다.

저자는 일을 네 영역으로 나눠 설명합니다. 안락 영역은 안전하지만 장기적으로 뒤처지기 쉽습니다. 학습 영역에서는 감당할 만한 도전을 하며, 경력의 대부분을 여기에서 보내는 것이 좋습니다. 급성장 영역에서는 1년이 여러 해의 경험에 맞먹지만 오래 지속할 수 없고 누구에게나 기회가 오는 것도 아닙니다. 급성장 영역에 너무 오래 있으면 번아웃 영역에 이릅니다. 학습과 급성장을 번갈아 경험하거나, 힘든 시기 뒤에는 안락 영역에서 회복한 후 학습 영역으로 돌아가는 등 영역 사이를 오가는 방법을 제안합니다. 안락 영역에는 너무 오래 머물지 않아야 합니다. 급성장할 기회가 오면 집중해서 활용하되 건강에는 늘 주의를 기울이라고 당부합니다. 번아웃에 이르면 얻은 것이 모두 무의미해지기 때문입니다.

## [Writing Better Commit Messages](https://refactoringenglish.com/chapters/commit-messages/)

Michael Lynch는 *Refactoring English*의 한 장에서 커밋 메시지를 가볍게 여기면 "Fix bug"나 "Update UI"처럼 의미 없는 한 줄을 쓰게 된다고 말합니다. 저자에 따르면 커밋 메시지의 가장 중요한 독자는 코드 리뷰어입니다. 그다음은 팀원, 라이브러리를 사용하는 고객, 나중에 버그를 조사할 사람, 릴리스 노트 생성기 같은 자동화 도구입니다. 그래서 기사 작성의 "역피라미드" 구조처럼 가장 중요한 정보를 맨 앞에 두고, 긴 커밋 메시지는 소제목으로 나누라고 권합니다.

첫 줄은 `git log --oneline`과 GitHub 변경 이력에 표시되므로 가장 중요합니다. 구현 방법보다 변경의 효과를 설명해야 합니다. 예를 들어 "여러 사람이 동시에 가입할 때 데이터베이스 손상을 방지합니다"처럼 씁니다. 본문에는 사용자에게 미치는 영향과 특히 변경 동기를 설명합니다. 변경이 왜 필요한지, 어떤 제약 때문에 이 해법을 골랐는지를 담습니다. 필요에 따라 호환성을 깨는 변경, 쉽게 찾기 어려운 참고 링크, 새 의존성을 추가한 이유, 관련 이슈, 테스트 방법과 한계, 검토한 대안을 넣을 수 있습니다. 코드만 봐도 명백한 내용, 일시적인 논의, 미리보기 링크는 생략합니다. 유지보수에 꼭 필요한 세부 사항은 코드 자체에 남겨야 합니다.

## [The Rotation Program That Keeps This Startup's Engineers Learning — and Not Leaving](https://review.firstround.com/the-rotation-program-that-keeps-this-startups-engineers-learning-and-not-leaving/)

First Round Review는 Checkr의 엔지니어링 부사장 Krista Moroder와의 인터뷰에서 조직의 퇴사율을 거의 0으로 낮춘 순환 근무 프로그램을 소개합니다. 교사였던 Moroder는 교무실에서 한 가지 방법을 배웠습니다. 곁에서 챙겨 주는 교사가 있는 학생 이름에 스티커를 붙이면 누구도 챙기지 않는 학생을 쉽게 발견할 수 있었습니다. 각 엔지니어를 추적하는 스프레드시트로 이 아이디어를 다시 구현했습니다. 엔지니어가 2~3년 뒤 떠나는 데에는 지분 외에도 더는 배우지 못해 지루해진다는 이유가 있고, AI의 물결에 뒤처질까 하는 불안 때문에 이 점이 더 뚜렷해진다고 봅니다.

프로그램은 세 단계로 이루어집니다. 먼저 순환 근무나 부서 간 태스크포스에 참여했는지, 여러 팀에서 일해 봤는지, 새 역할을 위한 교육을 받았는지 표시하는 "스티커" 표를 만듭니다. 엔지니어마다 3년 차가 되기 전에 적어도 한 칸에 표시하는 것이 목표입니다. 그다음 표를 분기별 우선순위와 대조해 필요한 곳에 사람을 배치합니다. 정식으로 팀을 옮기기 전에는 충분히 이야기를 나눕니다. 순환 근무의 약 절반은 새 팀에 남는 것으로 끝났고, 한 AI 태스크포스는 정식 팀이 됐습니다. 관리자들이 가장 유능한 인력을 내보내도록 설득할 때는 특정 사람 없이는 일이 돌아가지 않는다면 후임 육성에 문제가 있다는 뜻이며, 조직 전체가 함께 A를 받아야 한다고 설명했습니다. 스태프급 이상 엔지니어의 약 60%가 6년 이상 재직하고 있습니다.

## [Judge Your Coworkers](https://blog.staysaasy.com/p/judge-your-coworkers)

Stay SaaSy의 글은 저자가 "상호 보장된 평범함"(Mutually Assured Mediocrity)이라고 부르는 상태를 경고합니다. 모두 평균 수준에 머무는 가운데 자기 약점이 드러날까 두려워 서로 비판하지 않기로 암묵적으로 합의하는 것입니다. 회사가 커지면서 이런 상태는 서서히 생깁니다. 새 부서가 생기고 "우리 일을 모르니 자기 일이나 하세요"라는 말이 방패가 됩니다. 리더는 자신이 평가받지 않으려고 남을 평가하지 않고, 결국 솔직하게 말한 사람이 불이익을 받습니다.

저자는 이를 피하려면 직원이 동료를 건전하게 평가하도록 장려하되 세 가지 원칙을 지키라고 제안합니다. 공개적으로 동료를 평가하지 않고 직속 관리자와 비공개로 공유하거나 동료 평가에서 다룹니다. 성과 문제의 처리는 항상 비공개로 진행합니다. 완벽한 동료와 일할 수 있다고 누구에게도 약속하지 않습니다. 관리자는 직원이 동료의 성과에 관해 의견을 갖기를 기대한다고 처음부터 분명히 밝히고, 6~12개월마다 그 의견을 물어야 합니다. 누군가를 칭찬할 때는 일을 잘한다는 것이 무엇인지, 직급별로 어떻게 다른지 가르칠 기회입니다. 누군가를 비판할 때는 성과 문제나 역할에 관한 오해를 일찍 발견할 수 있습니다. 예를 들어 제품 관리자와 프로젝트 관리자는 서로 다른 역할입니다. 책임을 묻지 않는 것은 회사가 직원에게 할 수 있는 최악의 일 중 하나이며, 소프트웨어 업계의 "비난하지 않는" 문화는 지나치게 멀리 갔다는 것이 글의 결론입니다.

## [My LLM Codegen Workflow ATM](https://harper.blog/2025/02/16/my-llm-codegen-workflow-atm/)

Harper Reed는 현재 대규모 언어 모델(LLM)로 코드를 생성하는 과정을 세 단계로 정리합니다. 아이디어를 다듬어 명세로 만들고, 계획을 세우고, 작은 단위로 반복해 실행합니다. 새 프로젝트에서는 대화형 모델이 질문을 하나씩 던지게 해 아이디어를 `spec.md` 파일로 정리합니다. 그 명세를 추론 모델에 넘겨 작은 단계로 나누고, 각 단계에 코드 생성 도구에 줄 프롬프트를 작성해 `prompt_plan.md`에 저장합니다. 세션 사이의 진행 상태를 유지하기 위해 `todo.md`도 함께 둡니다. 계획 단계 전체에는 약 15분이 걸립니다. 실행할 때는 Claude나 Aider를 직접 쓰는 편을 선호합니다. 프롬프트를 하나씩 붙여 넣고 테스트를 실행합니다. 통과하면 다음 단계로 넘어가고, 실패하면 repomix로 코드를 묶어 모델에 보내 디버깅합니다.

기존 프로젝트에서는 repomix와 mise 태스크로 필요한 맥락을 묶고, 프롬프트를 사용해 코드를 리뷰하거나 GitHub 이슈를 만들거나 빠진 테스트를 찾습니다. 저자는 스키를 타고 너무 빠르게 내려갈 때처럼 모든 일이 순식간에 진행되어 통제력을 잃기 쉽다고 인정합니다. 그래서 계획과 테스트가 필요합니다. 이런 작업 방식은 주로 한 사람을 전제로 하므로 팀에 적용하기 어렵다고도 지적합니다. 모델이 실행되는 동안 다른 프로젝트의 아이디어를 구상하는 등 대기 시간을 활용하는 방법도 공유합니다.

## [Structured Logging in Spring Boot](https://www.javacodegeeks.com/structured-logging-in-spring-boot.html)

Java Code Geeks에 실린 Yatin Batra의 글은 Spring Boot에서 구조화 로깅(structured logging)을 구현하는 방법을 안내합니다. Logback의 기본 출력인 일반 텍스트 로그와 달리 구조화 로그는 JSON 같은 형식을 사용합니다. ELK나 Loki 같은 로그 집계 도구에서 분석하고 검색하고 필터링하기 쉽습니다. 저자는 `pom.xml`에 Logstash Logback Encoder 라이브러리를 추가하고 `src/main/resources`에 `logback-spring.xml` 파일을 만든 뒤, 예제 애플리케이션이 생성한 JSON 로그를 보여 줍니다.

고급 내용에서는 MDC(Mapped Diagnostic Context)로 각 로그 줄에 `userId`를 넣는 등 사용자 정의 필드를 추가하는 방법, Logstash로 로그를 보내는 방법, Loki로 로그를 보내도록 Promtail을 설정하는 방법을 다룹니다. 마지막으로 두 가지 표준 형식을 소개합니다. Elastic Common Schema(ECS)는 Elastic 생태계에서 로그 구조를 통일하고, Graylog Extended Log Format(GELF)은 Graylog 서버에 로그를 보내는 데 쓰입니다. 각 형식의 주요 필드와 장점도 비교합니다. 로그 중앙화가 거의 필수인 클라우드 애플리케이션에서 특히 유용한 접근입니다.

## [Secret Java Stream Hacks That Will Instantly Improve Your Coding Efficiency](https://gainjavaknowledge.medium.com/secret-java-stream-hacks-that-will-instantly-improve-your-coding-efficiency-8253d57d692b)

Medium에 실린 Gain Java Knowledge의 글은 Java Stream API로 코드를 간결하고 효율적으로 작성하는 데 도움이 되는, 잘 알려지지 않은 기법 몇 가지를 소개합니다. 대표적인 `Collectors.teeing()`은 같은 스트림을 서로 다른 두 컬렉터로 처리한 뒤 결과를 합칠 수 있게 합니다. 여러 번 순회하지 않고 한 번에 합계와 평균을 모두 구하는 식입니다. 조건이 처음으로 맞지 않을 때까지 요소를 가져오는 `takeWhile()`과 조건이 맞는 동안 요소를 건너뛰는 `dropWhile()`도 다룹니다. 두 메서드는 조건에 따른 필터링을 단순하게 만들어 줍니다.

저자는 병렬 스트림의 적절한 사용, 메모리 최적화, 스트림 내부의 예외 처리, 여러 연산의 조합 같은 고급 주제도 언급합니다. 상황에 맞는 컬렉터를 고르고, 스트림 연산에서 부작용을 피하고, 가능하면 메서드 참조를 사용하고, 연산 체인은 읽기 쉬운 수준으로 유지하라고 권합니다. 지연 평가(lazy evaluation)를 이해하고 대규모 데이터 세트를 다룰 때 성능을 고려하는 것도 중요합니다.

## [Death of a Thousand Nits: Code Review Best Practices](https://bitfieldconsulting.com/posts/code-review)

John Arundel은 *Code For Your Life*에서 발췌한 이 글에서 코드 리뷰의 긴장을 낮추고 실질적으로 도움이 되게 하는 방법을 이야기합니다. 첫 번째 제안은 짝을 이루어 리뷰하는 것입니다. pull request 댓글로 의견을 주고받는 대신 직접 대화하거나 화면을 공유합니다. 목소리와 표정은 훨씬 많은 정보를 전달합니다. 15초면 끝날 질문 하나로 며칠 동안 댓글을 주고받는 일을 줄일 수 있고, 사람들은 마주 보면 대체로 더 부드럽게 대합니다.

글로 리뷰해야 한다면 댓글 하나하나가 코드에 가치를 더해야 합니다. 스타일 차이는 지적할 필요가 없고, 문법을 모르면 직접 찾아봅니다. 코드를 왜 그렇게 작성했는지 모르겠으면 질문합니다. 더 좋은 방법을 제안하거나 버그가 의심될 때도 비판으로 적기보다 질문으로 표현합니다. 저자는 잘된 점으로 시작하고 격려로 끝맺으며 으스대는 말투를 피하라고 권합니다. 거친 피드백을 받는 쪽은 맞받아치기보다 그 안에서 맞는 말을 찾아봅니다. 순전히 스타일을 트집 잡는 말이라면 지나치거나 실제로 무엇이 문제인지 따로 물을 수 있습니다. 좋은 코드 리뷰 문화를 퍼뜨리는 가장 좋은 방법은 직접 모범을 보이는 것입니다.

## [Hash Functions Deep Dive](https://www.kirupa.com/data_structures_algorithms/hash_functions_deep_dive.htm)

Kirupa는 해시 함수의 기본부터 설명합니다. 해시 함수는 텍스트, 파일, 이진 데이터 같은 임의의 입력을 받아 고정 길이의 출력을 반환하며, 데이터 저장과 조회, 비밀번호 인증, 파일 무결성 확인, 디지털 서명, 중복 제거에 쓰입니다. 좋은 해시 함수가 갖춰야 할 기준은 여덟 가지입니다. 같은 입력에 늘 같은 출력을 내는 결정성, 균일한 분포, 빠른 계산(보통 O(1)), 작은 입력 변화에도 출력이 크게 바뀌는 눈사태 효과, 고정된 출력 길이, 적은 충돌, 역산의 어려움, 유사한 입력 간의 상관관계 부재입니다.

저자는 예시를 위해 JavaScript로 해시 함수를 직접 만듭니다. 문자열의 문자 코드를 더한 뒤 37처럼 소수인 테이블 크기를 기준으로 결과를 제한합니다. "hello"와 "olleh"가 같은 값을 내면서 곧 한계가 드러납니다. 문자 위치에 따라 가중치를 주면 이 사례는 해결할 수 있지만 여전히 거의 모든 기준을 통과하지 못합니다. 기존 해시 함수를 사용하라는 것이 교훈입니다. 저자는 128비트, 즉 16진수 32자리 출력을 내는 MD5를 각 기준과 대조합니다(MD5는 충돌 저항성이 필요할 때 더 이상 적합하지 않으며, 비밀번호 저장에는 전용 알고리즘이 필요합니다). 해시 함수는 고속 해시 테이블부터 비밀번호 보호와 다운로드 파일 검증까지 두루 쓰입니다.

## [XOR: A Deep Dive into the Exclusive OR Operation](https://www.chiark.greenend.org.uk/~sgtatham/quasiblog/xor/)

Simon Tatham은 XOR(배타적 논리합) 연산과 컴퓨터 과학에서의 응용을 깊이 살펴봅니다. XOR 연산은 입력 비트 두 개가 서로 다르면 1, 같으면 0이고, 교환 법칙과 결합 법칙을 만족합니다. 저자는 이 연산을 두 비트가 "서로 다름"을 비교하는 연산, 조건에 따른 비트 반전, 모듈로 2 덧셈, 1인 비트 수의 홀짝 계산으로 볼 수 있다고 설명합니다.

글은 이러한 성질에서 출발해 여러 응용을 살펴봅니다. 암호학에서는 XOR로 평문과 키스트림을 결합합니다. 어려운 부분은 적절한 키스트림을 생성하는 일이며, 이 기법만으로는 메시지 무결성을 보호할 수 없습니다. 그래픽에서는 XOR 연산을 한 번 더 적용해 픽셀 변경을 되돌릴 수 있습니다. 저자는 두 변수의 값 교환, 두 정수의 평균 계산, 올림 없는 덧셈도 설명하며 같은 연산을 여러 관점에서 이해할 수 있음을 보여 줍니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![SOAP vs REST vs GraphQL vs RPC](https://substack-post-media.s3.amazonaws.com/public/images/6b437484-1fd8-4b59-ba05-46bb3352b053_2904x2559.jpeg)
![SQS vs SNS vs EventBridge vs Kinesis](https://substack-post-media.s3.amazonaws.com/public/images/3ecf2600-10d8-4180-8328-8d790fbba0cc_1280x1557.gif)
![Top 5 common ways to improve API performance](https://substack-post-media.s3.amazonaws.com/public/images/217bf342-bfd4-4088-bba3-b2734f065a20_1280x1280.gif)

## Bonus 2: [Inside Java](https://inside.java/)의 흥미로운 동영상

[Project Loom and Virtual Threads: Next Phases](https://inside.java/2025/02/22/devoxxbelgium-loom-next/)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
