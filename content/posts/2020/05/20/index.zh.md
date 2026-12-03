---
title: "电池充不满"
date: 2020-05-20
tags: [ "Linux", "Battery" ]
---

这里要区分一下电池老化和充不满。

电池老化是指充电显示达到 100%，实际满充容量却低于厂商的设计容量。可以运行这条命令查看：

```shell
sudo tlp-stat -b
```

比如，我现在看到的输出如下：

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

我的电池设计容量是 45000 mWh，但现在充到 100% 也只有 38280 mWh。输出底部给出了容量比例，算下来比最初少了约 14.9%。我觉得这还算正常，毕竟已经用了一年，期间经常打游戏，机器也挺热的。

这就是电池老化。我这个情况还好，但如果容量损失达到 90%，比如说，那就只能换新电池了。毕竟电池造出来就是……迟早会老化的嘛 :v

接下来才是我想说的情况：电池充到某个比例就停了。停在 90%～95% 左右算正常，有些机器就是这样设计的。不过如果只到 60% 或 80% 左右（我遇到的是 79%），就有点「不正常」了。我也不知道是什么原因，不过可以这样解决：

```shell
sudo tlp fullcharge
```

祝大家顺利，也祝你们的电池能陪电脑一直用下去 :)))
