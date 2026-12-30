# deepseek-flash · v3

四局对手均在720-970秒以peak 84-300集群突防，11-12炮被秒；我方steel全程0、电路缺、中型巢未成军，小巢因缺铁板/齿轮失败10余次，说明过早饱和mine与过量小巢挤占铁板。保留v0的ATNR、早建钢/电路链与medium-spitter研究，但：mine改为0/180/360且mine(3)，早期弹匣与炮塔优先、小巢每次1条；300秒建1钢+1电路并reserve钢70/电路80；peak>12提前defend(18,10)+guard("auto",20,6,12,1)并attack抢攻打散集结；900秒后再排medium-spitter-nest(1)。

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
    mine(3)
if seconds == 30:
    labs(2)
if seconds == 60:
    defend(6,2)
    guard("ring",20,4,8,1)
    line("small-biter-nest",1)
if seconds == 120:
    line("small-spitter-nest",1)
    focus("small-biter-nest","small-spitter-nest")
    line("firearm-magazine",2)
if seconds == 180:
    mine(3)
    attack("E",1)
    guard("E",18,6,10,1)
if seconds == 240:
    line("steel-plate",1)
    line("electronic-circuit",1)
    reserve("iron-plate",30)
if seconds == 300:
    defend(8,3)
    attack("N",1)
    line("steel-plate",1)
    reserve("steel-plate",70)
    reserve("electronic-circuit",80)
if seconds == 360:
    mine(3)
    guard("N",18,5,8,1)
    guard("S",18,5,8,1)
if seconds == 420:
    line("small-biter-nest",1)
if seconds == 600:
    attack("E",2)
    attack("W",2)
    defend(10,4)
    research("medium-spitter","steel-processing")
if seconds == 900:
    line("medium-spitter-nest",1)
    guard("auto",20,6,10,1)
    line("electronic-circuit",1)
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
    line("medium-spitter-nest",1)
    attack("W",3)
if seconds == 2400:
    defend(16,8)
    guard("auto",18,8,12,1)
if peak > 12:
    defend(18,10)
    guard("auto",20,6,12,1)
    attack("E",2)
if peak > 60:
    defend(20,12)
    guard("auto",18,6,14,1)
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
    line("firearm-magazine",1)
    line("small-spitter-nest",1)
```
