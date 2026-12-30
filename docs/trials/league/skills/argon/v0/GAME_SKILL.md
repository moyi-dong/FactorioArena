# gemini-4-argon · v0

初局采用早RUSH策略：开局优先解锁炮塔、小型近战虫与远程虫，补充铁矿和齿轮/弹药产能，利用9个备用组装机快速扩充小虫巢与科技，中期看情况补军事科技或转中型远程虫，全程监控电力与防守压力。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1", "logistic-science-pack", "steel-processing", "medium-spitter")
    priority("ATNSRECF")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NESW", 2)
    mine(6)
    line("firearm-magazine", 2)
    line("iron-gear-wheel", 2)
    line("automation-science-pack", 2)
    focus("firearm-magazine", "iron-gear-wheel", "automation-science-pack", "small-spitter-nest", "small-biter-nest")
if seconds == 60:
    line("small-spitter-nest", 3)
    line("gun-turret", 1)
if seconds == 150:
    mine(10)
    line("small-spitter-nest", 3)
    line("firearm-magazine", 2)
    attack("ENWS", 3)
if seconds == 300:
    power(2)
    line("electronic-circuit", 2)
    line("steel-plate", 4)
    line("logistic-science-pack", 2)
    attack("NESW", 4)
if seconds == 480:
    line("medium-spitter-nest", 3)
    focus("firearm-magazine", "medium-spitter-nest", "small-spitter-nest", "steel-plate", "electronic-circuit")
    attack("EWNS", 5)
if power_pct < 70:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4800:
    repair("rocket-silo", 1)
if incoming > 8:
    defend(12, 20)
    guard("auto", 20, 2, 12, 1)
    priority("ATENS")
else:
    if ammo < 120:
        priority("ATERSN")
    else:
        priority("NSATERC")
    if seconds > 300:
        defend(8, 16)
    else:
        defend(6, 14)
```
