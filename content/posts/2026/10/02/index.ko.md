---
title: "Newsletter #134"
date: 2026-10-02
tags: ["AI-Assisted", "PostgreSQL", "Database", "Performance", "Security", "Linux", "AI Agents"]
categories: ["Newsletter"]
---

*Newsletter #134를 즐겨 주세요.*

## [The startup's Postgres survival guide](https://hatchet.run/blog/postgres-survival-guide)

Hatchet의 CEO Alexander Belanger는 약 2년간 프로덕션에서 Postgres를 운영한 경험을 바탕으로, 장애 대응 중에 공식 매뉴얼보다 찾아보기 쉬운 실전 가이드를 정리했습니다. 스키마에서는 identity 컬럼이나 UUID를 기본 키로 쓰고, `timestamptz`를 항상 사용하며, 정규화 때문에 쿼리가 느려지면 `jsonb`를 고려하라고 권합니다. 읽기 쿼리는 기본 키로 조인하고, `WHERE` 절의 컬럼뿐 아니라 `ON` 절의 컬럼에도 인덱스를 만들어야 합니다. 복합 인덱스에서는 `ORDER BY`에 쓰이는 컬럼을 맨 뒤에 두고 정렬 방향도 맞춥니다. 쓰기 쿼리는 트랜잭션을 짧게 유지하고 그 안에서 외부 서비스를 호출하지 않습니다. 큰 테이블의 인덱스에는 항상 `CREATE INDEX CONCURRENTLY`를 사용하고, 마이그레이션은 기존 스키마에 추가하는 방식으로 진행하며, CHECK 제약 조건을 추가할 때는 `NOT VALID`를 사용합니다. 커넥션은 비용이 크므로 풀링하고, PgBouncer나 `pgxpool`을 우선 고려합니다. 쿼리 플래너는 내부 동작을 완전히 감춰 주지 않는 추상화이며 `pg_stats`의 통계에 의존합니다. 문제를 진단할 때는 `EXPLAIN (ANALYZE, BUFFERS)`를 실행한 뒤 explain.dalibo.com에서 결과를 시각화하고, 지나친 미세 최적화는 피합니다.

심화 부분에서는 `pgx`의 `SendBatch`처럼 쓰기를 배치로 묶으면 처리량이 약 10배 늘어난다고 설명합니다. `pg_stat_activity`로 autovacuum을 모니터링하고 트랜잭션 ID의 랩어라운드에도 주의해야 합니다. 테이블 블로트는 `VACUUM FULL` 대신 `pg_repack`으로, 인덱스 블로트는 `REINDEX INDEX CONCURRENTLY`로 처리하는 것을 권합니다. Hatchet은 `FOR UPDATE SKIP LOCKED`로 작업 큐를 구현하고 인스턴스 간 리스를 관리합니다. 파티셔닝을 하면 파티션별로 autovacuum이 독립적으로 동작하고 오래된 데이터를 거의 즉시 삭제할 수 있어 시계열 데이터에 잘 맞습니다. 매우 큰 테이블을 마이그레이션할 때는 트리거로 새로 기록되는 데이터를 복제하고, 트랜잭션 밖에서 배치 단위로 백필하며, 고유성 제약 조건으로 중복을 방지하는 것이 좋습니다.

## [What is Orasort? understanding Oracle’s Sorting Aglorithm In Simple Terms](https://deepsystemstuff.com/how-oracles-secret-column-sorting-technique-became-public-after-its-patent-expired-making-sorting-5x-faster/)

Nadeem Shaikh는 Oracle이 Mark Callaghan의 이름으로 특허를 등록한 정렬 기법 Orasort를 소개합니다. 글에 따르면 이 특허는 20년의 존속 기간이 끝나 2024년에 만료되었습니다. 이제 누구나 이 기법을 사용할 수 있으며, 데이터베이스의 정렬 속도를 최대 5배까지 높일 수 있다고 합니다. 기존 문자열 비교는 한 번에 한 문자씩 대조하므로, 도메인이 같은 이메일 주소처럼 긴 값이 같은 접두사를 공유하면 비교 횟수가 크게 늘어납니다. Orasort는 각 값에서 8바이트를 가져와 CPU 레지스터에 딱 들어가는 64비트 정수로 바꾼 뒤 한 번에 비교합니다. 이 8바이트로 순서를 결정할 수 있으면 비교를 끝내고, 두 값이 같으면 다음 8바이트를 살핍니다.

