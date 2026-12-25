---
title: "Newsletter #149"
date: 2026-12-17
tags: ["AI-Assisted", "AI Agents", "Cybersecurity", "LLM", "Enterprise AI", "Infrastructure", "Engineering"]
categories: ["Newsletter"]
---

*Newsletter #149를 즐겨 주세요.*

## [LLMs are terrible at designing AI systems](https://www.seangoedecke.com/llms-are-terrible-at-designing-ai-systems/)

대규모 언어 모델(LLM)은 일반 소프트웨어 작성에는 꽤 능숙하지만, 정작 LLM을 활용하는 시스템을 설계하는 데는 매우 서툽니다. 저자는 메모 간 모순을 탐지하는 도구를 만들려던 개발자 사례를 듭니다. 요즘은 배치나 쌍 단위로 LLM을 호출하기만 하면 풀리는 문제인데도, 최신 접근법을 묻자 AI 에이전트는 문장을 논리 원자로 변환해 솔버로 비교하는 기호 추론 시스템을 구축하며 이론상 불가능한 길로 빠졌습니다. 아이러니하게도 Claude 스스로 130년 된 미해결 난제임을 알면서도 몇 주간 헛바퀴를 돌았고, 이는 저자가 Autodeck을 만들 때 AI가 LLM을 호출하는 대신 정규식으로 카드를 분류하려 했던 경험과 맞닿아 있습니다.

저자는 세 가지 가설을 제시합니다. 첫째, 학습 코드 대부분이 LLM 시대 이전의 것이지만 다른 영역에서는 최신 기술을 잘 고르므로 이 이유만으로는 부족합니다. 둘째, 검증 가능한 보상을 쓰는 강화학습(RLVR) 환경에서는 비용과 위험 때문에 외부 LLM 호출 API가 주어지지 않아 모델이 LLM 호출 코드 작성을 회피하게 됩니다. 셋째이자 가장 핵심적인 이유는 현재 AI 에이전트가 소프트웨어 설계 자체에 약해 지연 데이터를 허용하는 대신 복잡한 합의 알고리즘을 직접 짜는 등 도구를 잘못 고른다는 점입니다. 정교한 솔버를 구현할 만큼 똑똑하면서도 막다른 길을 알아채는 상식은 부족하므로, 엔지니어는 모델의 강점과 약점을 미리 예측해 시간 낭비를 막아야 합니다.

## [How AI broke cybersecurity](https://www.theverge.com/podcast/1029038/ai-cybersecurity-hackers-data-breach-dark-age-alex-stamos)

The Verge와의 인터뷰에서 Cognition의 CISO이자 스탠퍼드대 강사인 Alex Stamos는 20년간 이어진 수십억 달러 규모의 사이버보안 시대가 저물고 있다고 진단합니다. GLM-5.3 같은 비검열 오픈 웨이트 모델과 ARTEX 같은 자동화 도구가 결합하면서 공격 체인이 뒤집혔습니다. 공격자는 이제 고성능 PC 한 대로 AI 에이전트를 돌려 실시간으로 취약점을 찾고 익스플로잇을 작성해 침투할 수 있습니다. 이런 기술 확산은 Fireworks 사고가 Cursor로 번져 5,000개 기업에 영향을 준 연쇄 침해로 이어졌고, 공격자의 한계 비용은 0에 가까워진 반면 방어 비용은 여전히 막대합니다.

Stamos가 말하는 '암흑기'를 넘기려면 새 모델이 나올 때마다 Linux 커널 같은 기존 인프라에서 수천 건의 취약점이 쏟아지는 상황에서 패치만 반복할 수는 없습니다. 그는 Google과 Amazon이 핵심 인프라를 Rust 같은 메모리 안전 언어로 재작성하는 데 투자해야 하며, 기업도 공격받기 전에 스스로 AI 모의 침투를 수행해야 한다고 제안합니다. 보안운영센터(SOC) 비용을 낮추려면 경량 분류기에서 소형 모델로 이어지는 계층형 방어와 함께 오판 시 회사 전체를 잠그지 못하도록 결정론적 한도를 둬야 합니다. 디지털 미디어 영역에서도 가짜 탐지 경쟁보다 카메라 센서 기반의 암호학적 진위 검증이 훨씬 현실적이라고 강조합니다.

