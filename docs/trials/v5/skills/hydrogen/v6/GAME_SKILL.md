# gemini-4-hydrogen · v6

v5四战全胜（D-1于991s速胜，H-0/H-1分别顶住510与397峰值），全程电力100%且弹药最低98发未见底。但1300s后高波次下52座炮台上限仍显吃紧（H-0末期炮台跌至39座，D-0装配机跌至50台）。本版保留v5全部核心节奏，仅做三点稳健强化：1）新增peak>220时扩防至36/64座炮台，应对236-510级超高波次；2）720s同步mine(10)保障后期矿产；3）960s补1台gun-turret与1台firearm-magazine维持超长局战损补给。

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
    mine(10)
    line("firearm-magazine", 1)
    line("gun-turret", 1)
if seconds == 960:
    power(1)
    line("firearm-magazine", 1)
    line("gun-turret", 1)
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if peak > 220:
    defend(36, 64)
elif peak > 120:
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
