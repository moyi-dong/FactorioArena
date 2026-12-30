# deepseek-flash · v1

两局均在约1000—1170秒获胜且silo满血，但铁板长期短缺：小型喷吐巢与弹匣失败约20次/局，mine仅两次且偏晚，索敌peak为0说明对手未压上。下局保留红瓶、炮塔与弹药节奏，提前补矿并优先补钢/电路，减少小型喷吐巢批量追加，避免耗尽铁板；防守仍以auto+环为主，敌方若来犯再强化两侧。

```python
if seconds == 0:
    research("gun-turret","small-biter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1","small-spitter")
    focus("firearm-magazine","iron-gear-wheel","logistic-science-pack")
    line("firearm-magazine",2)
    line("logistic-science-pack",2)
    line("gun-turret",2)
    guard("auto",23,5,8,1)
    defend(4,0)
if seconds == 30:
    mine(5)
    labs(2)
if seconds == 60:
    defend(6,2)
    guard("ring",20,4,8,1)
    line("small-biter-nest",1)
if seconds == 120:
    mine(6)
    line("small-spitter-nest",1)
    focus("iron-gear-wheel","firearm-magazine","small-biter-nest")
    line("firearm-magazine",2)
if seconds == 180:
    attack("E",1)
    guard("E",18,6,10,1)
if seconds == 240:
    mine(8)
    line("steel-plate",2)
    line("electronic-circuit",2)
if seconds == 300:
    defend(8,3)
    attack("N",1)
if seconds == 420:
    line("small-biter-nest",2)
    line("small-spitter-nest",1)
    guard("N",18,5,8,1)
    guard("S",18,5,8,1)
if seconds == 600:
    attack("E",2)
    defend(10,4)
    research("medium-spitter","steel-processing")
    reserve("steel-plate",70)
if seconds == 900:
    line("medium-spitter-nest",1)
    reserve("electronic-circuit",80)
    guard("auto",20,6,10,1)
if seconds == 1200:
    attack("N",2)
    defend(12,5)
if seconds == 1500:
    line("firearm-magazine",2)
if seconds == 1800:
    attack("E",3)
    defend(14,6)
if seconds == 2100:
    attack("W",3)
    guard("W",18,6,10,1)
if seconds == 2400:
    defend(16,8)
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
if queued < 6:
    line("firearm-magazine",1)
    line("small-biter-nest",1)
```
