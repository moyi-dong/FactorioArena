# glm-5.4 · v5

v4三负一胜：败因全部是塔数不足——D局1560s peak321时仅34塔崩溃，D-1局1281s peak165时silo归零，H-0局840s败于只有19塔；弹药始终800-1200充足，唯一失败订单是塔缺电路。改进：①塔曲线大幅前移：60s建4、300s建6、420s建8、600s起每180s建8，靠priority含C保证电路供应；②条件防御更灵敏：peak>60即defend(24,30)、peak>150则defend(36,44)、incoming>150持续repair；③建巢回归前置：120s起每180s一批3台小虫巢（H胜局靠sent34约840s破敌silo，证明早攻有效），以攻代守；④保留v4的gear分批(60/120/240s共4台)与reserve铁板，失败订单曾归零；⑤reserve弹药600保底、ammo<400自动补弹药机。

```python
if seconds == 0:
  defend(6,8)
  guard("auto",20,5,10,1)
  research("small-biter","gun-turret","military")
  priority("ATCG")
  reserve("firearm-magazine",200)
  reserve("iron-plate",60)
if seconds == 60:
  line("automation-science-pack",4)
  line("firearm-magazine",6)
  line("iron-gear-wheel",2)
  line("gun-turret",4)
  focus("gun-turret")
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
  line("gun-turret",6)
  line("small-biter-nest",3)
  defend(9,12)
  attack("E",2)
if seconds == 360:
  attack("E",3)
  reserve("firearm-magazine",500)
  line("firearm-magazine",1)
if seconds == 420:
  guard("auto",25,7,14,1)
  line("gun-turret",8)
  attack("E",3)
if seconds == 480:
  attack("E",4)
  research("logistic-science-pack")
  line("small-biter-nest",3)
if seconds == 540:
  attack("E",4)
  defend(12,16)
  reserve("iron-plate",30)
if seconds == 600:
  attack("E",5)
  line("gun-turret",8)
  line("small-spitter-nest",2)
  focus("small-spitter-nest")
if seconds == 720:
  attack("E",8)
  guard("auto",28,8,16,1)
  defend(16,20)
  line("small-biter-nest",3)
if seconds == 780:
  attack("E",8)
  research("physical-projectile-damage-1")
if seconds == 840:
  attack("E",8)
  line("gun-turret",8)
  reserve("firearm-magazine",600)
if seconds == 900:
  attack("E",8)
  defend(20,26)
  line("small-spitter-nest",2)
if seconds == 1020:
  attack("E",8)
  research("weapon-shooting-speed-1")
  line("gun-turret",8)
if seconds == 1080:
  attack("E",8)
  guard("auto",30,8,16,1)
  line("small-biter-nest",3)
if seconds == 1200:
  attack("E",8)
  defend(26,32)
  line("gun-turret",8)
if seconds == 1320:
  attack("E",8)
  line("small-biter-nest",3)
  line("small-spitter-nest",2)
if seconds == 1440:
  attack("E",8)
  guard("auto",32,9,18,1)
  line("gun-turret",8)
  defend(30,36)
if seconds == 1560:
  attack("E",8)
  line("small-biter-nest",3)
  reserve("firearm-magazine",600)
if seconds == 1680:
  attack("E",8)
  line("gun-turret",8)
  defend(34,40)
if seconds == 1800:
  attack("E",8)
  guard("auto",34,9,18,1)
  line("small-biter-nest",3)
  line("small-spitter-nest",2)
if seconds == 1920:
  attack("E",8)
  line("gun-turret",8)
  defend(36,42)
if seconds == 2040:
  attack("E",8)
  line("small-biter-nest",3)
  reserve("firearm-magazine",600)
if seconds == 2160:
  attack("E",8)
  guard("auto",36,10,20,1)
  defend(38,44)
if seconds == 2400:
  attack("E",8)
  line("small-biter-nest",3)
if seconds == 2520:
  attack("E",8)
  defend(40,46)
if seconds == 2640:
  attack("E",8)
if ammo < 400:
  line("firearm-magazine",1)
if peak > 60:
  defend(24,30)
if peak > 150:
  defend(36,44)
if silo < 5000:
  repair("rocket-silo",1)
if incoming > 150:
  repair("rocket-silo",1)
if power_pct < 60:
  power(2)
```
