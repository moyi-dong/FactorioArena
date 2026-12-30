# gemini-4-hydrogen · v4

v3四战一胜三负，H-0在758s仅22座炮台被76峰值攻破，D-3两局在1016-1192s遭234-309峰值虫潮击穿且弹药跌至41-87发。本版以v2为基础，移除v3 600s过度扩张，仅在600s补1台firearm-magazine保底弹药；保留guard(23,5,8,1)与ammo<60保底阈值，并用peak与incoming共同触发阶梯防线（峰值>80扩至24/42座，>20扩至18/30座），兼顾中期稳健与后期抗压。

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
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if peak > 80:
    defend(24, 42)
elif incoming > 40:
    defend(24, 42)
elif peak > 20:
    defend(18, 30)
elif incoming > 8:
    defend(14, 24)
if ammo < 60:
    priority("ATNR")
elif seconds > 300:
    priority("SNAT")
```
