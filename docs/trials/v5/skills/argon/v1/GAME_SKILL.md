# gemini-4-argon · v1

v0在960-1027s两胜，但遥测暴露两大隐患：1)120s后弹药满120即切优先级为NSATERC，红瓶R排末尾导致small-biter于340s、small-spitter于640s才完成，而60-150s提前建的6台小远程虫巢与300-480s建的钢/绿瓶/中虫巢长期空置（全程steel=0）；2)840s遭遇敌方70-89峰值反扑，北局silo降至2677且组装机从61损毁至51。本轮改进：始终将R与A/E/T置于优先级前列，开局增补labs(4)与3条红瓶线加速解锁双小虫与子弹科技；推迟小远程虫巢至210s建造、绿瓶与中虫巢产线推迟至600-840s；600s后提前将常驻炮塔提至14-26座并增加炮塔产线，稳固防线同时维持高频混合虫海压制。

```python
if seconds == 0:
    research("gun-turret", "small-biter", "small-spitter", "military", "physical-projectile-damage-1", "weapon-shooting-speed-1", "logistic-science-pack", "steel-processing", "medium-spitter")
    priority("RAETNSC")
    defend(6, 14)
    guard("auto", 22, 4, 10, 1)
    attack("NESW", 2)
    mine(6)
    labs(4)
    line("automation-science-pack", 3)
    line("iron-gear-wheel", 2)
    line("firearm-magazine", 2)
    focus("automation-science-pack", "iron-gear-wheel", "firearm-magazine", "small-biter-nest", "small-spitter-nest")
if seconds == 90:
    mine(10)
    line("gun-turret", 1)
    line("firearm-magazine", 2)
if seconds == 210:
    line("small-spitter-nest", 4)
    attack("ENWS", 3)
if seconds == 330:
    power(2)
    line("small-spitter-nest", 3)
    line("small-biter-nest", 2)
    line("gun-turret", 1)
    focus("small-spitter-nest", "small-biter-nest", "firearm-magazine", "gun-turret", "automation-science-pack")
    attack("NESW", 4)
if seconds == 600:
    mine(14)
    power(2)
    line("electronic-circuit", 2)
    line("steel-plate", 4)
    line("logistic-science-pack", 2)
    attack("EWNS", 5)
if seconds == 840:
    line("medium-spitter-nest", 3)
    focus("medium-spitter-nest", "small-spitter-nest", "firearm-magazine", "steel-plate", "electronic-circuit")
    attack("NESW", 6)
if power_pct < 75:
    restore_power()
    if queued < 60:
        power(1)
if silo < 4900:
    repair("rocket-silo", 1)
if incoming > 6:
    defend(16, 26)
    guard("auto", 20, 2, 12, 1)
    priority("ATERSNC")
else:
    if peak > 15:
        defend(16, 26)
        guard("auto", 21, 3, 12, 1)
    else:
        if seconds > 600:
            defend(14, 24)
            guard("auto", 22, 3, 10, 1)
        else:
            if seconds > 300:
                defend(10, 18)
            else:
                defend(6, 14)
    if ammo < 150:
        priority("ATERNS")
    else:
        if seconds < 540:
            priority("NSRAETC")
        else:
            priority("NSRATCE")
```