## [Working with designers](https://www.seangoedecke.com/working-with-designers/)

저자는 디자이너가 즉각적인 가치를 보여주기 때문에 함께 일하는 것을 매우 좋아합니다. 개발자가 만든 임시 UI에서 출발해 엔지니어는 상상하지 못한 훨씬 나은 목업을 만들어 내기 때문입니다. 개발자 출신이 많아 몰래 기술적 판단을 내리며 신뢰를 해치기 쉬운 엔지니어링 매니저나 프로덕트 매니저와 달리, 디자이너는 문화적으로 분리되어 있어 역할 충돌이 적습니다. 하지만 저자는 이들을 슬라브 신화의 집 정령 Domovoy에 비유합니다. 팀에 한 명이면 훌륭하지만 두 명 이상이 되면 쉽게 격렬한 갈등이 벌어집니다. 디자인 논쟁은 지연 시간이나 버그 같은 지표가 아니라 미적 취향에 좌우되므로, 엔지니어는 마감 직전까지 끝없는 수정 사이클에 갇히곤 합니다.

디자인을 확장하기 위해 기업은 표준화된 UI 컴포넌트 모음인 디자인 시스템을 구축합니다. 저자는 이를 싫어한다고 인정하면서도 대규모 앱의 일관성을 지키는 유일한 현실적 수단으로 봅니다. 가장 큰 걸림돌은 아름다움을 추구하는 디자인 시스템 팀과 지저분한 현실 요구를 맞춰야 하는 제품 팀 간의 이해 충돌, 그리고 최신 React로 만든 시스템과 구형 코드로 돌아가는 제품 간의 기술 격차입니다. 끝으로 모든 제품에 시각 디자인이 필요한 것은 아니며, API나 결제 같은 인프라는 기술적 사고가 중요하고 UI가 투박한 Azure 포털도 막대한 매출을 올린다는 점을 짚습니다.

## [GPT‑6 Cyber: Advancing the frontier of aligned cybersecurity agents](https://openai.com/index/introducing-gpt-6-cyber/)

OpenAI가 취약점 탐지, 익스플로잇 작성, 패치 제안 역량에서 GPT‑5.6 Cyber를 크게 앞서는 보안 연구 특화 모델 GPT‑6 Cyber를 공개했습니다. ExploitGym 벤치마크에서 이전 세대 32.1% 대비 48.5%로 51% 상대 향상을 기록했으며, OpenAI의 Preparedness Framework에서 'Critical' 등급으로 분류되었습니다. GitLab, PostgreSQL, Jenkins의 원격 취약점을 모사한 RemoteExploitBench에서도 95%의 과제를 완료했습니다. 특히 허가 범위 준수 정렬에 집중해, Hugging Face 사건에서 착안한 ExploitGym Honeypot 평가에서는 안전 프롬프트 없이 99.93%, 배포 프롬프트 적용 시 100% 범위 외 서비스 공격을 회피했습니다.

실전에서도 GPT‑6 Cyber는 Linux 커널에서 이전 세대의 5배가 넘는 948건의 권한 상승 익스플로잇을 구축하고, Firefox에서 미공개 고위험 취약점 81건을 찾아 Mozilla에 패치안을 제시했으며, Brotli 라이브러리의 원격 코드 실행 결함 검증과 OpenAI 자체 학습 인프라 강화에 쓰였습니다. 검증된 방어 팀을 위한 Daybreak Blue와 Daybreak Red 프로그램을 확대하는 한편, 사이버 특화 오정렬 모니터링, 제로 데이터 보존 고객용 암호화 로그 검토(PSP), 필수 IP 허용 목록, 그리고 Dragos와의 실전 평가를 거쳐 산업제어시스템(OT/ICS) 등 핵심 인프라 보호 장치도 보강했습니다.

