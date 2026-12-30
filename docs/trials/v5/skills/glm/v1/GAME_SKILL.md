# glm-5.4 · v1

两场败因明确：sent始终0(虫巢16座建成但从未出兵)，弹药末期耗尽(13→10→0)致枪塔停摆，被387峰虫潮拆家。改进：1)攻击必须从虫巢完工后立即高频小批量发送(attack('E',2)每轮)，避免只在270s单次；2)弹药产能前600s扩至4-6台并在960s前储备500以上，防末期断供；3)研究small-biter最优先并尽早(约300-420s完成)，确保巢可启用；4)守军用defend(6,8)紧凑半径减少弹药浪费，留资源给进攻；5)中喷巢推后至1500s且先保steel/circuit储备。保留AT优先与自动研究链。

```python
if seconds == 0:
  defend(6,8)
  guard("auto",20,5,10,1)
  research("small-biter","gun-turret","military")
  priority("AT")
  reserve("firearm-magazine",200)
if seconds == 60:
  line("automation-science-pack",4)
  line("firearm-magazine",4)
  focus("automation-science-pack")
if seconds == 120:
  guard("auto",22,6,12,1)
  line("small-biter-nest",3)
  focus("small-biter-nest")
if seconds == 180:
  line("firearm-magazine",2)
  attack("E",1)
if seconds == 240:
  attack("E",2)
  research("military")
if seconds == 300:
  line("small-biter-nest",3)
  defend(8,10)
  attack("E",2)
if seconds == 360:
  attack("E",3)
  reserve("firearm-magazine",400)
if seconds == 420:
  guard("auto",25,7,14,1)
  attack("E",3)
  line("gun-turret",2)
if seconds == 480:
  attack("E",3)
  research("logistic-science-pack")
if seconds == 540:
  attack("E",4)
  line("small-biter-nest",2)
if seconds == 600:
  attack("E",4)
  defend(10,12)
if seconds == 660:
  line("iron-gear-wheel",1)
  line("electronic-circuit",1)
  attack("E",4)
if seconds == 720:
  attack("E",5)
  guard("auto",28,8,16,1)
if seconds == 780:
  attack("E",5)
  line("small-biter-nest",2)
if seconds == 840:
  attack("E",5)
  research("physical-projectile-damage-1")
  reserve("firearm-magazine",600)
if seconds == 900:
  attack("E",6)
  defend(12,14)
if seconds == 960:
  attack("E",6)
  line("small-spitter-nest",2)
if seconds == 1020:
  attack("E",6)
  research("weapon-shooting-speed-1")
if seconds == 1080:
  attack("E",7)
  guard("auto",30,8,16,1)
if seconds == 1140:
  attack("E",7)
  line("small-biter-nest",3)
if seconds == 1200:
  attack("E",7)
  defend(14,16)
if seconds == 1260:
  attack("E",8)
  line("steel-plate",1)
if seconds == 1320:
  attack("E",8)
  research("steel-processing")
if seconds == 1380:
  attack("E",8)
  guard("auto",32,9,18,1)
if seconds == 1440:
  attack("E",8)
  line("small-spitter-nest",2)
  defend(16,18)
if seconds == 1500:
  attack("E",8)
  reserve("steel-plate",70)
  reserve("electronic-circuit",80)
if seconds == 1560:
  attack("E",8)
if seconds == 1620:
  attack("E",8)
  line("medium-spitter-nest",1)
  research("medium-spitter")
if seconds == 1680:
  attack("E",8)
  guard("auto",34,9,18,1)
if seconds == 1740:
  attack("E",8)
  defend(18,20)
if seconds == 1800:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 1860:
  attack("E",8)
if seconds == 1920:
  attack("E",8)
  reserve("firearm-magazine",600)
if seconds == 1980:
  attack("E",8)
  defend(20,22)
if seconds == 2040:
  attack("E",8)
  guard("auto",36,10,20,1)
if seconds == 2100:
  attack("E",8)
  line("medium-spitter-nest",1)
if seconds == 2160:
  attack("E",8)
if seconds == 2220:
  attack("E",8)
  defend(22,24)
if seconds == 2280:
  attack("E",8)
if seconds == 2340:
  attack("E",8)
  guard("auto",38,10,20,1)
if seconds == 2400:
  attack("E",8)
if seconds == 2460:
  attack("E",8)
  defend(24,26)
if seconds == 2520:
  attack("E",8)
if seconds == 2580:
  attack("E",8)
  guard("auto",40,10,20,1)
if seconds == 2640:
  attack("E",8)
  defend(26,28)
```