정렬 과정에는 몇 가지 기법이 더 쓰입니다. 데이터베이스는 행 전체 대신 정렬 키와 레코드 ID만 RAM 버퍼에 올립니다. 수백만 행처럼 데이터가 RAM에 들어가기에는 너무 크면 여러 부분으로 나눠 디스크에 저장한 뒤 차례로 불러와 처리합니다. 정렬을 계속하는 동안 이미 정렬된 결과를 디스크에 비동기로 기록하고, 마지막에 디스크에 있는 부분들을 병합합니다. 저자는 MySQL이나 PostgreSQL 같은 오픈 소스 데이터베이스가 이 아이디어를 도입했거나 실험 중이며, 클라우드 제공업체도 CPU 사이클을 줄여 운영 비용을 아낄 수 있다고 봅니다. 다만 5배라는 수치와 특허 및 도입 현황에 관한 정보의 출처가 제시되지 않아, 정확한 참고 자료라기보다 아이디어를 직관적으로 설명한 글로 보는 것이 좋습니다.

## [Fornax's Guide To Ridiculously Fast Ethernet](https://docs.pixeldrain.com/posts/2024-03-07_network_optimizations/)

파일 공유 서비스 pixeldrain을 운영하는 Fornax는 별다른 설정 없이 쓸 수 있으리라 기대하고 100 GbE 서버를 빌렸지만, 약 20 Gbit/s의 트래픽을 처리하던 중 서버가 다운됐습니다. NIC 매뉴얼과 커널 소스 코드를 살펴보고, 프로파일링을 하고, 커널에 직접 패치를 적용하는 데 1년 넘게 들인 끝에 100 Gbit/s에 도달했고 전체 설정을 정리했습니다. sysctl에서는 BBR과 qdisc `fq`의 조합을 사용합니다. BBR은 패킷이 손실되어도 처리량이 급격히 떨어지지 않기 때문입니다. 한때 피크 시간대에 RAM이 1 TB인 서버의 메모리가 바닥났지만, `tcp_shrink_window`를 활성화하자 TCP 버퍼에 쓰이는 메모리가 약 80% 줄었습니다. 이 설정은 Cloudflare가 만든 패치로 Linux 6.5부터 사용할 수 있습니다. 연결당 버퍼 상한은 대역폭과 지연 시간의 곱에 맞춰 1 GiB로 높였고, `tcp_mem`은 기본값인 약 5% 대신 RAM의 40–60%로 설정했습니다.

하드웨어는 ConnectX-5/6 카드가 가장 잘 동작했고, 커널에 포함된 드라이버로도 충분했습니다. ethtool에서는 채널 수를 코어 수에 맞추고, 링 버퍼를 최댓값으로 설정하며, 적응형 인터럽트 병합을 끄고 고정값 100 µs를 사용하는 것을 권합니다. BIOS에서는 NUMA를 NPS1로 설정하고, 코어가 128개 이상인 서버에서는 SMT를 끕니다. 효과가 가장 컸던 변경은 IOMMU를 끈 것으로, 부하가 걸린 상태에서 NIC의 안정성이 개선됐습니다. nginx나 Caddy 같은 리버스 프록시를 쓰면 요청마다 커널 경계를 여러 번 넘기 때문에, 저자는 Go HTTP 서버를 직접 사용하고 `SO_REUSEPORT`로 무중단 재시작을 구현했습니다. HTTP/2를 우선했고, 처리량이 그 절반에 못 미친 HTTP/3는 제외했습니다. 마지막으로 최소 구성의 Debian으로 옮기고 최신 커널을 사용했습니다. 커널 6.8과 6.19에서 TCP 성능이 크게 개선됐기 때문입니다.

## [Parity before cutover](https://alexocallaghan.com/parity-before-cutover)

