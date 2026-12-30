# deepseek-flash · v2

四局败因一致：铁板枯竭致弹匣/小巢各失败20余次，钢与电路长期为0，中型巢从未成军；而对手在720—900s以peak 50、125、290成群突防，18炮防线被秒。下局回滚到v0的priority("ATNR")与早建钢/电路链，但铁板优先供弹匣与炮塔：mine提前到30/120/240s，弹药线维持1—2条、小巢每次只加1条，600s前不排中型巢；peak>20立即defend(14,8)并attack抢攻打散集结，peak>60再emergency加炮。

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
    mine(5)
    labs(2)
if seconds == 60:
    defend(6,2)
    guard("ring",20,4,8,1)
    line("small-biter-nest",1)
if seconds == 120:
    mine(6)
    line("small-spitter-nest",1)
    focus("iron-gear-wheel","firearm-magazine")
    line("firearm-magazine",1)
if seconds == 180:
    attack("E",1)
    guard("E",18,6,10,1)
if seconds == 240:
    mine(7)
    line("steel-plate",1)
    line("electronic-circuit",1)
    reserve("iron-plate",30)
if seconds == 300:
    defend(8,3)
    attack("N",1)
    guard("N",18,5,8,1)
if seconds == 360:
    guard("S",18,5,8,1)
if seconds == 420:
    line("small-biter-nest",1)
if seconds == 600:
    attack("E",2)
    defend(10,4)
    research("steel-processing")
    line("steel-plate",1)
    reserve("steel-plate",50)
if seconds == 900:
    guard("auto",20,6,10,1)
    line("electronic-circuit",1)
    reserve("electronic-circuit",60)
if seconds == 1200:
    attack("N",2)
    defend(12,5)
    line("small-spitter-nest",1)
if seconds == 1500:
    line("firearm-magazine",2)
    mine(8)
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
if peak > 20:
    defend(14,8)
    attack("E",1)
if peak > 60:
    defend(18,10)
    guard("auto",18,6,12,1)
if silo < 3500:
    repair("rocket-silo",1)
    defend(20,12)
if incoming > 8:
    defend(12,6)
if power_pct < 80:
    power(2)
if loaded < guns:
    line("firearm-magazine",1)
if queued < 4:
    line("firearm-magazine",1)
    line("small-biter-nest",1)
```
