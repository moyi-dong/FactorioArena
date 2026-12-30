# gemini-4-hydrogen · v1

v0在755-788秒满血获胜，但6台medium-spitter-nest在420-600秒过早预建，结束时科技仅58%-70%导致全程闲置；且480秒时sent为0，前期出兵偏慢。本版开局增建至3台红瓶与3座实验室以提前解锁小虫科技，60-300秒集中扩建4台small-biter-nest与4台small-spitter-nest提速中期压制，并将medium-spitter-nest延后至660秒且减半为3台，避免资源浪费。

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
    line("steel-plate", 2)
    line("logistic-science-pack", 2)
    line("small-spitter-nest", 2)
if seconds == 480:
    power(2)
    mine(8)
    defend(10, 18)
    attack("ES", 4)
if seconds == 660:
    power(2)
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