Alex O'Callaghan은 여러 팀이 의존하는 서비스의 두 버전을 동시에 유지했던 경험을 소개합니다. 프로덕션 버전은 온프레미스 서버에서 Python 2로 실행됐고, 별도 브랜치에서 현대화한 Python 3 버전은 기존 버전을 대체하기 위해 클라우드 이전을 기다리고 있었습니다. 코드를 다시 작성하거나 장기 브랜치를 유지한 뒤 마지막에 한 번에 전환하는 빅뱅 방식은 위험을 한곳에 몰아넣고 피드백을 늦춥니다. 긴급 수정 사항은 기존 버전에 먼저 적용한 뒤 새 버전으로 옮겨야 해서 일이 두 배가 되고, 그렇지 않으면 잊히고 맙니다. 두 버전의 동작 차이는 전환 이후에야 드러나 원인을 추적하기 어렵습니다.

저자는 클라우드의 새 버전을 곧바로 목표로 삼는 대신 기존 인프라에서 먼저 실행하자는, 이른바 "한 걸음 물러서서 나아가는" 접근을 제안합니다. 기존 서버의 OS가 Python 3.6까지만 지원했기에, 팀은 우회책을 쓰는 대신 서비스의 Python 버전을 3.7에서 3.6으로 낮췄습니다. 그런 다음 런타임에 환경별 설정을 선택하도록 해 같은 코드베이스를 기존 서버와 Kubernetes 양쪽에 배포할 수 있게 했습니다. 이후에는 모든 릴리스를 두 환경에 배포해 작은 단계마다 차이를 바로 확인할 수 있었고, 문제가 생기면 기존 인프라로 돌아갈 수 있었습니다. 양쪽 코드가 완전히 같아지면 클라우드 전환은 인프라만 바꾸는 작업이 됩니다. 한 번에 바뀌는 변수가 하나인 셈입니다. 얻은 교훈은 이렇습니다. 어떤 변경이 몇 달째 열려 있거나 다른 팀을 기다리고 있다면 한꺼번에 너무 많은 일을 처리하려는 것일 수 있습니다. 뒷걸음처럼 보여도 지금 바로 릴리스할 수 있는 중간 단계를 찾으라고 저자는 권합니다.

## [The new Go JSON API: twice as fast, or 1.5x slower?](https://lemire.me/blog/2026/08/29/the-new-go-json-api-twice-as-fast-or-1-5x-slower/)

Go 1.27부터 표준 라이브러리에 `encoding/json/v2` 패키지가 기본으로 포함됩니다. `Marshal`과 `Unmarshal` 함수는 기존 API의 함수와 거의 같아 보이지만, 유니코드 검증과 대소문자 구분 등 일부 동작이 달라 그대로 교체할 수는 없습니다. 기존 API도 새 엔진을 기반으로 다시 작성됐기 때문에 Daniel Lemire는 `GOEXPERIMENT=nojsonv2`로 빌드한 원래의 `encoding/json`, Go 1.27의 새 백엔드에서 실행되는 기존 API, `json/v2`를 직접 사용하는 방식까지 세 가지를 비교했습니다. 벤치마크는 simdjson의 `twitter.json`, `canada.json`, `citm_catalog.json`을 `any` 타입으로 파싱하는 작업으로, Apple M4 Max와 Intel Xeon Emerald Rapids에서 각각 단일 코어로 실행했습니다.

코드를 바꾸지 않고 Go 1.27로 업그레이드하기만 해도 기존 API의 마샬링 속도가 최대 약 2배 빨라졌습니다. 예를 들어 `twitter.json`은 198 MB/s에서 374 MB/s로 올랐습니다. 언마샬링도 두 파일에서는 빨라졌지만, `canada.json`에서는 128 MB/s에서 106 MB/s로 떨어졌습니다. 원래 구현과 비교하면 `json/v2`는 언마샬링이 1.5~2.3배, 마샬링이 1.2~3배 빨랐습니다. 하지만 고정된 스키마를 가진 작은 구조체 10,000개를 마샬링한 뒤 다시 언마샬링하는 테스트에서는 `json/v2`의 언마샬링이 여전히 빨랐지만, 마샬링은 원래 구현보다 약 1.5배 느렸습니다. 마샬링 성능이 비슷하다는 Go 1.27 릴리스 노트와 다른 결과입니다. 결론적으로 새 API의 언마샬링은 모든 경우에 빨랐고, 마샬링 성능은 데이터 유형에 따라 달랐습니다. `json/v2`로 전환하기 전에 실제 워크로드로 벤치마크를 실행하세요. 구조체를 마샬링할 때는 특히 그렇습니다.

## [A deep dive into DeepSec](https://flaviocopes.com/deepsec/)

