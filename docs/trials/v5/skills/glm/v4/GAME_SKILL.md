# glm-5.4 · v4

三局数据：几乎所有建巢/塔/弹药失败都因缺iron-gear-wheel(两胜局各5次)，gear机仅1台是核心瓶颈；D局960s peak217时21塔+ammo178直接崩，H局也弹尽(0/8)险胜。改进：①gear机分批建到6台(60/120/300/600s)，reserve铁板60防7-8铁板失败；②弹药机前移加量(60s建6台,360s再1台)，reserve 500并每30s若ammo<300再补弹药机；③塔提前到420s共12台、720s到18台，用条件defend(按incoming/peak)应对虫潮；④建巢订单在gear不足时会失败，故在540s后再下大批巢单，并720s后每120s补巢保持sent爬坡；⑤保留E8攒批(曾880s破敌silo)。

```python
if seconds == 0:
  defend(6,8)
  guard("auto",20,5,10,1)
  research("small-biter","gun-turret","military")
  priority("ATG")
  reserve("firearm-magazine",200)
  reserve("iron-plate",60)
if seconds == 60:
  line("automation-science-pack",4)
  line("firearm-magazine",6)
  line("iron-gear-wheel",2)
  focus("iron-gear-wheel")
if seconds == 120:
  guard("auto",22,6,12,1)
  line("iron-gear-wheel",1)
  line("small-biter-nest",3)
  focus("small-biter-nest")
if seconds == 180:
  attack("E",1)
if seconds == 240:
  attack("E",2)
  research("military")
  line("iron-gear-wheel",1)
if seconds == 300:
  line("small-biter-nest",3)
  defend(9,12)
  attack("E",2)
if seconds == 360:
  attack("E",3)
  reserve("firearm-magazine",500)
  line("firearm-magazine",1)
  line("iron-gear-wheel",1)
if seconds == 420:
  guard("auto",25,7,14,1)
  attack("E",3)
  line("gun-turret",6)
if seconds == 480:
  attack("E",4)
  research("logistic-science-pack")
  line("small-biter-nest",2)
if seconds == 540:
  attack("E",4)
  defend(12,16)
  reserve("iron-plate",30)
if seconds == 600:
  attack("E",5)
  line("small-spitter-nest",2)
  focus("small-spitter-nest")
if seconds == 660:
  attack("E",5)
  line("firearm-magazine",1)
if seconds == 720:
  attack("E",8)
  guard("auto",28,8,16,1)
  line("small-spitter-nest",2)
  defend(16,20)
  line("gun-turret",6)
if seconds == 780:
  attack("E",8)
  research("physical-projectile-damage-1")
if seconds == 840:
  attack("E",8)
  reserve("firearm-magazine",600)
  line("gun-turret",4)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 900:
  attack("E",8)
  defend(18,22)
if seconds == 960:
  attack("E",8)
  line("small-spitter-nest",2)
  line("small-biter-nest",2)
if seconds == 1020:
  attack("E",8)
  research("weapon-shooting-speed-1")
if seconds == 1080:
  attack("E",8)
  guard("auto",30,8,16,1)
  defend(20,24)
if seconds == 1200:
  attack("E",8)
  reserve("firearm-magazine",600)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 1320:
  attack("E",8)
  line("small-biter-nest",3)
  defend(22,26)
if seconds == 1440:
  attack("E",8)
  line("small-biter-nest",3)
  line("small-spitter-nest",2)
  guard("auto",32,9,18,1)
if seconds == 1560:
  attack("E",8)
  defend(24,28)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 1680:
  attack("E",8)
  line("small-biter-nest",3)
  reserve("firearm-magazine",600)
if seconds == 1800:
  attack("E",8)
  guard("auto",34,9,18,1)
  defend(26,30)
if seconds == 1920:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 2040:
  attack("E",8)
  defend(28,32)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 2160:
  attack("E",8)
  guard("auto",36,10,20,1)
if seconds == 2280:
  attack("E",8)
  defend(30,34)
  reserve("firearm-magazine",600)
if seconds == 2400:
  attack("E",8)
  line("small-biter-nest",3)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 2520:
  attack("E",8)
  guard("auto",38,10,20,1)
  defend(32,36)
if seconds == 2640:
  attack("E",8)
  defend(34,38)
if ammo < 300:
  line("firearm-magazine",1)
if peak > 120:
  defend(28,34)
if incoming > 100:
  repair("rocket-silo",1)
```
