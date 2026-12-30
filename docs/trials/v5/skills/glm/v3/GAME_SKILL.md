# glm-5.4 · v3

D局败于600-720s虫潮(peak96-105)时仅16塔、弹药耗至10，silo速失守；H局sent46小虫约880s破敌silo，证明攒批E8有效，保留。三次失败教训：small-spitter-nest缺8铁板，需提前reserve('iron-plate',30)再建巢；gun-turret缺7铁板失败两次，说明钢材/铁板被巢线挤占，补塔与建巢错峰。改进：①420s补塔6台、840s再6台，防塔曲线前移(defend更陡)；②弹药线60s建5台、360s与660s各再1台，reserve 600保底多次；③喷吐巢提前到600s且580s前留铁板，混编提升拆家伤害；④小虫巢按30/120/300/540/960/1440s分批共14台，保证sent持续爬坡；⑤medium-spitter等昂贵后期投入删减，资源集中于防御与进攻爬坡；⑥若silo受损立即repair。

```python
if seconds == 0:
  defend(6,8)
  guard("auto",20,5,10,1)
  research("small-biter","gun-turret","military")
  priority("AT")
  reserve("firearm-magazine",200)
if seconds == 60:
  line("automation-science-pack",4)
  line("firearm-magazine",5)
  focus("automation-science-pack")
if seconds == 120:
  guard("auto",22,6,12,1)
  line("small-biter-nest",3)
  focus("small-biter-nest")
if seconds == 180:
  attack("E",1)
if seconds == 240:
  attack("E",2)
  research("military")
if seconds == 300:
  line("small-biter-nest",3)
  defend(9,12)
  attack("E",2)
if seconds == 360:
  attack("E",3)
  reserve("firearm-magazine",400)
  line("firearm-magazine",1)
if seconds == 420:
  guard("auto",25,7,14,1)
  attack("E",3)
  line("gun-turret",6)
if seconds == 480:
  attack("E",4)
  research("logistic-science-pack")
  line("iron-gear-wheel",2)
if seconds == 540:
  attack("E",4)
  defend(12,16)
  line("small-biter-nest",2)
  reserve("iron-plate",30)
if seconds == 600:
  attack("E",5)
  line("electronic-circuit",2)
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
if seconds == 780:
  attack("E",8)
  research("physical-projectile-damage-1")
if seconds == 840:
  attack("E",8)
  line("gun-turret",6)
  reserve("firearm-magazine",600)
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
if seconds == 1140:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 1200:
  attack("E",8)
  reserve("firearm-magazine",600)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 1260:
  attack("E",8)
  line("gun-turret",4)
if seconds == 1320:
  attack("E",8)
  defend(22,26)
if seconds == 1380:
  attack("E",8)
  guard("auto",32,9,18,1)
if seconds == 1440:
  attack("E",8)
  line("small-biter-nest",3)
  line("small-spitter-nest",2)
if seconds == 1500:
  attack("E",8)
  reserve("firearm-magazine",600)
if seconds == 1560:
  attack("E",8)
  defend(24,28)
if seconds == 1620:
  attack("E",8)
  line("gun-turret",4)
if seconds == 1680:
  attack("E",8)
  guard("auto",34,9,18,1)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 1740:
  attack("E",8)
if seconds == 1800:
  attack("E",8)
  line("small-biter-nest",3)
  defend(26,30)
if seconds == 1860:
  attack("E",8)
  reserve("firearm-magazine",600)
if seconds == 1920:
  attack("E",8)
if seconds == 1980:
  attack("E",8)
  guard("auto",36,10,20,1)
  defend(28,32)
if seconds == 2040:
  attack("E",8)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 2100:
  attack("E",8)
if seconds == 2160:
  attack("E",8)
  defend(30,34)
if seconds == 2220:
  attack("E",8)
  reserve("firearm-magazine",600)
if seconds == 2280:
  attack("E",8)
  guard("auto",38,10,20,1)
if seconds == 2340:
  attack("E",8)
  defend(32,36)
if seconds == 2400:
  attack("E",8)
  if silo < 5000:
    repair("rocket-silo",1)
if seconds == 2460:
  attack("E",8)
if seconds == 2520:
  attack("E",8)
  defend(34,38)
if seconds == 2580:
  attack("E",8)
  guard("auto",40,10,20,1)
if seconds == 2640:
  attack("E",8)
  defend(36,40)
```