Flavio Copes는 Vercel이 Apache 2.0 라이선스로 공개한 AI 보안 스캐너 DeepSec을 살펴봅니다. 풀 리퀘스트의 변경 사항만 검토하는 도구와 달리, DeepSec은 한 번도 검토된 적 없는 오래된 코드까지 저장소 전체를 검사합니다. 먼저 파일 경로와 정규식의 조합으로 패턴을 찾아내는 빠르고 무료인 로컬 스캔을 실행합니다. 그다음 Codex나 Claude Code가 표시된 파일을 읽고 데이터 흐름을 따라가며 기존 방어 장치를 확인합니다. 발견한 문제는 심각도, 신뢰도, 수정 방법과 함께 기록합니다. 에이전트가 두 번째 단계에서 각 문제를 다시 검증하고, 비용이 더 낮은 분류 단계에서 P0부터 P2까지 우선순위를 붙입니다. 모든 상태는 `.deepsec/` 디렉터리에 저장되어 중단한 곳에서 다시 실행할 수 있습니다.

ChatGPT 요금제를 통해 Codex로 flaviocopes.com을 검사했을 때, DeepSec은 파일 729개를 검사해 문제 504건을 보고했습니다. 이 중 Critical 등급은 1건, High 등급은 16건이었습니다. 다만 전체 문제 중 462건은 브라우저에서 실행되는 사이트의 도구에서 나왔습니다. 저자는 Codex에 근본 원인별로 문제를 묶고, 프로덕션에서 실제 위험이 되는 항목과 스크립트나 예제에 해당하는 항목을 구별하도록 했습니다. 그 결과 결제 흐름, 강좌 복원, 공개 폼에 집중할 수 있었습니다. DeepSec으로 저장소의 안전성을 입증할 수는 없고, 오탐도 여전히 있으며, 코드가 모델 제공업체로 전송됩니다. 얻은 교훈은 가공하지 않은 발견 건수는 오해를 부르기 쉽다는 것입니다. 신뢰할 수 없는 입력이 인증, 비공개 데이터, 돈 또는 인프라와 맞닿는 지점부터 살펴보세요.

## [imthenachoman/How-To-Secure-A-Linux-Server: An evolving how-to guide for securing a Linux server.](https://github.com/imthenachoman/How-To-Secure-A-Linux-Server)

저자가 Debian 서버를 직접 구축할 때 작성한 메모를 토대로 Linux 서버를 보호하는 절차를 정리한 오픈 소스 가이드입니다. CC BY-SA 4.0 라이선스를 적용하며 GitHub 스타는 3만 1천 개가 넘습니다. 저자에 따르면 관련 지식은 수많은 글에 흩어져 있고, 대부분의 사람은 매일 Linux를 설치하지 않아 기본 절차를 잊기 쉽습니다. 서버가 인터넷에 연결되는 순간 공격 대상이 됩니다. 공격자는 눈에 띄지 않게 데이터를 복사하거나 서버를 DDoS 공격에 쓰이는 노드로 바꿀 수 있습니다. 저자는 이 가이드를 먼저 읽고 CIS Benchmarks를 나중에 읽어 CIS의 권고를 우선할 수 있게 하라고 권합니다.

SSH 부분에서는 공개 키와 개인 키를 사용하고, `AllowGroups`로 로그인할 수 있는 사용자를 제한하며, `sshd_config`를 강화하고, 길이가 짧은 Diffie-Hellman 키를 제거하고, 2FA를 활성화하는 방법을 안내합니다. 기본 설정에는 `sudo`와 `su`를 쓸 수 있는 사용자 제한, FireJail 샌드박스에서 애플리케이션 실행, `/proc` 보호, 강력한 비밀번호 적용, 보안 패치 자동 업데이트가 포함됩니다. 네트워크 부분에서는 Docker가 UFW를 우회하는 경우에 대처하는 방법과 함께 UFW를 방화벽으로 사용하는 방법, PSAD로 iptables 로그에서 공격을 탐지하는 방법, Fail2Ban과 CrowdSec으로 애플리케이션에 대한 비정상 접근을 차단하는 방법을 다룹니다. 점검 부분에서는 AIDE, ClamAV, Rkhunter, logwatch, Lynis, OSSEC을 소개합니다. 마지막 "위험 구역"에서는 커널 sysctl 설정 강화, GRUB 비밀번호 설정, root 로그인 비활성화처럼 신중하게 검토해야 할 변경을 다룹니다. 커뮤니티에서 작성한 Ansible 플레이북으로 이 절차를 자동화할 수도 있습니다.

