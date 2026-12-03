---
title: "バッテリーが満充電にならない"
date: 2020-05-20
tags: [ "Linux", "Battery" ]
---

まず、充電が途中で止まる現象とバッテリーの劣化を区別しましょう。

バッテリーの劣化とは、充電表示が 100% でも、満充電時の容量がメーカーの設計値に届かない状態です。次のコマンドで確認できます。

```shell
sudo tlp-stat -b
```

私のマシンでは、今こんな出力が出ます。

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

私のバッテリーの設計容量は 45000 mWh ですが、今は 100% まで充電しても 38280 mWh です。出力の一番下にある容量の割合から、当初より約 14.9% 減ったことが分かります。1 年使ってきましたし、よくゲームをして本体もかなり熱くなっていたので、これくらいなら普通かなと思います。

これがバッテリーの劣化です。私のはまだ大丈夫ですが、例えば容量の 90% を失ったら、新しいバッテリーに交換するしかありません。まあ、バッテリーはいずれ劣化するものですしね :v

今回取り上げたいのは、バッテリーがある割合まで充電されると、そこで止まってしまうケースです。90〜95% くらいで止まるなら、そういう設計の機種もあるので普通です。でも 60% や 80% くらい（私の場合は 79%）で止まるのは、さすがに「おかしい」です。原因は分かりませんが、次の方法で解決できました。

```shell
sudo tlp fullcharge
```

うまくいきますように。バッテリーもマシンと一緒に長持ちしますように :)))