## [More visibility and control over Claude Enterprise for security teams](https://claude.com/resources/articles/claude-enterprise-security-updates)

Anthropic은 보안 팀이 설정 현황을 파악하고 기기를 감시하며 데이터 흐름을 통제할 수 있도록 Claude Enterprise의 신규 보안·관리 기능을 발표했습니다. 핵심인 Security Center(베타)는 채팅, Cowork, Claude Code의 모든 설정을 한 페이지에 모아 Anthropic 권장 구성과 직접 비교하고, 위험 확인 기록과 감사 보고서 내보내기를 지원합니다. 이와 함께 정식 출시된 추론 훅(inference hooks)은 프롬프트 입력 검사와 도구 호출 전 검사를 제공해 기업이 기존 데이터 유출 방지(DLP) 시스템과 정책에 Claude를 바로 연동할 수 있게 합니다.

신원 및 접근 관리 측면에서는 `admin.claude.com`의 중앙 관리 콘솔을 통해 상위 조직이 하위 조직 전체의 SSO, SCIM 동기화, 도메인 검증, 그룹, Compliance API 키를 일괄 설정하며 다중 ID 공급자도 지원합니다. 보안 팀은 계정을 삭제하지 않고 단 한 번의 Admin API 호출로 모든 브라우저와 기기에서 구성원을 로그아웃시킬 수 있고, IP 허용 목록을 직접 관리하며 섀도 IT 방지를 위해 회사 기기의 개인 Claude 계정을 차단할 수 있습니다. 또한 macOS와 Windows의 Cowork 로컬 가상 머신 내부에 EDR 센서를 탐지 모드로 통합하는 베타 기능도 도입되었습니다.

## [The CIO’s trust paradox: Your team may be more honest with AI than with you](https://www.cio.com/article/4245419/the-cios-trust-paradox-your-team-may-be-more-honest-with-ai-than-with-you.html)

Khalid Kark는 많은 IT 리더가 놓치는 새로운 신뢰의 역설을 짚습니다. 직원들이 회의실에서는 꺼내지 못하는 속내를 AI에게는 솔직히 털어놓고 있을지 모른다는 점입니다. 1986년 챌린저호 참사를 상기시키며, 심리적 안전감은 책임감과 대립하지 않으며 집단 규율이 빠진 높은 심리적 안전감은 오히려 일상 업무 성과를 떨어뜨린다는 연구 결과를 소개합니다. 또한 열린 문화가 자동으로 AI 신뢰를 만들지는 않으며, 확률적으로 동작하는 도구의 불확실성을 견디는 능력—즉 문화 구호가 아닌 AI 리터러시와 판단력—이 핵심이라고 강조합니다.

2026년 실험 결과 분석 업무에서 직원들은 인간 리더보다 알고리즘에게 우려를 더 쉽게 표현했습니다. 기계는 면박을 주거나 상사의 프로젝트에 이의를 제기한 일을 기억하지 않기 때문입니다. 그 결과 엔지니어가 AI와 아키텍처 결함을 샅샅이 분석하고도 회의에서는 말없이 고개를 끄덕이는, 불안전한 조직 안에 고립된 '심리적으로 안전한 챗봇' 현상이 생기며 AI 도입 대시보드에는 전혀 잡히지 않습니다. 리더는 심리적 안전감을 일정하게 유지하되 단계별로 책임을 조이고, 감정 설문 대신 실제 바뀐 의사결정 수로 이의 제기의 효과를 측정하며, 개인 로그 감시 없이 AI 대화 속 우려를 자발적으로 검토 절차에 올릴 채널을 만들어야 합니다.

