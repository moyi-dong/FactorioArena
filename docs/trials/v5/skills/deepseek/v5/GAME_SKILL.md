# deepseek-flash · v5

四局证据：steel全程0（240-1080s），电路最多2线；medium在840s后才研究（1055s进度6%），小巢25条仍缺铁板失败10+次，弹匣缺齿轮5次；对手860-1055s以peak 69-338集群突防。对策：回归incumbent的ATNR与早钢链，但压低小巢与弹匣（每30s各≤1），0s只1弹匣+1红瓶；180s mine(2)，240s钢+电路，300s各+1并reserve铁板40/钢70/电路80；600s前不排medium，900s后才排中型巢；peak>12即defend(18,10)+guard(auto,20,6,12,1)并attack抢攻；power_pct<80再补电，silo<3500维修。

```python
if seconds == 0:
    research("gun-turret","small-biter","small-spitter","logistic-science-pack","military","physical-projectile-damage-1","weapon-shooting-speed-1")
    priority("ATNR")
    focus("firearm-magazine","iron-gear-wheel","logistic-science-pack","steel-plate","electronic-circuit")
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
    reserve("iron-plate",40)
if seconds == 180:
    mine(2)
    attack("E",1)
if seconds == 240:
    line("steel-plate",1)
    line("electronic-circuit",1)
    focus("steel-plate","electronic-circuit")
    reserve("steel-plate",70)
    reserve("electronic-circuit",80)
if seconds == 300:
    defend(8,3)
    line("steel-plate",1)
    line("electronic-circuit",1)
    line("small-biter-nest",1)
if seconds == 360:
    mine(3)
    guard("N",18,5,10,1)
    guard("S",18,5,10,1)
if seconds == 420:
    attack("N",1)
    line("small-spitter-nest",1)
if seconds == 600:
    attack("E",2)
    defend(10,4)
    guard("auto",20,6,12,1)
    line("gun-turret",2)
if seconds == 720:
    line("firearm-magazine",1)
    line("steel-plate",1)
    line("electronic-circuit",1)
if seconds == 900:
    research("medium-spitter","steel-processing")
    guard("auto",20,6,12,1)
    defend(12,5)
    line("medium-spitter-nest",1)
if seconds == 1080:
    line("medium-spitter-nest",1)
    line("firearm-magazine",1)
    defend(14,6)
    mine(5)
if seconds == 1200:
    attack("N",2)
    attack("S",2)
    guard("ring",18,6,12,1)
if seconds == 1500:
    line("firearm-magazine",2)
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
    guard("auto",20,6,12,1)
    attack("E",2)
if peak > 40:
    defend(20,12)
    guard("auto",18,6,14,1)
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
    defend(16,8)
if queued < 6:
    line("firearm-magazine",1)
if queued < 3:
    line("small-spitter-nest",1)
if steel > 60:
    line("medium-spitter-nest",1)
if seconds > 900:
    research("medium-spitter")
```
