---
title: "Newsletter #17"
date: 2025-05-04
tags: [ "AI-Assisted", "Microservices", "Software Architecture", "Domain-Driven Design", "Vibe Coding", "JVM", "Career" ]
categories: [ "Newsletter" ]
---

*Newsletter #17을 즐겨 주세요.*

## [To fork or not to fork?](https://www.augmentcode.com/blog/to-fork-or-not-to-fork)

Pure Storage의 전 CEO이자 현재 Augment Code의 CEO인 Scott Dietzen은 AI 코딩 도우미의 중요한 아키텍처 결정을 다룹니다. 기존 IDE의 플러그인으로 동작하게 할지, VS Code 자체를 포크할지의 문제입니다. GitHub Copilot과 Augment는 첫 번째 방식을 택해 VS Code, JetBrains IDE, Vim 등에서 플러그인으로 동작합니다. Cursor와 Codeium의 Windsurf는 두 번째 방식을 택해 VS Code의 소스 코드를 직접 수정하고 AI를 더 깊이 통합합니다.

저자에 따르면 포크는 단기적으로 유리하지만 사용자에게는 대가가 따릅니다. 익숙한 IDE를 떠나야 하며, 특히 JetBrains 사용자에게 손해가 큽니다. Microsoft의 지원을 더는 받지 못하고, Python, C++, Docker, Jupyter 같은 공식 플러그인이 제대로 동작하지 않을 수 있습니다. VS Code 확장 마켓플레이스에도 접근할 수 없고, 새 기능은 포크를 관리하는 팀이 이식할 때까지 기다려야 합니다. Augment는 고객의 장기적인 이익을 위해 플러그인 방식을 택하고, 크고 복잡한 코드베이스를 지원하는 데 집중합니다. Augment를 체험하는 사용자들이 세 번째로 많이 선택한 IDE가 Cursor라는 점도 언급합니다. 두 제품이 서로 보완할 수 있음을 보여 주는 사례입니다.

## [Why I'm No Longer Talking to Architects About Microservices](https://blog.container-solutions.com/why-im-no-longer-talking-to-architects-about-microservices)

Ian Miell은 소프트웨어 아키텍트와 마이크로서비스를 더는 논의하고 싶지 않은 이유를 설명합니다. 첫 번째 문제는 마이크로서비스의 의미에 합의가 없다는 것입니다. 코드 줄 수로 판단하는 사람도 있고, 팀 구성과 연결 짓는 사람도 있으며, 컨테이너 배포 방식으로 이해하는 사람도 있습니다. DevOps와 Agile처럼 너무 많이 쓰이면서 본래 의미가 점차 흐려졌습니다.

두 번째 문제는 논의가 대개 추상적이고 비즈니스 목표와 동떨어져 있다는 점입니다. 확장성, 유연성, 인지 부하 감소를 약속하지만 검증하는 경우는 드뭅니다. 세 번째는 마이크로서비스가 효과를 내려면 조직도 함께 바뀌어야 한다는 점입니다. 여러 직무가 함께하는 팀, 분산된 의사결정 권한, 성숙한 DevOps 문화가 필요합니다. 조직 구조를 바꾸기는 아키텍처를 바꾸는 것보다 훨씬 어렵습니다. Sam Newman조차 설득력 있는 이유가 없다면 대부분의 조직에 마이크로서비스를 도입하지 말라고 권합니다. 저자는 개발 주기를 줄이거나 신뢰성을 높이거나 병목을 제거하는 등 구체적인 문제부터 짚고, 그다음에 마이크로서비스가 해법인지 검토하자고 제안합니다.

## [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/)

Simon Willison은 Andrej Karpathy가 2025년 2월에 만든 "vibe coding"이라는 말이 AI의 도움을 받는 모든 프로그래밍을 가리키는 데 잘못 쓰이고 있다고 봅니다. 원래 정의에서 vibe coding은 "코드의 존재를 잊는 것"입니다. 대규모 언어 모델(LLM)이 생성한 변경 사항을 읽어 보지 않고 전부 받아들입니다. AI를 책임 있게 활용하는 프로그래밍에는 구현 세부 사항을 검토하고, 테스트하고, 제대로 이해하는 일도 포함됩니다. 저자의 철칙은 다른 사람에게 정확히 어떤 일을 하는지 설명할 수 있는 코드만 저장소에 넣는 것입니다.

