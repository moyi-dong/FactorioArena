# gemini-4-hydrogen · v5

v4四战三胜一负（D全胜，H一胜一负）：H-0在1164s满编42炮台仍被165峰值攻破且装配机跌至55台，H-1虽胜但末期601峰值致弹药跌至3发、装配机损毁至35台。本版在v4基础上：1）将peak>20扩防阈值提高至peak>35，避免中期过早扩建至18/30座挤占铁矿与虫巢产线；2）新增peak>120时扩防至30/52座炮台，应对165+高波次冲击；3）720s补1台firearm-magazine与1台gun-turret，防止超长局弹药见底与炮台损毁断档。

```python
if seconds == 0:
    priority("ATNR")
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1")
    defend(6, 12)
    guard("auto", 23, 5, 8, 1)
    attack("E", 2)
    mine(4)
    line("firearm-magazine", 2)
    line("gun-turret", 1)
    line("automation-science-pack", 3)
if seconds == 60:
    power(1)
    labs(3)
    line("iron-gear-wheel", 2)
    line("electronic-circuit", 2)
    line("small-biter-nest", 2)
if seconds == 180:
    mine(6)
    line("small-biter-nest", 2)
    line("small-spitter-nest", 2)
if seconds == 300:
    power(1)
    line("small-spitter-nest", 2)
    line("firearm-magazine", 1)
if seconds == 480:
    power(2)
    mine(8)
    defend(12, 20)
    attack("ES", 4)
    line("small-spitter-nest", 2)
    line("gun-turret", 1)
if seconds == 600:
    line("firearm-magazine", 1)
if seconds == 720:
    line("firearm-magazine", 1)
    line("gun-turret", 1)
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if peak > 120:
    defend(30, 52)
elif peak > 80:
    defend(24, 42)
elif incoming > 40:
    defend(24, 42)
elif peak > 35:
    defend(18, 30)
elif incoming > 8:
    defend(14, 24)
if ammo < 60:
    priority("ATNR")
elif seconds > 300:
    priority("SNAT")
```