## [Postgres 19: How Our Advice Has Changed Since We Wrote It](https://www.crunchydata.com/blog/postgres-19-how-our-advice-has-changed-since-we-wrote-it)

Crunchy Data의 Christopher Winslett은 데이터 적재, 저장, 인덱스, 파티셔닝을 다룬 예전 글을 다시 읽으며 Postgres 19 베타에서도 어떤 조언이 여전히 유효한지 살펴봅니다. 대부분 Postgres 10이나 11을 기준으로 쓴 글입니다. 버전 18에 도입된 비동기 I/O는 순차 스캔, 비트맵 힙 스캔, vacuum의 속도를 높입니다. 버전 19에는 I/O 워커 수 자동 조절, `EXPLAIN (ANALYZE, IO)`, 병렬 autovacuum이 추가됐고, JIT는 기본적으로 꺼져 있습니다. `COPY`의 기능도 늘었습니다. SIMD를 이용한 CSV 파싱, `ON_ERROR set_null`, 여러 헤더 행 건너뛰기, JSON 직접 내보내기, 파티션 테이블에서의 `COPY TO` 실행을 지원합니다. TOAST의 기본 압축 알고리즘은 LZ4로 바뀌었지만 기존 데이터는 원래 압축 방식을 유지합니다. `VACUUM FULL`과 `CLUSTER`를 대신할 `REPACK` 명령도 사용할 수 있으며, `CONCURRENTLY` 옵션이 포함됩니다.

BRIN 인덱스에는 완전히 정렬되어 있지 않은 데이터에 쓰는 연산자 클래스 `minmax_multi`와 UUID 동등 비교에 쓰는 bloom 연산자 클래스가 추가됐습니다. 버전 18부터 B-tree는 스킵 스캔을 지원합니다. 복합 인덱스의 첫 번째 컬럼에 서로 다른 값이 적다면 뒤쪽 컬럼으로 필터링하는 쿼리에도 이 인덱스를 쓸 수 있어, 중복되는 단일 컬럼 인덱스를 일부 제거할 수 있습니다. 파티셔닝에는 `MERGE PARTITIONS`와 `SPLIT PARTITION`이 추가됐지만, 두 명령 모두 `ACCESS EXCLUSIVE` 락을 잡으므로 유지보수 시간에만 실행해야 합니다. 결론적으로 핵심 조언은 뒤집히지 않았습니다. 대량 적재에 `COPY`를 쓰고, JSON은 `jsonb`로 저장하며, 파티셔닝은 데이터 수명 주기 관리에 우선 활용한다는 원칙은 여전히 유효합니다. Postgres 19는 주로 이런 원칙을 더 쉽게 따르도록 도와줍니다. 기존 사고방식은 그대로 두고 명령과 설정을 업데이트한 뒤, 업그레이드가 끝나면 `EXPLAIN (ANALYZE, BUFFERS, IO)`로 다시 확인하세요.

## [How we saved 100 terabytes of memory by optimizing 1.1.1.1’s DNS cache](https://blog.cloudflare.com/dns-cache-memory-optimization-1111/)

1.1.1.1을 비롯한 Cloudflare의 여러 DNS 서비스를 뒷받침하는 Rust 기반 플랫폼 Big Pineapple은 캐시에 2,500억 개가 넘는 엔트리를 저장합니다. 이 규모에서는 엔트리당 1바이트만 낭비해도 시스템 전체로는 250 GB 이상을 차지합니다. 엔트리는 일단 저장하면 절대 변경되지 않지만, 각 필드에는 할당 용량을 별도로 저장하고 필요 이상으로 메모리를 할당하는 `Vec`과 `String`이 여전히 쓰이고 있었습니다. 각 레코드의 크기도 가장 큰 DNS 레코드 유형의 크기에 맞춰져 있어 A와 AAAA 레코드에는 낭비되는 공간이 많았습니다. 팀은 실제 트래픽을 모사한 벤치마크와 엔트리별 메모리 사용량을 추적하는 맞춤형 할당기를 사용했습니다. 시스템이 느려지지 않도록 처리량과 지연 시간도 함께 측정했습니다.

