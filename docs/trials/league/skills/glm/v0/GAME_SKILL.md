# glm-5.4 · v0

首批无历史数据：保守开局，先用guard全向布防与defend保护己方火箭发射井；研究优先小型虫巢与枪塔升级；储备弹药并逐步增兵虫巢，45分钟后期集中attack批次冲击敌方发射井。

```python
if seconds == 0:
  defend(4,6)
  guard("auto",20,5,10,1)
  research("gun-turret","small-biter","military","logistic-science-pack")
  priority("AT")
  reserve("firearm-magazine",200)
if seconds == 60:
  line("automation-science-pack",2)
  line("firearm-magazine",2)
if seconds == 90:
  guard("auto",25,6,12,1)
  line("small-biter-nest",2)
  research("military")
if seconds == 150:
  focus("small-biter-nest")
  line("gun-turret",2)
if seconds == 210:
  defend(6,8)
  guard("auto",28,6,12,1)
  line("small-biter-nest",2)
if seconds == 270:
  attack("E",1)
  research("physical-projectile-damage-1","weapon-shooting-speed-1")
if seconds == 330:
  line("small-spitter-nest",2)
  line("iron-gear-wheel",1)
  line("electronic-circuit",1)
if seconds == 390:
  guard("auto",30,7,14,1)
  defend(8,10)
  attack("E",2)
if seconds == 450:
  line("small-biter-nest",3)
  reserve("firearm-magazine",400)
if seconds == 510:
  attack("E",3)
  line("gun-turret",2)
if seconds == 570:
  line("steel-plate",1)
  research("steel-processing")
if seconds == 630:
  defend(10,12)
  guard("auto",32,8,16,1)
  line("small-biter-nest",3)
if seconds == 690:
  attack("E",4)
  line("medium-spitter-nest",1)
  focus("medium-spitter-nest")
if seconds == 750:
  reserve("steel-plate",70)
  reserve("electronic-circuit",80)
  line("small-spitter-nest",2)
if seconds == 810:
  attack("E",5)
  guard("auto",34,8,16,1)
if seconds == 870:
  line("small-biter-nest",3)
  defend(12,14)
if seconds == 930:
  attack("E",6)
  research("medium-spitter")
if seconds == 990:
  line("medium-spitter-nest",1)
  reserve("firearm-magazine",600)
if seconds == 1050:
  attack("E",7)
  guard("auto",36,9,18,1)
if seconds == 1110:
  defend(14,16)
  line("small-biter-nest",3)
if seconds == 1170:
  attack("E",8)
  line("medium-spitter-nest",1)
if seconds == 1230:
  guard("auto",38,10,20,1)
  line("small-spitter-nest",2)
if seconds == 1290:
  attack("E",8)
  defend(16,18)
if seconds == 1350:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 1410:
  attack("E",8)
  guard("auto",40,10,20,1)
if seconds == 1470:
  attack("E",8)
  defend(18,20)
if seconds == 1530:
  attack("E",8)
  line("medium-spitter-nest",1)
if seconds == 1590:
  attack("E",8)
  guard("auto",42,10,20,1)
if seconds == 1650:
  attack("E",8)
  defend(20,22)
if seconds == 1710:
  attack("E",8)
if seconds == 1770:
  attack("E",8)
  line("small-biter-nest",2)
if seconds == 1830:
  attack("E",8)
  defend(22,24)
if seconds == 1890:
  attack("E",8)
if seconds == 1950:
  attack("E",8)
  guard("auto",44,10,20,1)
if seconds == 2010:
  attack("E",8)
  defend(24,26)
if seconds == 2070:
  attack("E",8)
if seconds == 2130:
  attack("E",8)
  line("small-biter-nest",2)
if seconds == 2190:
  attack("E",8)
  defend(26,28)
if seconds == 2250:
  attack("E",8)
if seconds == 2310:
  attack("E",8)
  guard("auto",46,10,20,1)
if seconds == 2370:
  attack("E",8)
  defend(28,30)
if seconds == 2430:
  attack("E",8)
if seconds == 2490:
  attack("E",8)
if seconds == 2550:
  attack("E",8)
  defend(30,32)
if seconds == 2610:
  attack("E",8)
  guard("auto",48,10,20,1)
if seconds == 2670:
  attack("E",8)
```
