---
title: "배터리가 완전히 충전되지 않을 때"
date: 2020-05-20
tags: [ "Linux", "Battery" ]
---

먼저 충전이 중간에 멈추는 현상과 배터리 열화를 구분해야 합니다.

배터리 열화는 충전량이 100%로 표시돼도 완충 용량이 제조사의 설계 용량에 못 미치는 상태입니다. 다음 명령으로 확인할 수 있습니다.

```shell
sudo tlp-stat -b
```

예를 들어 지금 제 컴퓨터에서는 이렇게 나옵니다.

```shell
---TLP 1.3.1 --------------------------------------------
---Battery Features: Charge Thresholds and Recalibrate
natacpi = active (data, thresholds)
tpacpi-bat = active (recalibrate)
tp-smapi = inactive (ThinkPad not supported)
---ThinkPad Battery Status: BAT0 (Main / Internal)
/sys/class/power_supply/BAT0/manufacturer = LGC
/sys/class/power_supply/BAT0/model_name = 01AV463
/sys/class/power_supply/BAT0/cycle_count = 90
/sys/class/power_supply/BAT0/energy_full_design = 45000 [mWh]
/sys/class/power_supply/BAT0/energy_full = 38280 [mWh]
/sys/class/power_supply/BAT0/energy_now = 38280 [mWh]
/sys/class/power_supply/BAT0/power_now = 0 [mW]
/sys/class/power_supply/BAT0/status = Full
/sys/class/power_supply/BAT0/charge_start_threshold = 96 [%]
/sys/class/power_supply/BAT0/charge_stop_threshold = 96 [%]
tpacpi-bat.BAT0.forceDischarge = 0
Charge = 100.0 [%]
Capacity = 85.1 [%]
```

제 배터리의 설계 용량은 45000 mWh인데, 지금은 100%까지 충전해도 38280 mWh입니다. 출력 맨 아래에 나온 용량 비율을 보면 처음보다 약 14.9% 줄었습니다. 1년 동안 썼고 게임도 자주 해서 본체가 꽤 뜨거웠으니, 이 정도면 평범하다고 봅니다.

이게 배터리 열화입니다. 제 경우는 아직 괜찮지만, 가령 용량이 90%나 줄었다면 새 배터리로 교체하는 수밖에 없습니다. 배터리란 게 어차피 언젠가는 닳으니까요 :v

이번에 이야기하고 싶은 건 배터리가 어느 정도까지만 충전되고 멈추는 경우입니다. 90~95%쯤에서 멈춘다면 정상일 수 있습니다. 일부 기기는 그 정도에서 충전을 멈추도록 설계됐거든요. 하지만 60%나 80%쯤에서 멈춘다면(저는 79%였습니다) 좀 “이상한” 경우입니다. 원인은 모르지만 다음과 같이 해결했습니다.

```shell
sudo tlp fullcharge
```

잘 해결되길, 그리고 배터리도 컴퓨터와 함께 오래가길 바랍니다 :)))