팀은 다섯 가지를 바꿨습니다. `Vec`/`String`을 `Box<[T]>`/`Box<str>`으로 교체하고, 레코드 목록 세 개를 하나로 합쳐 `u16` 오프셋으로 각 구간을 표시했습니다. 소유자 이름이 질의 이름과 같으면 생략하고, TXT나 NAPTR처럼 크기가 큰 enum 변형은 `Box`로 간접 참조하게 했습니다. 마지막으로 모든 레코드를 전송 형식의 바이트로 패킹해 한 번에 할당한 메모리에 저장했습니다. 이렇게 하면 A, AAAA, TXT 등의 레코드를 파싱하지 않고 응답에 바로 복사할 수 있습니다. 벤치마크에서 엔트리당 메모리는 953바이트에서 420바이트로 56% 줄었고, 삽입 처리량은 43% 늘었으며, 조회 지연 시간은 19% 줄었습니다. 프로덕션에서 상주 메모리 사용량의 p99는 9.3 GB에서 5.3 GB로 줄었고, 전체적으로 서버 약 130대의 RAM에 해당하는 100 TB가량을 절약했습니다. Cloudflare는 절약한 메모리로 캐시를 확장해 적중률을 높이고 업스트림으로 보내는 질의를 줄일 계획입니다.

## [Agentic Code Quality](https://addyo.substack.com/p/agentic-code-quality)

Addy Osmani는 기존 코드 리뷰로는 에이전트가 생성하는 코드의 양을 따라가지 못하므로, 품질 관리를 에이전트의 하네스와 실행 환경, 주변 시스템에 맡겨야 한다고 주장합니다. 소프트웨어 품질은 이제 에이전트에 어떤 제약을 두느냐에 달려 있다는 것이 핵심입니다. 단위 테스트, 속성 기반 테스트, 인수 테스트와 함께, 코드를 일부러 바꿨을 때 테스트가 결함을 감지하는지 확인하는 뮤테이션 테스트, 순환 복잡도 같은 지표가 제약에 포함됩니다. 코드를 일일이 읽지 않아도 되는 범위는 위험도에 따라 달라집니다. 프로토타입이나 일회용 코드는 사람이 읽지 않고 넘어갈 수 있지만, 중요한 코드는 사람이 직접 읽거나 엄격한 제약을 적용해야 합니다. 목표는 에이전트가 신뢰할 수 있는 피드백을 받고, 실패하더라도 피해가 작도록 환경을 꾸리는 것입니다.

제약은 작업을 시작하기 전, 작업 중에 피드백을 주는 시점, 프로덕션 진입 시점의 세 단계에 적용하는 것이 좋습니다. 타입 안전성, 성능, 보안 스캔처럼 각 검증 단계에는 고유한 책임을 둡니다. 컴파일러, 테스트 실패, 보안 정책, CI는 각각 이른 시점에 백프레셔를 걸어 문제를 마지막 리뷰 한 번에 몰아넣는 일을 막습니다. 변경량이 검증 역량을 넘어가면 팀은 검증 시스템을 확장하거나, 코드 생성 속도를 낮추거나, 품질 기준을 낮출 수 있습니다. 저자가 가장 피하고 싶은 선택은 품질 기준을 낮추는 것입니다. 사람의 주의력은 한정되어 있으므로 의도, 취향, 아키텍처처럼 섬세한 판단이 필요한 일에 쓰고, 자동화된 안전장치가 실패할 때만 사람이 개입하도록 합니다.

### Bonus

**동영상:**
[How the JVM Really Works](https://www.youtube.com/watch?v=bF28LFPjFsI)
> ByteByteGo의 동영상은 Java 코드가 바이트코드로 컴파일되는 순간부터 머신에서 실행되기까지 Java Virtual Machine이 내부에서 어떻게 동작하는지 설명합니다.

**이미지:**
![MCP vs RAG vs AI Agents](https://substackcdn.com/image/fetch/$s_!tsAw!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb0fa724e-feb3-4ec6-9c53-50437d9cf884_2484x3002.png)
![9 Distributed Systems Patterns You Should Know](https://substackcdn.com/image/fetch/$s_!aJjm!,w_1100,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F79e409f6-979a-4756-9366-de84824ab9d8_2484x3002.png)