Simon은 vibe coding 자체는 지지합니다. 입문자의 진입 장벽을 낮춰 유용한 도구를 직접 만들 수 있게 하고, LLM의 능력과 한계를 직관적으로 익히는 데도 좋습니다. 위험이 낮고 쓰고 나서 버려도 되는 프로젝트에만 적용하는 것이 중요합니다. 되도록 Claude Artifacts 같은 격리 환경(sandbox)에서 사용하고, 보안, 개인정보 보호, 금전적 비용이 걸린 경우는 피해야 합니다. 저자는 입문자가 피해를 일으키지 않고 실험할 수 있는 더 안전한 도구도 나오기를 바랍니다.

## [Career advice in 2025.](https://lethain.com/career-advice-2025)

Will Larson은 2025년 기술 업계의 고용 시장을 돌아보며 큰 변화 네 가지를 짚습니다. 첫째, 2010~2020년에 채용과 동기 부여 능력으로 승진한 관리자에게 이제는 세부 사항에 깊이 관여하고 진행 속도를 높이며 AI 전환을 이끄는 역량이 요구됩니다. 둘째, 기반 모델의 등장으로 예전 방식 중 많은 것이 통하지 않게 됐습니다. 제품은 단계적으로 검증할 수 있게 설계하고, 중요한 데이터는 사람이 확인하도록 해야 합니다(human-in-the-loop). 모델이 크게 발전하는 경우와 정체되는 경우 모두에 대비해야 합니다.

셋째, AI를 하지 않는 기업은 자금을 조달하기가 더 어려워져 승진과 임금 인상 기회가 줄어듭니다. AI 기업의 지분도 수익을 보장하지는 않습니다. 넷째, 기업이 성장을 위해 기존 인력에게 더 많은 일을 요구하면서 여유롭던 직무도 압박이 커졌습니다. 이제는 좋은 동료, 명성, 배울 기회를 모두 얻기 어렵습니다. 저자는 시장이 나아지기를 기다리기보다 지금 하는 일을 가치 있게 만들라고 조언합니다. 이 어려움은 모두가 겪는 일이며 개인의 능력을 보여 주는 지표가 아니라고 덧붙입니다.

## [Tips For Better Interactions](https://staysaasy.com/saas/2025/03/17/interactions.html)

Stay SaaSy는 직장 내 회의와 소통을 개선할 조언 여섯 가지를 제시합니다. 누군가 "짜증을 내고 있다"고 말하면 감정적으로 행동하는 사람으로 비치지 않도록, 문제를 상위 책임자에게 보고하는 중이거나 정보가 더 필요하다고 표현을 바로잡습니다. 회의에서는 기록 담당을 자청합니다. 겸손함을 보여 주고 논의의 방향을 잡을 수 있으며, 잠시 멈춰 침착함을 유지하고 팀원들이 자기 의견이 기록됨을 확인할 수 있습니다. "모두에게 선택권을 주면 엉망이 될 것" 같은 극단적인 가정으로 반박하는 일은 피합니다. 상대가 충분히 생각하지 않았다고 전제하는 말이라 시간을 낭비합니다.

중요하지 않은 세부 사항을 고치려고 말을 끊지 말고, 필요하면 나중에 따로 이야기합니다. 중요한 회의는 월요일, 금요일, 점심시간, 업무 종료 무렵을 피해 적절한 시간에 잡고, 1:1 회의는 매주 같은 시각에 진행합니다. 마지막으로 안건을 우선순위에 따라 배열합니다. 다섯 가지를 훑고 결론을 내지 못하는 것보다 두 가지를 충분히 논의하는 편이 낫습니다.

## [Code is the new no-code](https://lumberjack.so/code-is-the-new-no-code/)

David Szabo-Stuban과 GenSX의 CEO Evan Boyle은 노코드 운동의 약속이 뜻밖에도 코드로 실현되고 있다고 말합니다. 시각적 프로그래밍 도구는 처음에 쓰기 쉽지만 복잡성이 빠르게 커집니다. 마케팅 팀이 n8n에서 만든 자동화 흐름이 서로 거미줄처럼 연결된 노드 47개로 불어날 수도 있습니다. 추상화로 모든 복잡성을 숨길 수는 없어 사용자가 기술 개념을 여전히 배워야 하고, 숙련된 사용자는 결국 코드를 작성하는 경우가 많습니다.

