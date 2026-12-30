# deepseek-flash · v0

前期先稳红瓶与炮塔弹药，60秒后按peak补防线；钢材与电路充足后再排中型喷吐巢，避免过早扩张拖慢生产。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("ATNR")
    focus("firearm-magazine","iron-gear-wheel","logistic-science-pack")
    line("firearm-magazine",2)
    line("logistic-science-pack",2)
    line("gun-turret",2)
    guard("auto",23,5,8,1)
    defend(4,0)
if seconds == 30:
    mine(4)
    labs(2)
if seconds == 60:
    defend(6,2)
    guard("ring",20,4,8,1)
    line("small-biter-nest",2)
if seconds == 120:
    line("small-spitter-nest",1)
    focus("small-biter-nest","small-spitter-nest")
    line("firearm-magazine",2)
if seconds == 180:
    attack("E",1)
    guard("E",18,6,10,1)
if seconds == 240:
    mine(6)
    line("steel-plate",2)
    line("electronic-circuit",2)
if seconds == 300:
    defend(8,3)
    attack("N",1)
if seconds == 420:
    line("small-biter-nest",2)
    line("small-spitter-nest",2)
    guard("N",18,5,8,1)
    guard("S",18,5,8,1)
if seconds == 600:
    attack("E",2)
    attack("W",2)
    defend(10,4)
    research("medium-spitter","steel-processing")
if seconds == 900:
    line("medium-spitter-nest",1)
    reserve("steel-plate",70)
    reserve("electronic-circuit",80)
    guard("auto",20,6,10,1)
if seconds == 1200:
    attack("N",2)
    attack("S",2)
    defend(12,5)
if seconds == 1500:
    line("firearm-magazine",3)
    mine(7)
if seconds == 1800:
    attack("E",3)
    guard("E",16,8,12,1)
    defend(14,6)
if seconds == 2100:
    line("medium-spitter-nest",2)
    attack("W",3)
if seconds == 2400:
    defend(16,8)
    guard("auto",18,8,12,1)
if peak > 12:
    defend(18,10)
    guard("auto",18,6,12,1)
if silo < 3500:
    repair("rocket-silo",1)
    defend(20,12)
if power_pct < 80:
    power(2)
if loaded < guns:
    line("firearm-magazine",2)
if incoming > 8:
    attack("E",2)
if queued < 10:
    line("small-spitter-nest",1)
    line("firearm-magazine",1)
```
