---
title: "Newsletter #58"
date: 2025-10-01
tags: ["AI-Assisted", "Event-Driven", "Distributed Systems", "Security", "LLM", "Claude Code", "Career Development"]
categories: ["Newsletter"]
---

*~~오늘은 [Claude Code Router](https://github.com/musistudio/claude-code-router)에 [NVIDIA NIM](https://build.nvidia.com/)의 `openai/gpt-oss-120b` 모델을 연결해 봤어요. 무슨 오류가 났는지 결국 결과가 하나도 나오지 않았어요. 그래서 [iFlow Platform](https://platform.iflow.cn/docs/api-mode)의 `qwen3-coder` 모델로 다시 돌아갈게요.~~ Newsletter #58을 즐겨 주세요.*

## [How Software Engineers Make Productive Decisions (without slowing the team down)](https://strategizeyourcareer.com/p/how-software-engineers-make-productive-decisions)

많은 개발팀이 모든 결정을 되돌릴 수 없는 것처럼 다루다가 속도가 느려집니다. Fran Soto는 두 유형을 명확하게 구분하자고 제안합니다. "양방향 문"에 해당하는 결정은 쉽게 되돌릴 수 있습니다. 아무도 쓰지 않는 필드를 API 응답에 추가하거나, 기능 플래그로 기능을 켜고 끄거나, 내부 라이브러리를 교체하는 경우입니다. "일방통행 문"에 해당하는 결정은 되돌리기 어렵거나 불가능합니다. 데이터 마이그레이션, 스키마나 보안 변경, 고객에게 드러나면서 데이터 손실 위험이 있는 변경이 그 예입니다. 글은 빠르게 분류할 질문 세 가지를 제시합니다. 잘못됐을 때 아무도 알아차리지 못하는지, 불편을 주는지, 재앙이 되는지 살핍니다. 기존 경보 체계로 약 10분 만에 되돌릴 수 있는지 등 복구 난이도를 따져 봅니다. 카나리 배포, 기능 플래그, 부분 배포로 영향 범위를 줄일 수 있는지도 확인합니다.

되돌릴 수 있는 결정에는 조사 시간을 30~60분으로 제한하고 보호 장치를 두고 진행하라고 권합니다. 기능 플래그는 기본으로 끄고, pull request를 작게 유지하며, 플래그를 켜고 끈 상태를 모두 테스트합니다. 카나리 배포를 확인하고 충분한 경보와 10분 내에 되돌릴 절차도 마련합니다. 신중함은 정말 되돌리기 어려운 결정에 집중합니다. 위험이 작고 되돌릴 수 있는 변경은 보호 장치와 함께 배포하면 성급하게 굴지 않고도 속도를 낼 수 있습니다.

## [Why are Event-Driven Systems Hard?](https://newsletter.scalablethread.com/p/why-event-driven-systems-are-hard)

이벤트 기반(event-driven) 아키텍처는 서비스 간 결합을 낮추고 확장하기 쉽게 해 주지만 다섯 가지 과제가 따릅니다. 첫째는 이벤트 형식 관리입니다. 서비스가 조율 없이 필드를 추가하거나 바꾸면 다운스트림 서비스가 이벤트를 읽을 수 없게 될 수 있습니다. 상위 및 하위 호환성 규칙을 따르고 이벤트 형식의 "중앙 사전"인 스키마 레지스트리를 사용해 해결합니다. 둘째는 관측 가능성입니다. 처리 흐름이 여러 독립 서비스에 나뉘어 디버깅할 때 전체 흐름을 보기 어렵습니다. 상관관계 ID(correlation ID)를 이용한 분산 추적으로 이를 보완합니다. 첫 이벤트에 식별자를 붙이고 모든 처리 단계에서 복사해 요청이 거친 경로를 재구성합니다.

셋째는 오류 처리입니다. 최소 한 번(at-least-once) 전달은 인프라에 장애가 생겨도 메시지를 잃지 않도록 합니다. 데드 레터 큐(DLQ)는 정해진 횟수만큼 재시도하고도 계속 실패한 메시지를 보관해 무한 오류 루프를 막고 나중에 조사할 수 있게 합니다. 넷째, 최소 한 번 전달에서는 서비스가 완료를 확인하기 전에 중단되면 같은 메시지를 여러 번 받을 수 있습니다. 그래서 서비스는 멱등성을 갖춰야 합니다. 처리한 이벤트 ID를 기록하고 중복은 건너뛰되, 빈틈이 생기지 않도록 비즈니스 데이터 갱신과 조율합니다. 이중 차감 같은 오류를 피할 수 있습니다. 마지막은 최종 일관성(eventual consistency)입니다. 데이터가 서비스 사이에 비동기로 전파되므로 인터페이스와 비즈니스 로직은 시스템 간 데이터가 일시적으로 일치하지 않을 수 있음을 받아들여야 합니다.

## [Dev Culture Is Dying: The Curious Developer Is Gone](https://dayvster.com/blog/dev-culture-is-dying-the-curious-developer-is-gone/)

저자는 개발 문화가 우려스러운 방향으로 바뀌고 있다고 봅니다. VLC, Linux, Git, Docker처럼 오늘날의 기반이 된 도구는 이익이나 명성을 위해서가 아니라 호기심과 문제를 풀고 싶은 마음에서 나왔습니다. 2000년대에는 개발자들이 사업적 이익이나 인정을 기대하지 않고 그저 배우기 위해 밤을 새워 새 기술을 탐구했다고 회상합니다. 오늘날 관심은 MRR, ARR, DAU, MAU, SEO 순위, 전환율 같은 지표로 옮겨 갔습니다. 새 프레임워크에 진짜 흥미가 있어서보다 유행을 따라가는 모습을 보여야 한다는 압박으로 좇는 사람도 많습니다. 내적 동기는 점차 외부의 인정에 자리를 내줍니다.

글은 정체성의 위기도 짚습니다. 개발자들은 자신이 푸는 문제 대신 사용하는 도구로 자신을 정의해 "Next.js 개발자"나 "Rust 개발자"가 됩니다. 저자는 소비자용 소프트웨어가 구독 모델로 옮겨 가는 모습을 창작자가 기업이나 성장 지표에 제품의 주도권을 내주는 상황에 비유합니다. 개발자가 자신이 만드는 소프트웨어에 여전히 관심이 있는지, 매출에만 관심이 있는지도 묻습니다. 마지막으로 호기심에서 출발한 프로젝트를 다시 해 보자고 합니다. 팔 수 없는 것이라도 만드는 즐거움을 위해 만들고, 다른 사람에게 영감을 주도록 공유하자는 것입니다.

## [Tool Calls Are Expensive And Finite](https://www.reillywood.com/blog/tool-calls-are-expensive-and-finite/)

LLM에 도구 사용 권한을 주면 강력한 에이전트를 만들 수 있습니다. Reilly Wood는 도구 한 번을 호출하는 데 드는 비용이 코드에서 일반 함수를 한 번 부르는 것보다 몇 자릿수나 크고, 호출 횟수에도 실질적인 한계가 있다고 지적합니다. 도구 호출의 본질은 여전히 텍스트 생성입니다. 모델이 도구 이름과 매개변수를 담은 구조화된 JSON 텍스트를 만들면 시스템이 이를 파싱해 실제 함수를 실행합니다. 결과는 모델이 다음 추론을 하기 전에 대화 이력에 새 메시지로 삽입됩니다. 호출을 생성할 때마다 토큰이 들고 결과가 대화에 남아 컨텍스트 창의 공간도 차지합니다.

저자는 `get_user_info()` 도구로 사용자 ID 1,000개를 처리하는 예를 듭니다. 개발자는 반복문 하나면 되지만, 에이전트는 도구를 1,000번 따로 호출해야 해 끝내기 전에 컨텍스트 창을 다 쓸 가능성이 큽니다. 글은 세 가지 방향을 제안합니다. 많은 호출이 필요하지 않은 문제를 풀도록 에이전트를 설계하거나, 한 번에 더 많은 일을 하는 유연한 도구를 만들거나, 적절한 보안 조치를 전제로 에이전트가 직접 코드를 써서 실행하게 하는 것입니다.

## [Keeping Secrets Out of Logs](https://allan.reyes.sh/posts/keeping-secrets-out-of-logs/)

Allan Reyes는 비밀번호나 토큰 같은 비밀 정보가 왜 계속 로그에 들어가는지 분석합니다. 문제를 완전히 해결하는 "은탄환"은 없고, 불완전하더라도 서로 보완하는 여러 "납 탄환"을 조합해야 한다고 강조합니다. 흔한 원인은 여섯 가지입니다. 디버깅할 때 넣은 로깅 문을 지우지 않거나, 설정이나 HTTP 응답처럼 큰 객체를 통째로 기록하거나, 전역 로그 레벨을 바꿔 원래 숨겨지던 정보가 노출될 수 있습니다. URL에 비밀 정보가 들어가거나, 오류 모니터링 도구가 지역 변수까지 모으거나, 사용자가 사용자 이름 입력란에 비밀번호를 잘못 넣기도 합니다.

대책으로는 로그를 단일 파이프라인으로 모으고, 민감한 데이터의 양을 줄이거나 가리거나 암호화하거나 해시하는 방법이 있습니다. 비밀 정보를 전용 타입으로 감싸 실수로 기록되지 않도록 하는 도메인 프리미티브(domain primitive), 첫 읽기 후 값을 잠그는 한 번만 읽을 수 있는 객체(read-once object), 위험한 문자열을 자동으로 찾아 가리는 로그 포매터도 있습니다. 민감한 데이터가 발견되면 실패하는 단위 테스트, 기록 후 비밀 정보 스캔, 저장 전에 로그를 처리하는 전처리기(Vector 등), 정적 분석을 통한 오염 추적(taint checking), 사람을 대상으로 한 교육도 포함됩니다. 기반을 갖추고 데이터 흐름을 파악하며 데이터가 모이는 지점을 보호하고, 방어를 여러 겹으로 구성하며 유출 시 대응과 복구에 대비합니다. 새 시스템이 기존 대책을 피해 갈 수 있으므로 이 일은 사실상 끝이 없다고 저자는 인정합니다.

## [Things I Believe](https://leerob.com/beliefs)

Lee Robinson은 자신의 일하는 방식을 만든 신념을 공유합니다. 우선 완벽한 전략보다 빠른 출시가 중요합니다. 속도는 강력한 능력이고 작은 팀은 더 빨리 출시하며, 코드 배포 자체보다 사용자가 제품을 받아들이는지가 중요합니다. 경력에는 상한이 없습니다. 끈기가 타고난 재능을 앞서고, 매일 조금씩 나아지면 시간이 지나며 개선이 쌓입니다. 먼저 나서고 기꺼이 다른 사람을 돕습니다. 진실을 끝까지 찾는 일도 중요하게 여깁니다. 불편한 사실을 받아들이고, 뚜렷한 의견을 갖되 바꿀 준비를 하고, 다양한 관점에 귀를 기울입니다.

그에게는 소통이 곧 일입니다. 명료한 글은 명료한 사고를 보여 주므로 누구나 글쓰기 능력을 길러야 합니다. 리더는 기대가 엇갈리지 않도록 모호한 부분을 분명히 합니다. 직함보다 영향력이 중요하므로 리더십에는 직함이 필요하지 않습니다. 좋은 리더는 직접 일하면서 다른 사람에게 권한을 맡깁니다. 신화 같은 "일과 삶의 균형"을 좇는 대신 열정과 분명한 경계가 함께 있다면 일이 취미가 될 수도 있습니다. 채용은 엄격하게 진행해 "꼭 뽑고 싶다"고 말할 수 있는 지원자만 뽑고 성장 가능성을 우선합니다. 마지막으로 선의를 전제하고, 공감하며 이끌고, 비판을 객관적으로 받아들이고, 작동하는 데모가 장황한 메모보다 설득력 있다는 점을 기억합니다.

## [How Claude Code is Built](https://newsletter.pragmaticengineer.com/p/how-claude-code-is-built)

Claude Code는 Boris Cherny가 2024년 9월에 만든 프로토타입에서 시작했습니다. AppleScript로 Claude가 터미널을 조작하게 한 것으로, 처음에는 재생 중인 음악을 알려 주는 게 전부였습니다. 모델이 스스로 파일 시스템을 탐색할 수 있다는 사실을 깨닫고 팀은 제품으로 발전시킬 가능성을 봤습니다. Anthropic은 2024년 11월 내부 사용을 시작했고 5일 만에 엔지니어 절반이 사용했습니다. 경쟁 우위로 남겨 두는 방안도 고려했으나 AI 안전 연구를 촉진하기 위해 공개했습니다. 팀은 TypeScript, Ink 프레임워크를 사용하는 React, Yoga 레이아웃 시스템, Bun을 선택했습니다. Claude가 원래 잘 다루는 "on distribution" 기술이었고, 덕분에 Claude Code 소스 코드의 약 90%를 Claude Code 자체가 작성했습니다.

Claude Code의 아키텍처는 모델을 감싸는 얇은 계층으로, 비즈니스 로직이 거의 없으며 가상화 없이 사용자 기기에서 바로 실행됩니다. 가장 복잡한 부분은 권한 시스템입니다. 되돌릴 수 없는 작업 전에 사용자에게 허락을 구하고, 일회성 또는 지속적인 권한을 부여할 수 있으며, 프로젝트, 사용자, 회사 수준의 설정을 지원합니다. 프로토타입을 만드는 속도도 눈에 띕니다. 할 일 목록 기능을 만들 때 팀은 이틀 만에 서로 다른 프로토타입을 약 20개 시험했습니다. 엔지니어 수가 두 배가 됐어도 완료된 pull request 수는 67% 늘었습니다. 팀이 빠르게 커질 때는 이 지표가 보통 낮아집니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![How Java Works](https://substack-post-media.s3.amazonaws.com/public/images/1e27232c-d4f1-4f4b-94fa-7318d39f6f3e_2360x2960.png)
![How Gitflow Branching Works?](https://substack-post-media.s3.amazonaws.com/public/images/9bef6181-7eed-45a9-9c7e-abd6864cc62b_2360x2960.png)
![The Life of a Redis Query](https://substack-post-media.s3.amazonaws.com/public/images/9ffab5bc-5857-4544-8e25-2dbf795e6f85_3000x3900.png)
![Cookies vs Sessions](https://substack-post-media.s3.amazonaws.com/public/images/1c2bd03d-66f2-4eb9-8293-7a1d49b9b9b6_2360x2920.png)
![Access Control Clearly Explained](https://substack-post-media.s3.amazonaws.com/public/images/26b55058-17ae-453f-8463-4d4e717e489b_2360x2920.png)
![How Git Reset Works?](https://substack-post-media.s3.amazonaws.com/public/images/00912640-ad5f-4ec7-aefa-e5eecf67dab0_3000x3900.png)
![Apache Kafka Explained (At the high level)](https://substack-post-media.s3.amazonaws.com/public/images/43b73739-a975-42af-999d-8676b1605ed2_3000x3900.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