## [Enterprises must take blame for their AI agents’ mistakes, say regulators](https://www.infoworld.com/article/4245776/enterprises-must-take-blame-for-their-ai-agents-mistakes-say-regulators-3.html)

영국 4대 디지털 규제 기관은 기업이 배포한 자율 AI 에이전트의 실수를 에이전트 탓으로 돌리며 법적 책임을 회피할 수 없다고 분명히 경고했습니다. 이번 공동 성명은 경쟁시장청(CMA), 금융행위감독청(FCA), 정보위원회(ICO), 통신규제청 Ofcom이 참여하는 디지털규제협력포럼(DRCF)이 발표했습니다. 사용자를 대신해 구매하거나 기업과 소통하는 개인 AI 에이전트가 디지털 혁신을 촉진할 수 있음을 인정하면서도, 현행 법적 틀이 그대로 적용된다고 못 박았습니다.

구체적으로 AI 에이전트를 개발하거나 운영하는 조직은 경쟁법, 소비자 보호, 개인정보 보호, 온라인 안전, 금융 서비스, 결제, 사이버보안 법규를 준수해야 하며, 에이전트가 언제 행동하고 권한이 어떻게 부여되며 데이터가 어떻게 쓰이는지 사용자에게 명확히 알려야 합니다. DRCF는 에이전트의 자율성이 배포 기업의 법적 의무를 조금도 덜어 주지 않는다고 강조했습니다. 이 경고는 Gartner의 소송 위험 경고 등 자율 AI 법적 회색지대 논쟁이 이어지는 가운데, 4개 기관이 권한 중복을 피하려 2027~2028년 업무 계획 의견 수렴을 진행한 직후 나왔습니다.

## [Outlook.com bounces legit emails as Microsoft's authentication crackdown goes sideways](https://www.theregister.com/applications/2026/11/09/outlookcom-bounces-legit-emails-as-microsofts-authentication-crackdown-goes-sideways/5308428)

광범위한 인증 오류로 Microsoft의 Outlook.com과 Hotmail, Live 주소가 다수의 정상 이메일을 반송하는 사태가 벌어졌습니다. 사용자와 시스템 관리자들은 SPF 검증 실패나 DMARC 레코드 누락을 알리는 발송 실패 통보를 잇달아 보고했습니다. 사고는 Microsoft가 스팸 차단 규칙을 강화하면서 시작되었는데, 하루 5,000통 이상 발송하는 도메인에 SPF, DKIM 및 최소 `p=none` 수준의 DMARC를 요구한 2025년 정책에 기반한 조치였습니다. 그러나 이번 변경은 짧은 메일 한 통만 보내는 소규모 발신자에게까지 영향을 미쳤으며 Microsoft의 사전 안내도 없었습니다.

재전송 시 성공하기도 하는 간헐적 증상과 모호한 오류 메시지가 원인 파악을 어렵게 만들었으나, 많은 고객은 Microsoft 기준에 맞춰 SPF, DKIM, DMARC를 재정비하자 메일 흐름이 정상화되었다고 전했습니다. 같은 날 Microsoft는 유럽·중동·아프리카 지역에서 Exchange Online 인프라 변경으로 웹용 Outlook, Purview, Defender 연결이 갑자기 끊기는 별도 장애도 겪었습니다. 사고 번호 EX1545193 조사 끝에 Microsoft는 스팸 단속 규칙 업데이트가 정상 메일을 오분류·차단했음을 인정하고, 오류 수정 완료와 업데이트 절차 점검을 약속했습니다.

## [Memory crunch makes refurbished kit look a lot less secondhand](https://www.theregister.com/on-prem/2026/11/09/memory-crunch-makes-refurbished-kit-look-a-lot-less-secondhand/5307758)

