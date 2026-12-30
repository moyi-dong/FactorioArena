# gemini-4-hydrogen · v0

开局优先保证弹药与炮塔防御，随后扩建红绿瓶与钢板电路产线，中期转中型喷吐者压制敌方发射井，并根据电力与发射井血量动态修复。

```python
if seconds == 0:
    priority("ATNR")
    research("gun-turret", "small-biter", "small-spitter", "logistic-science-pack", "steel-processing", "medium-spitter")
    defend(6, 12)
    guard("auto", 23, 5, 8, 1)
    attack("E", 2)
    mine(4)
    line("firearm-magazine", 2)
    line("gun-turret", 1)
    line("automation-science-pack", 2)
if seconds == 60:
    power(1)
    line("iron-gear-wheel", 2)
    line("electronic-circuit", 2)
if seconds == 120:
    labs(2)
    line("small-biter-nest", 2)
    line("small-spitter-nest", 2)
if seconds == 240:
    power(1)
    mine(6)
    line("steel-plate", 2)
    line("logistic-science-pack", 2)
if seconds == 420:
    power(2)
    line("medium-spitter-nest", 3)
    attack("ES", 4)
if seconds == 600:
    power(2)
    mine(8)
    defend(10, 18)
    line("small-spitter-nest", 3)
    line("medium-spitter-nest", 3)
if power_pct < 80:
    restore_power()
if silo < 4500:
    repair("rocket-silo", 1)
if incoming > 8:
    defend(12, 20)
if ammo < 50:
    priority("ATNR")
elif seconds > 300:
    priority("SNAT")
```
