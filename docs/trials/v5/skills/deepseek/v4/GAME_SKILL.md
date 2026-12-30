# deepseek-flash · v4

四局审计：steel全程为0、电路仅1线，900s前中型巢从未成功（停92-98%装配），小巢因缺铁板失败6-17次；两负有840-960s达65-72的集群突防，且D-0在960s后断电。incumbent留下重要正收益：带电可防peak 101；instrumentation应先撤掉queued<10自动小巢、弹匣封顶1级，地雷仅180/360s，钢×2+电路×2用reserve铁板与钢材稳住，900s后一次性medium，peak>12 proactive防守与attack抢攻保留。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("ATNR")
    focus("firearm-magazine","iron-gear-wheel","logistic-science-pack")
    line("firearm-magazine",1)
    line("logistic-science-pack",2)
    line("gun-turret",2)
    guard("auto",23,5,8,1)
    defend(4,0)
if seconds == 30:
    labs(2)
if seconds == 60:
    defend(6,2)
    guard("ring",20,4,8,1)
if seconds == 120:
    reserve("iron-plate",30)
if seconds == 180:
    mine(3)
    attack("E",1)
if seconds == 240:
    line("steel-plate",1)
    line("electronic-circuit",1)
    focus("steel-plate","electronic-circuit")
if seconds == 300:
    defend(8,3)
    line("steel-plate",1)
    reserve("steel-plate",70)
    reserve("electronic-circuit",80)
if seconds == 360:
    mine(3)
    guard("N",18,5,10,1)
    guard("S",18,5,10,1)
if seconds == 420:
    attack("N",1)
    line("small-biter-nest",1)
if seconds == 600:
    attack("E",2)
    defend(10,4)
    line("small-spitter-nest",1)
if seconds == 720:
    line("electronic-circuit",1)
    line("steel-plate",1)
    research("medium-spitter","steel-processing")
if seconds == 900:
    line("medium-spitter-nest",1)
    guard("auto",20,6,12,1)
    defend(12,5)
if seconds == 1080:
    line("medium-spitter-nest",1)
    mine(5)
    defend(14,6)
if seconds == 1200:
    attack("N",2)
    attack("S",2)
    guard("ring",18,6,12,1)
if seconds == 1500:
    line("firearm-magazine",1)
    defend(16,7)
if seconds == 1800:
    attack("E",3)
    defend(18,8)
    guard("auto",18,8,14,1)
if seconds == 2100:
    line("medium-spitter-nest",1)
    attack("W",3)
if seconds == 2400:
    defend(20,10)
    guard("auto",18,8,14,1)
if peak > 12:
    defend(18,10)
    guard("auto",20,6,14,1)
    attack("E",2)
if peak > 40:
    defend(20,12)
    guard("auto",18,6,16,1)
if peak > 60:
    defend(20,12)
    guard("ring",18,6,16,1)
if silo < 3500:
    repair("rocket-silo",1)
    defend(20,12)
if power_pct < 80:
    power(2)
if power_pct < 60:
    pause("small-spitter-nest")
if loaded < guns:
    line("firearm-magazine",1)
if incoming > 8:
    attack("E",2)
    defend(16,8)
if queued < 6:
    line("firearm-magazine",1)
if queued < 3:
    line("small-spitter-nest",1)
```
