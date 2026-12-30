# deepseek-flash · v6

四局证据：steel全程0（240-1180s），电路仅2-3线；v5把钢线优先级排在齿轮/弹匣后且小巢35条仅14成军（缺铁板/齿轮失败3次），840-1180s peak63-177集群突破18-20炮。对手已会用大批小巢压制低炮数防线，下一步可能600s前集结或多向佯攻。策略：回归incumbent的ATNR+0s mine(3)，0s 2弹匣+2红瓶；180s reserve铁板60；240s建1钢1电路并focus置顶；300s再1钢1电路+reserve钢70电路80，暂停小巢；600s前炮塔/弹匣优先，peak>12即defend(18,10)+guard(auto,20,6,12,1)+attack(E,2)抢攻；900s后steel>70才排中型巢，研究medium-spitter+steel-processing。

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
    reserve("iron-plate",60)
if seconds == 180:
    mine(3)
    attack("E",1)
    guard("E",18,6,10,1)
if seconds == 240:
    line("steel-plate",1)
    line("electronic-circuit",1)
    focus("steel-plate","electronic-circuit","firearm-magazine","iron-gear-wheel")
if seconds == 300:
    defend(8,3)
    attack("N",1)
    line("steel-plate",1)
    line("electronic-circuit",1)
    reserve("steel-plate",70)
    reserve("electronic-circuit",80)
    pause("small-spitter-nest")
if seconds == 360:
    mine(3)
    guard("N",18,5,8,1)
    guard("S",18,5,8,1)
if seconds == 420:
    line("gun-turret",2)
if seconds == 600:
    attack("E",2)
    attack("W",2)
    defend(10,4)
    research("medium-spitter","steel-processing")
    resume("small-spitter-nest")
if seconds == 720:
    line("firearm-magazine",2)
    guard("auto",20,6,10,1)
if seconds == 900:
    line("electronic-circuit",1)
    guard("auto",20,6,12,1)
    defend(12,5)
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
    attack("W",3)
if seconds == 2400:
    defend(16,8)
    guard("auto",18,8,12,1)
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
    line("firearm-magazine",2)
if incoming > 8:
    attack("E",2)
if queued < 8:
    line("firearm-magazine",1)
if queued < 4:
    line("gun-turret",1)
if steel > 70:
    line("medium-spitter-nest",1)
if seconds > 900:
    research("medium-spitter","steel-processing")
```