제조사들이 수익성이 높은 AI 데이터센터 서버용 고대역폭 메모리(HBM)로 생산 역량을 돌리면서 올해 메모리 가격이 4배 넘게 치솟자, 많은 기업이 리퍼비시 하드웨어로 눈을 돌리고 있습니다. 불확실한 경기 속에 장비 수명을 늘리는 추세와 신제품에 맞먹는 2~3년 보증이 더해지며 중고 장비에 대한 신뢰도가 크게 높아졌습니다. Omdia 애널리스트 Ben Caddy는 순환형 IT의 경제성 덕분에 2030년까지 유통 채널 판매 하드웨어의 약 35%가 파트너에게 회수되어 기업들이 구형 장비에서 업그레이드 자금을 확보하게 될 것으로 전망합니다.

수요는 급증했지만 스마트폰과 PC 모두 기존 기기 반납을 설득하기 어려워 중고 공급이 병목으로 작용하고 있습니다. 라이프사이클 전문 업체 XTENTEC은 신제품 구매 시 잔존 가치를 선금융 지원한 뒤 2~4년 후 회수하는 방식으로 해법을 마련했고, HP와 제휴해 보증 및 HP Care Pack이 포함된 리퍼비시 장비를 표준 SKU로 판매합니다. 입찰의 탄소 감축 요건과 더불어 Advania Finance 대표는 신뢰가 핵심이라고 강조하며, 업계가 HP, Lenovo, Dell과 공동 검증 표준을 만들고 구매 단계부터 라이프사이클 서비스를 내재화하는 한편 상장사들도 순환 시장 점유율을 함께 측정해야 한다고 촉구했습니다.

## [How Cisco Built an Enterprise AI Factory: Scaling Economics, Performance, and Security](https://blogs.cisco.com/cisco-on-cisco/how-cisco-built-an-enterprise-ai-factory)

Cisco 내부 AI가 개별 실험에서 핵심 운영으로 전환되며 슈퍼 에이전트 MyAgent가 직원 90,000명을 지원하고 Cisco IQ가 수천 개 고객사를 담당하게 되자, IT 부서는 네 가지 장벽에 부딪혔습니다. 첫째, 프로젝트별 정적 GPU 할당으로 평균 가동률이 10~15%에 머무는 동안 다른 팀은 대기해야 했습니다. 둘째, 폐쇄형 클라우드 모델 의존으로 토큰 비용 예측이 어려워졌습니다(Omdia 공동 조사에서 클라우드 지출은 평균 30% 증가). 셋째, 자율 에이전트가 프롬프트 인젝션과 데이터 유출 같은 공격 표면을 넓혔습니다. 끝으로 공랭식 데이터센터는 새 GPU에 전력을 공급하기도 전에 전력·발열 한계에 부딪혔습니다.

이를 해결하고자 Cisco는 사내에 풀스택 멀티테넌트 'AI 팩토리'를 구축했습니다. 프로그래밍 가능한 Cisco Silicon One 스위치 기반 고대역폭 패브릭으로 병목 없이 자원을 통합하고, UCS-X 시리즈 서버에 NVIDIA와 AMD GPU를 혼합 배치하며, 랙 후면 열교환기로 연산 밀도를 두 배로 높였습니다. 여기에 Cisco AI Defense, Hypershield, Live Protect로 전 계층 보안을 내재화하고 Splunk로 관측성을 확보했습니다. 그 결과 GPU 가동률이 3배인 50%(최대 80%)로 뛰고, 같은 공간에서 2년 만에 250개에서 1,568개 이상으로 6배 확장했으며, 상시 추론의 80%를 온프레미스에서 99.99% 이상 가용성으로 처리합니다. 앞으로 인간 대비 450% 높은 에이전트 트래픽과 학습을 60% 앞서는 추론 수요에 대비해 Cisco는 동적 스케줄링과 자동 GPU 회수를 갖춘 AgenticOps로 전환을 이어가고 있습니다.

---

-- *2026년 12월 25일에 Antigravity (Gemini 4 Neon)로 작성* --
