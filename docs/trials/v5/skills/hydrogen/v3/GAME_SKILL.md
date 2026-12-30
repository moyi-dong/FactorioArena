# gemini-4-hydrogen · v3

v2四局三胜一负，D-2-1在1304s被174/149峰值攻破且敌基地满血。本版保留无钢双小虫与早期军科架构，改用peak与incoming共同触发防线并扩至20/36座，防波次间隙撤防；480s起guard扩至半径25、备弹10发，ammo<120即切回ATNR保底弹药；600s补mine(10)、power(2)、2台small-spitter-nest与1台gun-turret，并将attack增至batch 6以突破敌方炮台阵。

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
    defend(14, 24)
    guard("auto", 25, 5, 10, 1)
    attack("ES", 4)
    line("small-spitter-nest", 2)
    line("gun-turret", 1)
if seconds == 600:
    power(2)
    mine(10)
    attack("ES", 6)
    line("small-spitter-nest", 2)
    line("gun-turret", 1)
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if peak > 60:
    defend(20, 36)
elif incoming > 30:
    defend(20, 36)
elif peak > 15:
    defend(16, 28)
elif incoming > 8:
    defend(16, 28)
if ammo < 120:
    priority("ATNR")
elif seconds > 300:
    priority("SNAT")
```