저자들은 Claude, ChatGPT, GitHub Copilot 같은 AI 코딩 도우미가 상황을 바꿨다고 봅니다. 사용자가 목표를 말로 설명하면 AI가 실행되는 코드를 쓰고 각 부분을 설명해 주므로, 계속 막히는 대신 조금씩 배울 수 있습니다. React처럼 익숙한 컴포넌트 모델과 결합하면 코드를 노드 기반 편집기보다 직관적으로 읽을 수 있습니다. 글은 CRM 데이터를 가져와 필터링하고 보고서를 작성하는 흐름을 읽기 쉬운 JavaScript 컴포넌트로 구성한 GenSX 예제를 보여 줍니다. 대부분의 워크플로는 순차적이므로 코드의 트리 구조가 그래프 구조보다 이해하기 쉽다고 주장합니다.

## [How to Improve JVM-Based Application Startup Time?](https://softwaremill.com/how-to-improve-jvm-based-application-startup-time/)

SoftwareMill의 Michał Zyga는 서버리스와 마이크로서비스에 중요한 JVM 애플리케이션 시작 시간을 줄이는 방법 다섯 가지를 비교합니다. JVM이 시작할 때는 많은 클래스를 로드하고 검증하고 초기화해야 해 시간이 걸립니다. Class Data Sharing(CDS)은 JDK 핵심 클래스를 미리 저장하며 JDK 12부터 기본으로 활성화됩니다. Application Class Data Sharing(AppCDS)은 이 방식을 애플리케이션 클래스까지 확장하며 JDK 19부터 사용하기 쉬워졌습니다. GraalVM은 AOT 컴파일로 네이티브 실행 파일을 만들고, CRaC는 Linux에서만 실행되는 CRIU를 이용해 JVM 프로세스 상태를 캡처하고 필요할 때 복원합니다. JDK를 개선하는 새 프로젝트인 Project Leyden은 최적화 데이터를 추가로 저장합니다.

예제 Netty 애플리케이션을 Intel i5가 장착된 개인 컴퓨터와 Google Cloud의 Xeon 서버에서 구성별로 50회씩 실행해 측정했습니다. AppCDS는 기본 설정보다 두 배 빠르게 시작했습니다. CRaC와 GraalVM이 가장 빨랐고, 아직 개발 중인 Project Leyden의 결과는 중간이었습니다. 저자는 상황에 맞춰 고르라고 권합니다. AppCDS는 적용하기 쉽고 적당한 개선 효과를 냅니다. CRaC는 실행 중 JIT 최적화를 계속 쓸 수 있어 오래 실행되는 서비스에 적합합니다. GraalVM은 시작 속도가 매우 빨라야 하는 단기 실행 애플리케이션에 적합합니다.

## [Domain Driven Design](https://dev.to/lovestaco/domain-driven-design-3i2j)

Athreya(Maneshwar)는 기술에만 집중하는 대신 업무 영역(domain)을 중심에 두는 소프트웨어 설계 방식인 Domain Driven Design(DDD)을 소개합니다. 핵심 개념에는 도메인과 하위 도메인, 모델마다 독립적으로 유지되도록 경계를 정하는 Bounded Context가 있습니다. Entity는 고유한 식별자를 가지며 Value Object는 불변이고 속성으로 정의됩니다. Aggregate는 관련 객체를 한데 모아 Aggregate Root가 관리하도록 합니다. Domain Event는 시스템 구성 요소 사이의 의존성을 줄입니다. Repository, Service, Factory는 객체의 저장, 처리, 생성을 맡습니다. Ubiquitous Language는 개발자와 업무 전문가가 함께 쓰는 언어입니다.

이 개념들은 주문 관리와 상품 카탈로그를 분리한 전자상거래 플랫폼으로 설명합니다. TypeScript 예제에서는 Order 클래스가 상태를 관리하고 OrderRepository가 저장을 맡습니다. 저자는 DDD가 개발팀과 업무 담당자의 긴밀한 협력이 필요한 복잡하고 장기적인 프로젝트에 적합하다고 설명합니다. 단순한 CRUD 애플리케이션에서는 과도한 설계로 이어지기 쉽습니다. 효과적으로 적용하려면 디자인 패턴과 객체 지향 원칙을 잘 알아야 합니다.

## Bonus: [ByteByteGo](https://bytebytego.com/)의 흥미로운 이미지

![Monolith vs Microservices vs Modular Monoliths](https://substack-post-media.s3.amazonaws.com/public/images/66d12ddc-2abe-4a98-82d5-ee177e80487c_1470x1600.png)

---

*이 글은 2026년 9월 27일에 Claude Code와 Opus 5.5로 다시 작성되었습니다. 2026년 11월 9일에는 Codex와 GPT 6.1 Sol로 검토하고 수정했으며, 2026년 11월 16일에는 Claude Code와 Sonnet 5.5로 다시 검토했습니다.*
