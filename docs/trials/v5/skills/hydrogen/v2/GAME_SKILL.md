# gemini-4-hydrogen · v2

v1四局三胜一负，D-0在1094s被180波次攻破（敌基地仅剩366血），D-1弹药一度跌至11发；且660s预建的3台medium-spitter-nest因缺钢（720s仅20钢、840s归零）全场0产出。本版删去中虫巢与炼钢，将资源转投small-spitter-nest与弹药/机枪产线；研发队列提前military、physical-projectile-damage-1与weapon-shooting-speed-1；并将后期紧急防线扩至18/30座炮台。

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
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if incoming > 40:
    defend(18, 30)
elif incoming > 8:
    defend(14, 24)
if ammo < 60:
    priority("ATNR")
elif seconds > 300:
    priority("SNAT")
```
